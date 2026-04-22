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
- ✅ Model-recruitment landing page with 10 conversion levers: micro-commitment, dual path choice, POV testimonials, 4-step QualificationFunnel, Instant Response screen, sticky exit-CTA
- ✅ **Admin JWT auth**: `/api/auth/login` · `/api/auth/me` · `/api/auth/logout`. Seeded single admin via `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
- ✅ **AdPages CRUD** (admin-protected): `GET/POST /api/admin/adpages`, `GET/PUT/DELETE /api/admin/adpages/{id}`, `GET /api/admin/adpages/{id}/html` (download).
- ✅ **Applications API**: public `POST /api/applications` (18+ / English server validation) + admin `GET/PATCH/DELETE /api/admin/applications` for approve/reject flow
- ✅ **Public contact**: `GET /api/public/contact` returns Telegram / WhatsApp handles from env (powers Instant Response)
- ✅ **Public ad pages**: `GET /api/public/adpages/{slug}` · `GET /api/public/adpages/{slug}/html`
- ✅ **Whale-conversion HTML template** baked with 5 psychology drivers — self-contained, downloadable `.html` via the admin dashboard
- ✅ **Admin UI**: Login → two-tab dashboard (Ad Pages · Applications) → ad-page editor with live iframe preview
- ✅ **Applications UI**: filter pills, row expansion, approve/reject/delete
- ✅ E2E tested — iter_1 (100%), iter_2 (100%), iter_3 (100% backend 31/31 pytest + 100% frontend).

## Backlog / Future

### P2 — Operational
- Real POV videos for TestimonialsSection (today: Unsplash stock image placeholders, "Video coming soon" modal)
- Replace placeholder `ADMIN_TELEGRAM` / `ADMIN_WHATSAPP` with live handles
- Rate-limit / captcha on public `POST /api/applications` (abuse prevention)
- Unique-email or duplicate-submission detection

### P2 — Ad-page analytics
- Click-tracking on `goCta()` (source: main/soft/chat)
- Dashboard card shows views + CTA-click counts per slug

### P2 — Auth hardening
- Brute-force lockout (5 attempts / 15 min) on `/api/auth/login`
- Drop localStorage token fallback (cookie-only)
- Tighten `CORS_ORIGINS` to explicit preview origin

### P3 — Multi-admin + template variants
- Invite / role-based admin accounts
- Multiple whale-template variants ("teaser chat", "VIP private room", "late-night loneliness")
- Email notification on new application (Resend) — today admin sees new applications only by refreshing
- "Approve via Telegram" — bot sends application with inline Approve/Reject buttons

### P3 — Structure
- Split `backend/server.py` (~415 lines) into `routers/auth.py`, `routers/adpages.py`, `routers/applications.py`
- Enum for `ApplicationStatusIn.status`

## Environment Variables
- Backend: `MONGO_URL`, `DB_NAME`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CORS_ORIGINS`
- Frontend: `REACT_APP_BACKEND_URL`

## Seed / Credentials
See `/app/memory/test_credentials.md` — admin@fluffin.com / Fluffin@2026.
