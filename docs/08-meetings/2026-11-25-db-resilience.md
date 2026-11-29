# Meeting Notes — 2026-11-25 — Neon Connectivity & Shell Resilience

- **Date:** 2026-11-25
- **Type:** Incident fix (infrastructure resilience)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-157`; `/support` phase 2 (`D-155`)

---

## Symptom

A page (reported on `/support`) rendered the Next.js recoverable-error overlay: "The server could
not finish this Suspense boundary..." with a 500.

## Root cause

Not the support UI. Server logs showed the **storefront layout** failing while loading categories,
collections, bag count and settings:

- Neon pooled endpoint `...-pooler...` was intermittently unreachable.
- The unpooled/direct endpoint also dropped during the investigation.
- Any layout query failure took down every storefront page, including pages like `/support` and
  `/contact` that otherwise need no DB for a guest.

## Fix

1. **Local dev connection:** `src/lib/db.ts` uses `DATABASE_URL_UNPOOLED` (fallback `DIRECT_URL`)
   when `NODE_ENV === "development"`. Preview/production still use pooled `DATABASE_URL`.
2. **Circuit breaker:** `src/lib/db-resilience.ts` wraps storefront reads. Transient Prisma
   connection errors open a 30-second circuit after 2 failures; subsequent renders skip DB reads
   and use explicit fallbacks. Framework control errors (`DYNAMIC_SERVER_USAGE`, redirects) are
   rethrown and never swallowed.
3. **Honest degraded UI:** a slim banner above the header explains that some store data is
   unavailable; `/support` replaces the form with WhatsApp/call actions; support actions return a
   temporary-unavailable message instead of a generic failure.
4. **Sanitized logs:** only `{event, label, code, at}` is emitted, once per circuit open/recovery —
   `console.warn` in development (no Next overlay), structured `console.error` in production.
5. **Health probe:** `/api/health` returns 503 with `db: "down"` during failure and resets the
   circuit on a successful probe. External uptime monitoring is still required.
6. `/support` catches account-profile/order load failures through the same wrapper; pages that
   require live DB data (catalogue, account, checkout, admin) still fail correctly.

## Verification

- **Simulated outage** (separate dev instance pointed at an unreachable DB): `/`, `/support`,
  `/contact`, `/faq`, `/about` returned 200 with the degraded banner; `/support` replaced the form
  with the WhatsApp/call notice; `/api/health` returned 503.
- Logs contained **no full Prisma stack**; only the sanitized `db_unavailable` event.
- No fake catalogue data is rendered; navigation falls back empty with a visible banner.
- `npm run lint` — pass.
- `npm run typecheck` — pass.
- `npm test` — 28 files, 122 tests pass (new transient-error classification).
- `npm run build` — pass; 49 routes. `/support` and DB-backed storefront routes remain dynamic.

## Known limitations / follow-up

- Production still needs external uptime monitoring on `/api/health`, Sentry/log-drain alerting and
  periodic Neon connectivity review; the circuit reduces impact, it does not fix Neon.
- The circuit is per-process (per serverless instance); a cold instance starts closed.
- Catalogue/PDP/search/account/checkout/admin still need the live DB and fail until it recovers;
  legal/contact/support/FAQ pages and the home shell stay available.
