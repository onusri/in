# Meeting Notes — 2026-11-25 — Auth Error Handling

- **Date:** 2026-11-25
- **Type:** Bug fix + UX rule
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-150`; `FR-ACC-13`; `UI-59`; `D-145`/`D-147`

---

## Problem

1. Entering a wrong password (or wrong OTP) appeared to **reload the page** with no message.
2. Malformed phone/email values were only rejected server-side; the page gave no inline feedback.

## Root cause

Auth.js credentials sign-in returns **HTTP 200 with an `error` field** (`CredentialsSignin`) for bad
credentials. The client checked only `result.ok`, treated the response as success, fetched the empty
session and navigated — producing the reload.

## Decision (`D-150`)

1. Use a shared `isSignInFailure` helper: failure when the result is missing, `ok` is false, `error`
   is present, or no session is returned.
2. Show inline errors:
   - wrong password → "Incorrect phone/email or password.";
   - wrong/expired code → "That code didn't work. Check the code or request a new one.";
   - session not established → a retry message without navigation.
3. Validate phone/email on the client with the shared `normalizeIdentifier` before sending a code or
   signing in, on `/login`, `/register` and `/forgot-password`; show an inline field error and
   `aria-invalid`. Server-side validation remains authoritative.
4. No API, provider, challenge or schema changes.

## Verification

- New unit tests for `isSignInFailure` (missing, error-on-200, non-ok, success).
- `npm run lint` — pass.
- `npm run typecheck` — pass.
- `npm test` — 23 files, 106 tests pass.
- `npm run build` — pass; 47 routes.
- Auth.js behaviour confirmed: bad credentials return HTTP 200 with a login error URL; the shared
  helper now classifies that as failure, so the page stays put and shows the inline message.
- Pages smoke: `/login`, `/register`, `/forgot-password` return 200; `/signup` redirects to
  `/register`.

## Docs updated

- Decision log (`D-150`); requirements (`FR-ACC-13`); UI audit (`UI-59`); UI inventory; meeting note.
