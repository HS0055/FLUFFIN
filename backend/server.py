from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

import os
import re
import uuid
import logging
import bcrypt
import jwt
from datetime import datetime, timezone, timedelta
from typing import List, Optional, Any, Dict

from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, Depends
from fastapi.responses import PlainTextResponse
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import ReturnDocument
from pydantic import BaseModel, Field, EmailStr, ConfigDict

from adpage_template import render_adpage_html


# ---------- Config ----------
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

JWT_SECRET = os.environ['JWT_SECRET']
JWT_ALG = "HS256"
ACCESS_TTL_MIN = 60 * 24  # 1 day

app = FastAPI(title="Fluffin Admin API")
api = APIRouter(prefix="/api")
logger = logging.getLogger("fluffin")
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')


# ---------- Helpers ----------
def hash_password(p: str) -> str:
    return bcrypt.hashpw(p.encode(), bcrypt.gensalt()).decode()


def verify_password(p: str, h: str) -> bool:
    try:
        return bcrypt.checkpw(p.encode(), h.encode())
    except Exception:
        return False


def create_access_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "exp": datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TTL_MIN),
        "type": "access",
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALG)


async def get_current_user(request: Request) -> dict:
    token = request.cookies.get("access_token")
    if not token:
        auth = request.headers.get("Authorization", "")
        if auth.startswith("Bearer "):
            token = auth[7:]
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALG])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")
    user = await db.users.find_one({"id": payload["sub"]}, {"_id": 0, "password_hash": 0})
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user


def slugify(v: str) -> str:
    v = (v or "").strip().lower()
    v = re.sub(r"[^a-z0-9]+", "-", v)
    v = re.sub(r"-+", "-", v).strip("-")
    return v or uuid.uuid4().hex[:8]


