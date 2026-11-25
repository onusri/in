# Meeting Notes — 2026-11-25 — OTP Request/Verify Flow

- **Date:** 2026-11-25
- **Type:** UX fix + backend hardening (feature workstream)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-147`; `D-145`; `D-146`; `FR-ACC-11`; `NFR-SEC-04`; `Q-021`

---

## Problem

Login (OTP tab), register and forgot-password showed a direct **Continue / Verify / Update** button
with a code field, but there was **no step to request a code**. The dev scaffold also accepted the
fixed code without any prior send, so the flow did not match the documented OTP model.

## Decision (`D-147`)

1. **All three pages are two-step:** enter phone/email → **Send code** → enter code → verify.
2. **Resend** with a 30-second cooldown, a live countdown and **Change** identifier on the code step.
3. **Server-side challenges** (`OtpChallenge`): HMAC-SHA256 code hash keyed by `AUTH_SECRET`,
   5-minute expiry, single-use, max 5 attempts, one active challenge per identifier, 5 sends per
   15 minutes, 24-hour cleanup.
4. **Verification consumes the challenge** in the Auth.js OTP provider (login/register) or the reset
   action. A code submitted without a request fails.
5. **Dev delivery only:** `DEV_OTP_CODE` (default `000000`), shown outside production. Production
   requests **fail closed** until MSG91/email delivery is wired (`C-05`, `Q-021`).
6. No new UI primitives; password auth and profile prompts are unchanged.

## Flow

- `/login` OTP tab: identifier → Send code → code + Resend/Change → Verify and sign in.
- `/register`: identifier → Send code → code + Resend/Change → Create account → profile prompt.
- `/forgot-password`: identifier → Send code → code + new password + Resend/Change → Update.

## Security

- Codes are never stored in plaintext; HMAC comparison is timing-safe.
- Expired/consumed challenges fail; old unconsumed challenges are invalidated on resend.
- No account-existence disclosure: any valid identifier can request a code.
- Development fixed code is disabled in production; production sends fail closed rather than
  pretending a code was sent.

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 22 files, 102 tests pass.
- `npm run build` — pass; 44 routes.
- Migration `20261125063133_add_otp_challenges` applied; Prisma Client regenerated.
- Request/verify smoke: first request succeeded, immediate resend returned the 30-second cooldown,
  first sign-in with the dev code succeeded, reusing the same code failed (single-use).
- Pages: `/login` 200, `/register` 200, `/forgot-password` 200, `/signup` 307 → `/register`.
- Temporary test customer/challenges removed.

## Docs updated

- Decision log (`D-147`); requirements (`FR-ACC-11`, `NFR-SEC-04`); data model (`OtpChallenge`);
  security; integrations; UI inventory + audit (`UI-56`); `docs/README.md`; open questions note.
