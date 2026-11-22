# Meeting Notes — 2026-11-22 — Email Newsletter + Footer Revision

- **Date:** 2026-11-22
- **Type:** UI revision + feature exception (authorized)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-097`, `D-098`; `D-096` (superseded in part); `UI-21`, `UI-34`, `UI-35`

---

## Direction

- No separate newsletter section: put a **small email signup inside the footer**.
- Newsletter must be **email**, not the WhatsApp list.
- Integrate a real backend if needed.
- Footer link lines felt too widely spaced.
- Footer hover should match the site-wide **red** link hover.

## Footer decisions

- Newsletter form sits in the brand column under the blurb: `Newsletter` label, one line of copy,
  email + Subscribe, consent/privacy note.
- Footer link rows: **44px on coarse pointers**, **36px on fine pointers** (desktop mouse); column
  gap removed. This is the reason the stack previously felt airy — every row was a 44px touch
  target with an extra 4px gap.
- Hover: refined red `#B90D16` is only ~2.6:1 on olive, so footer hover uses the new
  **`accent-soft`** token (`#F2747C`, ~6.2:1) — same red family, clearly red, AA-safe.
- Focus stays on `brass-soft` for dark surfaces.

## Backend

- Prisma `NewsletterSubscriber` + `NewsletterStatus`; migration
  `20261122160000_add_newsletter_subscribers` applied to the dev database.
- `features/newsletter/`:
  - Zod email normalisation + token validation.
  - Server action with honeypot, idempotent upsert, IP **HMAC** rate limit (5 per 10 min, no raw
    IP stored), generic errors.
  - Consent timestamp + source; single opt-in.
- Admin:
  - `/admin/newsletter` list (email, status, source, joined), subscribed/total counts.
  - `/admin/newsletter/export` CSV of active subscribers (admin-only, no-store, CSV-injection
    sanitised).
  - Nav entry under Orders.
- Public `/newsletter/unsubscribe?token=` page; per-subscriber cuid token; `noindex`.
- Privacy page + copy deck updated to cover newsletter email, consent, and unsubscribe.

## Not built (tracked)

- Actual campaign sending and double opt-in: need ZeptoMail credentials and a sender/campaign
  flow (`UI-35`). The client can export the active list meanwhile.
- Exact official Facebook URL still pending (`UI-21`).

## Verification

- `prisma migrate deploy` — applied.
- DB smoke: create/count/delete a `NewsletterSubscriber` row — pass; defaults and token generation
  verified.
- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 43/43 pass (new newsletter validation/CSV tests).
- `npm run build` — pass; `/admin/newsletter`, `/admin/newsletter/export`,
  `/newsletter/unsubscribe` present.

---

## Revision — footer structure (`D-099`)

- The footer now uses **five columns at `lg+`**: brand + newsletter · Shop · Help · About ·
  **Contact**. Contact moved out of the tall brand column into its own column, using the right side
  of the footer and cutting the dead space under the link columns.
- Padding/gaps tightened (`py-10`, `gap-8`).
- `accent-soft` strengthened from `#F3A6AB` to **`#F2747C`** so the footer hover reads clearly
  red while remaining AA on olive (~6.2:1). Brand red itself remains below AA on olive and is not
  used for small text there.
- Newsletter remains a small block inside the footer's brand column; no separate section.