# ---------- Models ----------
class LoginBody(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: str
    email: EmailStr
    name: str
    role: str


class AdPageIn(BaseModel):
    model_config = ConfigDict(extra="ignore")
    model_name: str = Field(..., min_length=1, max_length=60)
    tagline: Optional[str] = ""
    bio: Optional[str] = ""
    location: Optional[str] = ""
    cta_link: Optional[str] = ""
    cta_label: Optional[str] = "Send her a message"
    main_photo: Optional[str] = ""            # data URL or https
    tease_photos: List[str] = Field(default_factory=list)
    viewer_count: int = 247
    spots_left: int = 2
    slug: Optional[str] = None


class AdPageOut(AdPageIn):
    id: str
    slug: str
    created_at: str
    updated_at: str


# --- Applications ---
class ApplicationIn(BaseModel):
    model_config = ConfigDict(extra="ignore")
    # Step 1 — confirmations
    age_confirm: bool = False
    english_confirm: bool = False
    webcam_confirm: bool = False
    onlyfans_confirm: bool = False
    brand_confirm: bool = False
    # Step 2 — lifestyle
    hours: Optional[str] = ""         # part | steady | full
    goal: Optional[str] = ""          # debt | freedom | luxury | home
    # Step 3 — about
    name: str = Field(..., min_length=1, max_length=80)
    age: Optional[str] = ""
    location: Optional[str] = ""
    socials: Optional[str] = ""
    message: Optional[str] = ""
    # Step 4 — contact
    email: EmailStr
    contact: Optional[str] = ""
    # Step 5 — verification photos (3 required, camera-captured data URLs)
    photos: List[str] = Field(default_factory=list)
    # meta
    language: Optional[str] = "en"


class ApplicationOut(ApplicationIn):
    id: str
    status: str
    created_at: str
    updated_at: str


class ApplicationStatusIn(BaseModel):
    status: str  # new | approved | rejected


# ---------- Startup ----------
@app.on_event("startup")
async def on_startup():
    # indexes
    await db.users.create_index("email", unique=True)
    await db.users.create_index("id", unique=True)
    await db.adpages.create_index("slug", unique=True)
    await db.adpages.create_index("id", unique=True)
    await db.applications.create_index("id", unique=True)
    await db.applications.create_index("created_at")
    # seed admin
    admin_email = os.environ["ADMIN_EMAIL"].lower()
    admin_password = os.environ["ADMIN_PASSWORD"]
    existing = await db.users.find_one({"email": admin_email})
    if existing is None:
        await db.users.insert_one({
            "id": str(uuid.uuid4()),
            "email": admin_email,
            "password_hash": hash_password(admin_password),
            "name": "Admin",
            "role": "admin",
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
        logger.info("Seeded admin user: %s", admin_email)
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.users.update_one(
            {"email": admin_email},
            {"$set": {"password_hash": hash_password(admin_password)}},
        )
        logger.info("Updated admin password for: %s", admin_email)


@app.on_event("shutdown")
async def on_shutdown():
    client.close()


# ---------- Routes ----------
@api.get("/")
async def root():
    return {"message": "Fluffin Admin API", "ok": True}


# --- Auth ---
@api.post("/auth/login")
async def login(body: LoginBody, response: Response):
    email = body.email.lower()
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(body.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token(user["id"], user["email"])
    response.set_cookie(
        key="access_token", value=token, httponly=True, secure=True,
        samesite="none", max_age=ACCESS_TTL_MIN * 60, path="/",
    )
    return {
        "user": {"id": user["id"], "email": user["email"], "name": user["name"], "role": user["role"]},
        "access_token": token,
    }


@api.get("/auth/me")
async def me(user: dict = Depends(get_current_user)):
    return {"id": user["id"], "email": user["email"], "name": user["name"], "role": user["role"]}


@api.post("/auth/logout")
async def logout(response: Response):
    response.delete_cookie("access_token", path="/")
    return {"ok": True}


# --- Admin Ad Pages ---
async def _next_unique_slug(base: str, exclude_id: Optional[str] = None) -> str:
    base = slugify(base)
    s = base
    i = 1
    while True:
        q: Dict[str, Any] = {"slug": s}
        if exclude_id:
            q["id"] = {"$ne": exclude_id}
        hit = await db.adpages.find_one(q, {"_id": 0, "id": 1})
        if not hit:
            return s
        i += 1
        s = f"{base}-{i}"


def _doc_to_out(doc: Dict[str, Any]) -> Dict[str, Any]:
    doc.pop("_id", None)
    return doc


@api.post("/admin/adpages", response_model=AdPageOut)
async def create_adpage(body: AdPageIn, user: dict = Depends(get_current_user)):
    now = datetime.now(timezone.utc).isoformat()
    slug_src = body.slug or body.model_name
    slug = await _next_unique_slug(slug_src)
    doc = body.model_dump()
    doc.update({"id": str(uuid.uuid4()), "slug": slug, "created_at": now, "updated_at": now})
    await db.adpages.insert_one(doc.copy())
    return _doc_to_out(doc)


@api.get("/admin/adpages", response_model=List[AdPageOut])
async def list_adpages(user: dict = Depends(get_current_user)):
    items = await db.adpages.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return items


@api.get("/admin/adpages/{pid}", response_model=AdPageOut)
async def get_adpage(pid: str, user: dict = Depends(get_current_user)):
    item = await db.adpages.find_one({"id": pid}, {"_id": 0})
    if not item:
        raise HTTPException(status_code=404, detail="Not found")
    return item


@api.put("/admin/adpages/{pid}", response_model=AdPageOut)
async def update_adpage(pid: str, body: AdPageIn, user: dict = Depends(get_current_user)):
    existing = await db.adpages.find_one({"id": pid}, {"_id": 0})
    if not existing:
        raise HTTPException(status_code=404, detail="Not found")
    update = body.model_dump()
    slug_src = body.slug or body.model_name
    if slug_src and slugify(slug_src) != existing["slug"]:
        update["slug"] = await _next_unique_slug(slug_src, exclude_id=pid)
    else:
        update["slug"] = existing["slug"]
    update["updated_at"] = datetime.now(timezone.utc).isoformat()
    await db.adpages.update_one({"id": pid}, {"$set": update})
    merged = {**existing, **update}
    return merged


@api.delete("/admin/adpages/{pid}")
async def delete_adpage(pid: str, user: dict = Depends(get_current_user)):
    res = await db.adpages.delete_one({"id": pid})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Not found")
    return {"ok": True}


@api.get("/admin/adpages/{pid}/html", response_class=PlainTextResponse)
async def adpage_html(pid: str, user: dict = Depends(get_current_user)):
    item = await db.adpages.find_one({"id": pid}, {"_id": 0})
    if not item:
        raise HTTPException(status_code=404, detail="Not found")
    html_str = render_adpage_html(item)
    filename = f"{item.get('slug','adpage')}.html"
    return PlainTextResponse(
        content=html_str,
        media_type="text/html; charset=utf-8",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )


# --- Public ---
@api.get("/public/contact")
async def public_contact():
    return {
        "telegram": os.environ.get("ADMIN_TELEGRAM", ""),
        "whatsapp": os.environ.get("ADMIN_WHATSAPP", ""),
    }


# --- Applications ---
ALLOWED_STATUSES = {"new", "approved", "rejected"}


@api.post("/applications", response_model=ApplicationOut)
async def create_application(body: ApplicationIn):
    if not (body.age_confirm and body.english_confirm):
        raise HTTPException(status_code=400, detail="18+ and basic English must be confirmed")
    if len(body.photos) < 3:
        raise HTTPException(status_code=400, detail="3 verification photos are required")
    # sanity: each photo must look like an image data URL or http(s) url
    for p in body.photos[:3]:
        if not (p.startswith("data:image/") or p.startswith("http://") or p.startswith("https://")):
            raise HTTPException(status_code=400, detail="Invalid photo format")
    now = datetime.now(timezone.utc).isoformat()
    doc = body.model_dump()
    doc["email"] = doc["email"].lower()
    # keep only the first 3 photos
    doc["photos"] = doc["photos"][:3]
    doc.update({
        "id": str(uuid.uuid4()),
        "status": "new",
        "created_at": now,
        "updated_at": now,
    })
    await db.applications.insert_one(doc.copy())
    return doc


@api.get("/admin/applications", response_model=List[ApplicationOut])
async def list_applications(
    status: Optional[str] = None,
    user: dict = Depends(get_current_user),
):
    q: Dict[str, Any] = {}
    if status:
        if status not in ALLOWED_STATUSES:
            raise HTTPException(status_code=400, detail="Invalid status filter")
        q["status"] = status
    items = await db.applications.find(q, {"_id": 0}).sort("created_at", -1).to_list(2000)
    return items


@api.patch("/admin/applications/{aid}", response_model=ApplicationOut)
async def update_application_status(aid: str, body: ApplicationStatusIn, user: dict = Depends(get_current_user)):
    if body.status not in ALLOWED_STATUSES:
        raise HTTPException(status_code=400, detail="Invalid status")
    res = await db.applications.find_one_and_update(
        {"id": aid},
        {"$set": {"status": body.status, "updated_at": datetime.now(timezone.utc).isoformat()}},
        return_document=ReturnDocument.AFTER,
        projection={"_id": 0},
    )
    if not res:
        raise HTTPException(status_code=404, detail="Not found")
    return res


@api.delete("/admin/applications/{aid}")
async def delete_application(aid: str, user: dict = Depends(get_current_user)):
    res = await db.applications.delete_one({"id": aid})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Not found")
    return {"ok": True}


# --- Public Ad Pages ---
@api.get("/public/adpages/{slug}", response_model=AdPageOut)
async def public_adpage(slug: str):
    item = await db.adpages.find_one({"slug": slug}, {"_id": 0})
    if not item:
        raise HTTPException(status_code=404, detail="Not found")
    return item


@api.get("/public/adpages/{slug}/html", response_class=PlainTextResponse)
async def public_adpage_html(slug: str):
    item = await db.adpages.find_one({"slug": slug}, {"_id": 0})
    if not item:
        raise HTTPException(status_code=404, detail="Not found")
    return PlainTextResponse(content=render_adpage_html(item), media_type="text/html; charset=utf-8")


# mount router
app.include_router(api)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)
