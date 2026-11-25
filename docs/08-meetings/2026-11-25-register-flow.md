# Meeting Notes — 2026-11-25 — Register Flow

- **Date:** 2026-11-25
- **Type:** UX decision + build (feature workstream)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-146`; `D-145`; `FR-ACC-01`; `FR-ACC-10`

---

## Problem

There was no dedicated register page: `/signup` redirected to `/login`, which now offers Password and
One-time-code tabs. A first-time customer choosing Password had no way to create one, and the page
mixed sign-in and sign-up in a confusing way.

## Decision (`D-146`)

1. **Registration stays OTP-only.** New `/register` page: phone/email + one-time code, no password
   field. `/signup` redirects there; the header Register link points there.
2. **Login is for returning customers.** `/login` keeps Password and One-time-code tabs and gains a
   clear "New to Onusri? Create an account" link.
3. **Password is created after first sign-in.** Registration success goes to
   `/account/profile?welcome=1`, showing the name form and optional password card. OTP sign-in for a
   profile without a name goes there too. Account banners continue prompting after a skip.
4. No backend, provider or schema change; the same OTP provider creates the account.

## Flow

1. Header **Register** → `/register` (OTP only) → account created.
2. Land on `/account/profile?welcome=1` → add name + optional password (skippable).
3. Returning customer → `/login` → password or one-time code.
4. Missing name → profile prompt after sign-in; missing password → account banner.
5. Forgot password → `/forgot-password` → one-time code + new password.

## Verification

- `npm run lint` — pass.
- `npm run typecheck` — pass.
- `npm test` — 22 files, 102 tests pass.
- `npm run build` — pass; `/register` and `/login` static, `/signup` redirects to `/register`.
- Smoke test: `/register` 200, `/login` 200, `/forgot-password` 200.
