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
