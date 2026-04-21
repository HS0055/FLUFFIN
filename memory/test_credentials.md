# Test Credentials

## Admin (seeded automatically on backend startup)
- Email: `admin@fluffin.com`
- Password: `Fluffin@2026`
- Role: `admin`

## Auth Endpoints
- POST `/api/auth/login` — body: `{"email","password"}` — returns user + sets `access_token` cookie
- GET  `/api/auth/me` — returns current user (cookie or Bearer token)
- POST `/api/auth/logout` — clears cookie

## Admin Ad-Page Endpoints (JWT required)
- GET  `/api/admin/adpages` — list
- POST `/api/admin/adpages` — create
- GET  `/api/admin/adpages/{id}` — read
- PUT  `/api/admin/adpages/{id}` — update
- DELETE `/api/admin/adpages/{id}` — delete
- GET  `/api/admin/adpages/{id}/html` — download standalone HTML

## Public
- GET `/api/public/adpages/{slug}` — public ad page data
