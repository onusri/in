# Meeting Notes — 2026-11-22 — Auth & UI Scaffold

- **Date:** 2026-11-22
- **Type:** Phase 1 implementation
- **Attendees:** Developer (agent); bridge person approved continuation
- **Related:** `D-061`, `D-062`

---

## What was built

- **Auth.js v5 (beta)** with JWT sessions and a **Credentials dev-OTP** provider.
- Server-side guards for `/account` (any signed-in user) and `/admin` (`OWNER`/`STAFF` only).
- `/login` page with phone/email + OTP form; `/api/auth/[...nextauth]` handler.
- Sign-out button; account/admin foundation pages.
- **UI primitives:** `Button`, `Input`, `Label`, `Card`, `Badge`, `cn()` helper.
- Home page links to auth/account/admin for testing.

## Security

- Dev OTP (`000000`) is accepted **only when `NODE_ENV !== "production"`**; production returns null
  until MSG91/email OTP is implemented (`D-026`).
- `AUTH_SECRET` generated locally into `.env.local` (not printed, not committed).
- CI build uses a placeholder `AUTH_SECRET` only for compilation.

## Decisions

| ID | Decision |
|---|---|
| `D-061` | Auth scaffold with dev-OTP; real OTP pending Phase 3 |
| `D-062` | UI primitives on semantic tokens (no Radix yet) |

## Verification

- `npm run typecheck`, `lint`, `test`, `build` → all pass.
- Dev server E2E:
  - `POST /api/auth/callback/credentials` → **302**
  - `/api/auth/session` → `{"user":{"name":"owner","email":"owner@onusri.test","role":"OWNER",...}}`
  - `/account` with session → **200**; `/admin` with session → **200**
  - `/account` unauthenticated → **307**; `/admin` unauthenticated → **307**
- Fixed a missing `"use client"` on the sign-out button (account page was 500, now 200).

## Next

- Replace dev OTP with MSG91/email OTP when accounts exist.
- Add session provider only if a client component needs session state.
- Build catalogue UI (Phase 2) next.
