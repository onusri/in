# Meeting Notes — 2026-11-22 — OTP Sign-in = Sign-up

- **Date:** 2026-11-22
- **Type:** Auth UX clarification / fix
- **Attendees:** Developer (agent); bridge person asked why there is no sign-up page
- **Related:** `D-066`; `docs/04-engineering/security.md`

---

## Discussion

- There is a `/login` page but no `/signup`. This is intentional for **OTP-first** auth: entering a
  phone/email and verifying a code both signs you in and creates the account if it is new.
- The previous dev provider only returned a session and did **not** persist a `Customer`; the copy
  also said only "Sign in". Both are fixed.

## Changes

- **`findOrCreateCustomer`** + identifier normalisation (email or Indian phone).
- Dev OTP provider now creates/returns a real `Customer` and derives `OWNER`/`STAFF` from
  `AdminUser` (otherwise `CUSTOMER`).
- Login copy: **"Sign in or create account"** + "we'll create your account automatically".
- Added `/signup` → redirects to `/login` (shared flow).
- Added unit tests for identifier normalisation.
- Removed the now-unused `ADMIN_EMAIL` dev env var (roles come from `AdminUser`).

## Decision

| ID | Decision |
|---|---|
| `D-066` | OTP-first sign-in/sign-up; first verified OTP creates the Customer; no password/signup form |

## Verification

- New email sign-in creates a `Customer`; session returns that customer id and `CUSTOMER` role.
- `owner@onusri.test` returns `OWNER` (from `AdminUser`).
- Invalid identifiers are rejected.
- Tests, typecheck, lint, build pass (see session report).

## Notes

- The **dev OTP bypass** remains non-production only. Production requires MSG91/email OTP (`D-026`);
  the same `findOrCreateCustomer` call will run after real verification.
- Password-based sign-up is intentionally not built; adding it would be a separate decision.
