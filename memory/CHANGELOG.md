# Fluffin — Changelog

## 2026-02 — Iter 3 · Applications backend + remaining conversion levers
- Public `POST /api/applications` — persists QualificationFunnel submissions with 18+/English server-side validation
- Admin endpoints: `GET /api/admin/applications[?status]`, `PATCH /api/admin/applications/{id}` (new/approved/rejected), `DELETE /api/admin/applications/{id}` — all JWT-guarded
- Public `GET /api/public/contact` reads `ADMIN_TELEGRAM` / `ADMIN_WHATSAPP` from `.env` for Instant Response buttons
- `QualificationFunnel` now POSTs to real API and shows a success screen with Telegram + WhatsApp quick-contact buttons (Instant Response lever)
- Added `DualPathChoice` section (Part-time vs Full-time cards) — picking one pre-fills QF hours and scrolls to form
- Added Raw POV video row to `TestimonialsSection` (3 phone-style vertical cards with modal, Unsplash placeholders — swap to real videos later)
- Admin dashboard has two tabs now: `Ad Pages` and `Applications`
- Applications tab: filter pills (all/new/approved/rejected), row expansion, approve/reject/delete per row
- Tested: 100% backend (31/31 pytest) + 100% frontend pass (iteration_3)

## 2026-02 — Iter 2 · Recruitment page polish (frontend-only)
- Added `MicroCommitment` 3-yes-click funnel between hero and stats (reveals scroll-to-form CTA when all 3 are yes)
- Replaced old inline apply form with new 4-step `QualificationFunnel` — step 1 validates 18+/English/webcam/OnlyFans/long-term brand confirmations; step 2 captures hours/goal; step 3 personal info; step 4 email + Telegram/WhatsApp contact
- Added `StickyExitCta` bar that appears past 600px scroll with localized exit-regret copy
- Added opportunity-awareness + testimonials sections into the page flow (they were orphaned before)
- Updated stats to surface "72h first payout" (First Money Momentum lever)
- Added "live tonight" badge in hero (Hidden Demand Illusion lever)
- All new copy localized to EN / ES / RU
- Silenced background 401 on `/auth/me` probe by only probing on `/admin` routes
- Tested: 100% frontend pass (iteration_2)

## 2026-02 — Iter 1 · Admin whale-conversion ad-page generator
- JWT admin auth (seeded `admin@fluffin.com`), cookie + Bearer token
- AdPages CRUD (`/api/admin/adpages`) + download (`/api/admin/adpages/{id}/html`)
- Public page at `/ad/{slug}` + public HTML endpoint
- Whale-conversion HTML template (`backend/adpage_template.py`) baked with 5 psychology drivers: Personal Attention, Low Barrier, Controlled Tease, Scarcity, Escalation
- Admin UI: login + dashboard (list/copy/download/delete/open) + AdPage editor with base64 image uploads + live iframe preview
- Tested: 100% backend + 100% frontend pass (iteration_1)
