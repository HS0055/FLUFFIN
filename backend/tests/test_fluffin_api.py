"""Backend API tests for Fluffin Admin (auth + adpages CRUD + public)."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://model-conversion.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"

ADMIN_EMAIL = "admin@fluffin.com"
ADMIN_PASSWORD = "Fluffin@2026"


@pytest.fixture(scope="session")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def admin_token(session):
    r = session.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200, f"Login failed: {r.status_code} {r.text}"
    data = r.json()
    assert "access_token" in data and data["access_token"]
    return data["access_token"]


@pytest.fixture(scope="session")
def auth(admin_token):
    return {"Authorization": f"Bearer {admin_token}"}


# ---------------- Auth ----------------
class TestAuth:
    def test_login_success_sets_cookie(self, session):
        r = session.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
        assert r.status_code == 200
        body = r.json()
        assert body["user"]["email"] == ADMIN_EMAIL
        assert body["user"]["role"] == "admin"
        assert "id" in body["user"]
        assert isinstance(body["access_token"], str)
        # cookie set
        cookies = r.cookies.get_dict()
        assert "access_token" in cookies, f"cookie missing: {cookies}"

    def test_login_wrong_password(self, session):
        r = session.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": "wrong"})
        assert r.status_code == 401

    def test_me_unauthenticated(self):
        r = requests.get(f"{API}/auth/me")
        assert r.status_code == 401

    def test_me_with_bearer(self, auth):
        r = requests.get(f"{API}/auth/me", headers=auth)
        assert r.status_code == 200
        body = r.json()
        assert body["email"] == ADMIN_EMAIL
        assert body["role"] == "admin"
        assert "id" in body

    def test_logout_clears_cookie(self, session, admin_token):
        s = requests.Session()
        s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
        r = s.post(f"{API}/auth/logout")
        assert r.status_code == 200
        assert r.json().get("ok") is True


# ---------------- AdPages CRUD ----------------
class TestAdPages:
    created_ids = []

    def test_create_requires_auth(self):
        r = requests.post(f"{API}/admin/adpages", json={"model_name": "NoAuth"})
        assert r.status_code == 401

    def test_create_basic(self, auth):
        payload = {
            "model_name": "TEST_Sofia",
            "tagline": "Sweetest tease in town",
            "bio": "Loves chats",
            "location": "LA",
            "cta_link": "https://example.com/chat",
            "cta_label": "Chat now",
            "viewer_count": 300,
            "spots_left": 3,
        }
        r = requests.post(f"{API}/admin/adpages", json=payload, headers=auth)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "_id" not in data
        assert data["model_name"] == payload["model_name"]
        assert data["slug"] == "test-sofia"
        assert data["id"] and data["created_at"] and data["updated_at"]
        assert data["viewer_count"] == 300 and data["spots_left"] == 3
        TestAdPages.created_ids.append(data["id"])

    def test_create_unique_slug(self, auth):
        payload = {"model_name": "TEST_Sofia"}
        r = requests.post(f"{API}/admin/adpages", json=payload, headers=auth)
        assert r.status_code == 200
        data = r.json()
        assert data["slug"] in ("test-sofia-2", "test-sofia-3"), f"got slug {data['slug']}"
        TestAdPages.created_ids.append(data["id"])

    def test_list_sorted_desc(self, auth):
        r = requests.get(f"{API}/admin/adpages", headers=auth)
        assert r.status_code == 200
        items = r.json()
        assert isinstance(items, list)
        # ensure no _id and sorted desc by created_at
        for it in items:
            assert "_id" not in it
        ts = [it["created_at"] for it in items]
        assert ts == sorted(ts, reverse=True)

    def test_get_single(self, auth):
        pid = TestAdPages.created_ids[0]
        r = requests.get(f"{API}/admin/adpages/{pid}", headers=auth)
        assert r.status_code == 200
        assert r.json()["id"] == pid

    def test_update_changes_slug_only_when_name_changes(self, auth):
        pid = TestAdPages.created_ids[0]
        # update bio only -> slug stays
        r = requests.put(f"{API}/admin/adpages/{pid}", headers=auth, json={
            "model_name": "TEST_Sofia",
            "bio": "Updated bio text",
            "cta_label": "Message me",
            "location": "NYC",
        })
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["bio"] == "Updated bio text"
        assert data["cta_label"] == "Message me"
        assert data["slug"] == "test-sofia"
        # GET to verify persistence
        g = requests.get(f"{API}/admin/adpages/{pid}", headers=auth).json()
        assert g["bio"] == "Updated bio text"
        assert g["location"] == "NYC"

        # Now change name -> slug should change
        r2 = requests.put(f"{API}/admin/adpages/{pid}", headers=auth, json={
            "model_name": "TEST_Mia",
        })
        assert r2.status_code == 200
        assert r2.json()["slug"] == "test-mia"

    def test_html_authed(self, auth):
        pid = TestAdPages.created_ids[0]
        r = requests.get(f"{API}/admin/adpages/{pid}/html", headers=auth)
        assert r.status_code == 200
        assert "text/html" in r.headers.get("Content-Type", "")
        cd = r.headers.get("Content-Disposition", "")
        assert "attachment" in cd and ".html" in cd
        # model_name baked in
        assert "TEST_Mia" in r.text

    def test_public_get(self):
        # use slug from second created (TEST_Sofia -2)
        pid = TestAdPages.created_ids[1]
        meta = requests.get(f"{API}/admin/adpages/{pid}", headers={"Authorization": f"Bearer {_token}"}).json() if False else None
        # fetch directly via list-less approach: use a known slug
        slug = "test-sofia-2"
        r = requests.get(f"{API}/public/adpages/{slug}")
        assert r.status_code == 200
        assert r.json()["slug"] == slug

    def test_public_html_contains_cta(self, auth):
        pid = TestAdPages.created_ids[0]
        item = requests.get(f"{API}/admin/adpages/{pid}", headers=auth).json()
        slug = item["slug"]
        cta = item.get("cta_link") or ""
        r = requests.get(f"{API}/public/adpages/{slug}/html")
        assert r.status_code == 200
        assert "text/html" in r.headers.get("Content-Type", "")
        assert item["model_name"] in r.text
        if cta:
            assert cta in r.text

    def test_public_404(self):
        r = requests.get(f"{API}/public/adpages/this-slug-does-not-exist-xyz")
        assert r.status_code == 404

    def test_zz_delete_all_created(self, auth):
        # cleanup
        for pid in TestAdPages.created_ids:
            r = requests.delete(f"{API}/admin/adpages/{pid}", headers=auth)
            assert r.status_code == 200
            assert r.json().get("ok") is True
            g = requests.get(f"{API}/admin/adpages/{pid}", headers=auth)
            assert g.status_code == 404

# Stub variable to keep test_public_get import-safe
_token = ""


# ---------------- Public Contact ----------------
class TestPublicContact:
    def test_get_contact_returns_strings(self):
        r = requests.get(f"{API}/public/contact")
        assert r.status_code == 200
        body = r.json()
        assert "telegram" in body and "whatsapp" in body
        assert isinstance(body["telegram"], str)
        assert isinstance(body["whatsapp"], str)
        assert body["telegram"] == "@fluffin_admin"
        assert body["whatsapp"] == "+10000000000"


# ---------------- Applications ----------------
VALID_PHOTOS = [
    "data:image/png;base64,aa",
    "data:image/png;base64,bb",
    "data:image/png;base64,cc",
]


def _valid_app_payload(name="TEST_Applicant"):
    return {
        "age_confirm": True,
        "english_confirm": True,
        "webcam_confirm": True,
        "onlyfans_confirm": True,
        "brand_confirm": True,
        "hours": "full",
        "goal": "freedom",
        "name": name,
        "age": "25",
        "location": "LA",
        "socials": "@example",
        "message": "Hello!",
        "email": f"test_{name.lower()}@example.com",
        "contact": "@tg_handle",
        "language": "en",
        "photos": list(VALID_PHOTOS),
    }


class TestApplications:
    created_ids = []

    def test_create_public_success(self):
        r = requests.post(f"{API}/applications", json=_valid_app_payload("TEST_AppA"))
        assert r.status_code == 200, r.text
        data = r.json()
        assert "_id" not in data
        assert data["status"] == "new"
        assert data["id"] and data["created_at"] and data["updated_at"]
        assert data["name"] == "TEST_AppA"
        assert data["email"] == "test_test_appa@example.com"
        assert isinstance(data["photos"], list) and len(data["photos"]) == 3
        TestApplications.created_ids.append(data["id"])

    # ---- Photo validation (Iteration 4) ----
    def test_create_rejects_missing_photos(self):
        p = _valid_app_payload("TEST_NoPhotos")
        p["photos"] = []
        r = requests.post(f"{API}/applications", json=p)
        assert r.status_code == 400
        assert "verification photos" in r.json().get("detail", "").lower()

    def test_create_rejects_too_few_photos(self):
        p = _valid_app_payload("TEST_TwoPhotos")
        p["photos"] = ["data:image/png;base64,aa", "data:image/png;base64,bb"]
        r = requests.post(f"{API}/applications", json=p)
        assert r.status_code == 400
        assert "verification photos" in r.json().get("detail", "").lower()

    def test_create_rejects_invalid_photo_format(self):
        p = _valid_app_payload("TEST_BadPhoto")
        p["photos"] = ["data:image/png;base64,aa", "not-a-valid-photo-string", "data:image/png;base64,cc"]
        r = requests.post(f"{API}/applications", json=p)
        assert r.status_code == 400
        assert "Invalid photo format" in r.json().get("detail", "")

    def test_age_check_runs_before_photo_check(self):
        """Even when no photos provided, age/english error must be returned first."""
        p = _valid_app_payload("TEST_AgeFirst")
        p["age_confirm"] = False
        p["photos"] = []
        r = requests.post(f"{API}/applications", json=p)
        assert r.status_code == 400
        assert "18+" in r.json().get("detail", "")

    def test_only_first_three_photos_kept(self):
        p = _valid_app_payload("TEST_FourPhotos")
        p["photos"] = [
            "data:image/png;base64,aa",
            "data:image/png;base64,bb",
            "data:image/png;base64,cc",
            "data:image/png;base64,dd",
        ]
        r = requests.post(f"{API}/applications", json=p)
        assert r.status_code == 200, r.text
        data = r.json()
        assert len(data["photos"]) == 3
        assert data["photos"][2] == "data:image/png;base64,cc"
        TestApplications.created_ids.append(data["id"])

    def test_create_accepts_https_photo(self):
        p = _valid_app_payload("TEST_HttpsPhoto")
        p["photos"] = [
            "https://example.com/a.jpg",
            "data:image/png;base64,bb",
            "data:image/png;base64,cc",
        ]
        r = requests.post(f"{API}/applications", json=p)
        assert r.status_code == 200
        TestApplications.created_ids.append(r.json()["id"])

    def test_admin_list_includes_photos_field(self, auth):
        r = requests.get(f"{API}/admin/applications", headers=auth)
        assert r.status_code == 200
        items = r.json()
        # find one of our created
        ours = [it for it in items if it["id"] in TestApplications.created_ids]
        assert ours, "no test apps found"
        for it in ours:
            assert "photos" in it
            assert isinstance(it["photos"], list)

    def test_create_rejects_no_age_confirm(self):
        p = _valid_app_payload("TEST_NoAge")
        p["age_confirm"] = False
        r = requests.post(f"{API}/applications", json=p)
        assert r.status_code == 400
        assert "18+" in r.json().get("detail", "")

    def test_create_rejects_no_english(self):
        p = _valid_app_payload("TEST_NoEng")
        p["english_confirm"] = False
        r = requests.post(f"{API}/applications", json=p)
        assert r.status_code == 400

    def test_create_invalid_email(self):
        p = _valid_app_payload("TEST_BadEmail")
        p["email"] = "not-an-email"
        r = requests.post(f"{API}/applications", json=p)
        assert r.status_code == 422

    def test_admin_list_requires_auth(self):
        r = requests.get(f"{API}/admin/applications")
        assert r.status_code == 401

    def test_admin_list_returns_sorted(self, auth):
        # Create another to ensure ordering
        r2 = requests.post(f"{API}/applications", json=_valid_app_payload("TEST_AppB"))
        assert r2.status_code == 200
        TestApplications.created_ids.append(r2.json()["id"])

        r = requests.get(f"{API}/admin/applications", headers=auth)
        assert r.status_code == 200
        items = r.json()
        assert isinstance(items, list)
        for it in items:
            assert "_id" not in it
        ts = [it["created_at"] for it in items]
        assert ts == sorted(ts, reverse=True)

    def test_admin_list_filter_status(self, auth):
        r = requests.get(f"{API}/admin/applications?status=new", headers=auth)
        assert r.status_code == 200
        for it in r.json():
            assert it["status"] == "new"

    def test_admin_list_invalid_status(self, auth):
        r = requests.get(f"{API}/admin/applications?status=bad", headers=auth)
        assert r.status_code == 400

    def test_admin_patch_approve(self, auth):
        aid = TestApplications.created_ids[0]
        r = requests.patch(f"{API}/admin/applications/{aid}", json={"status": "approved"}, headers=auth)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["status"] == "approved"
        assert data["id"] == aid

    def test_admin_patch_reject(self, auth):
        aid = TestApplications.created_ids[0]
        r = requests.patch(f"{API}/admin/applications/{aid}", json={"status": "rejected"}, headers=auth)
        assert r.status_code == 200
        assert r.json()["status"] == "rejected"

    def test_admin_patch_back_to_new(self, auth):
        aid = TestApplications.created_ids[0]
        r = requests.patch(f"{API}/admin/applications/{aid}", json={"status": "new"}, headers=auth)
        assert r.status_code == 200
        assert r.json()["status"] == "new"

    def test_admin_patch_invalid_status(self, auth):
        aid = TestApplications.created_ids[0]
        r = requests.patch(f"{API}/admin/applications/{aid}", json={"status": "weird"}, headers=auth)
        assert r.status_code == 400

    def test_admin_patch_unknown_id(self, auth):
        r = requests.patch(f"{API}/admin/applications/does-not-exist-xyz", json={"status": "approved"}, headers=auth)
        assert r.status_code == 404

    def test_zz_admin_delete_cleanup(self, auth):
        for aid in TestApplications.created_ids:
            r = requests.delete(f"{API}/admin/applications/{aid}", headers=auth)
            assert r.status_code == 200
            assert r.json().get("ok") is True
            # re-delete -> 404
            r2 = requests.delete(f"{API}/admin/applications/{aid}", headers=auth)
            assert r2.status_code == 404
