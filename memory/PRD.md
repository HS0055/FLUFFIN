# Fluffin — Product Requirements

## Original Problem Statement
Fluffin is a full-service model agency platform. The user wants:
1. A **model-recruitment landing page** (Pink + Black + Teal) with multi-language support (EN, ES, RU), dynamic video per language, long-form copywriting conversion funnel, and rigorous qualification funnel (live webcam + OnlyFans + brand building, 18+ and basic English mandatory).
2. An **admin-only whale-conversion ad-page generator** — admin fills a form per model → system injects into a ready HTML template baked with 5 psychological drivers (Personal Attention Illusion, Low Barrier First Action, Controlled Tease, Scarcity + Time Pressure, Escalation Path) → admin previews the page and downloads a **standalone HTML file**.

## Personas
- **Visitor / aspiring model** — lands on `/`, consumes the recruitment funnel, applies.
- **Admin (single user)** — logs in at `/admin/login`, manages ad pages at `/admin`, creates/edits at `/admin/new` · `/admin/edit/{id}`.
- **Whale / viewer** — lands on `/ad/{slug}` or the downloaded HTML file, funneled to the CTA (Telegram/OnlyFans/WhatsApp).

## Tech Stack
- **Backend**: FastAPI + MongoDB (motor) + JWT (pyjwt) + bcrypt
- **Frontend**: React 19 + React Router 7 + TailwindCSS + Shadcn + Sonner toasts
- **Auth**: JWT access token — sent as httpOnly cookie AND Bearer (localStorage fallback)

## Implemented (Feb 2026)
- ✅ Model-recruitment landing page (Hero, Stats, About with dynamic video per language, ConversionFunnel, Benefits, Apply Form, FAQ, CTA) — EN/ES/RU
- ✅ **Admin JWT auth**: `/api/auth/login` · `/api/auth/me` · `/api/auth/logout`. Seeded single admin via `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
- ✅ **AdPages CRUD** (admin-protected): `GET/POST /api/admin/adpages`, `GET/PUT/DELETE /api/admin/adpages/{id}`, `GET /api/admin/adpages/{id}/html` (download).
- ✅ **Public**: `GET /api/public/adpages/{slug}` · `GET /api/public/adpages/{slug}/html`.
- ✅ **Whale-conversion HTML template** (`backend/adpage_template.py`) — self-contained page with hero + online badge + personal message + chat teaser + blurred tease grid + scarcity timer + sticky CTA + fan counter. Baked with all 5 psychological drivers. Images embedded as base64 so downloaded `.html` runs anywhere.
- ✅ **Admin UI**: Login, Dashboard (list/empty state, copy link, download HTML, edit, delete), AdPage Editor (model name/tagline/bio/location/CTA link/label/slug/viewer-count/spots-left + hero photo upload + up to 9 tease photos + live iframe preview).
- ✅ **Public ad page** at `/ad/{slug}` rendered via iframe that loads backend-generated HTML — identical to the downloadable file.
- ✅ E2E tested — 100% backend + 100% frontend (iteration_1).

## Backlog / Future (P1 → P3)

### P1 — Recruitment page polish (10 conversion levers)
Apply the user-provided 10 conversion levers to the recruitment page at `/`:
- Soft Identity Shift ("Try it for 7 days"), First Money Momentum, Micro-Commitment Funnel (3 yes-clicks), Remove Qualification Fear, Hidden Demand Illusion, Dual Path Choice (part/full time), Fear→Relief Flip, Instant Response ("approved in minutes"), Raw POV testimonials, Exit Regret Trigger.
- Finish rendering the 3 orphaned components (`TestimonialsSection`, `OpportunityAwareness`, `QualificationFunnel`) in `Home.jsx`.

### P1 — Real applications backend
- Persist recruitment form submissions to `/api/applications`.
- Admin panel tab to view/approve/reject applications.

### P2 — Ad page analytics
- Click-tracking on `goCta()` (source: main/soft/chat).
- Dashboard card shows views + CTA-click counts per slug.

### P2 — Auth hardening
- Brute-force lockout (5 attempts / 15 min) on `/api/auth/login`.
- Move token to httpOnly cookie only (drop localStorage fallback).
- Tighten `CORS_ORIGINS` to explicit preview origin.

### P3 — Multi-admin + template variants
- Invite / role-based admin accounts.
- Multiple whale-template variants (the user can pick "teaser chat", "VIP private room", "late-night loneliness" flavors).
- Email notification on new application (Resend).

## Environment Variables
- Backend: `MONGO_URL`, `DB_NAME`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CORS_ORIGINS`
- Frontend: `REACT_APP_BACKEND_URL`

## Seed / Credentials
See `/app/memory/test_credentials.md` — admin@fluffin.com / Fluffin@2026.
