# Meeting Notes — 2026-11-25 — Account Profile & Password Sign-in

- **Date:** 2026-11-25
- **Type:** Audit + decision + build (feature workstream)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-145`; `D-010`; `D-066`; `FR-ACC`; `D-076`; `D-109`

---

## Audit — actual code state (2026-11-25)

- **Sign-in** is Auth.js v5 Credentials with a **dev OTP only** (`src/lib/auth.ts`); it accepts
  `DEV_OTP_CODE` outside production. There is no OTP send integration yet (MSG91/email pending).
- **Account creation** happens on the first successful OTP (`findOrCreateCustomer`); email or phone
  is the identifier. `Customer.name` exists but is nullable and is **never collected**.
- **Root cause:** OTP-first was chosen for speed (`D-010`/`D-066`), but no follow-up profile step was
  built; the authorize method also substitutes email/phone for `name`, hiding the gap.
- **Profile** (`/account/profile`) is read-only and says to contact support for changes.
- **Checkout** (`/checkout`) is a paused placeholder (`D-109`) — no form or order creation.
- **Security gaps:** no password fields/hashes, no login throttling/lockout, no app-level rate
  limiter, no profile-completion gate.
- Sign-up and sign-in already share `/login` (`/signup` redirects).

## Decision (`D-145`)

1. **Keep OTP-first**, add **optional password** sign-in (not a replacement).
2. **Profile prompt after account creation:** the account overview shows a completion card; its CTA
   opens `/account/profile?welcome=1`. The prompt is skippable (checkout enforces the name later).
3. **Checkout enforcement:** a signed-in customer without a name gets a name step on `/checkout`;
   saving updates the `Customer`. Order creation must require a name server-side when checkout is
   live. Guest checkout will collect its own details when built.
4. **Profile editing:** name editable; verified email/phone read-only (support request only) —
   prevents account takeover via unverified identifiers. Password card to add/change.
5. **Forgot password:** `/forgot-password` verifies the identifier with a one-time code, then sets a
   new password and clears any lockout. Generic responses avoid account enumeration.
6. **Security:** scrypt hashing, constant-time compare, dummy hash work for unknown identifiers,
   5 failures → 15-minute lockout, generic errors, no secrets/PII in logs.
7. **Known dependency:** OTP send/verification is still the dev scaffold; production password reset
   requires real MSG91/email OTP (already a launch dependency).

## Full flow

1. New customer enters email/phone + OTP → account created → lands on the account overview with a
   profile-completion prompt (and an add-password prompt once the name is set).
2. Prompt: name form, optional password; the card is skippable; checkout enforces the name.
3. Account header/banner keeps prompting while the name is missing; checkout blocks with a name step.
4. Returning customer signs in with password **or** one-time code.
5. Forgot password → identifier + code + new password → sign in.
6. Profile → edit name, add/change password; email/phone display read-only.

## Implementation plan

- Schema: `Customer.passwordHash`, `failedLoginAttempts`, `lockedUntil` (additive migration).
- New pure modules: scrypt password helpers; profile/password Zod schemas; lockout helpers.
- Auth: `otp` + `password` Credentials providers; password service with lockout.
- UI: login tabs, forgot-password page, editable profile forms, checkout name step.
- No identifier editing, no admin UI changes, no order-creation changes (checkout still paused).

## Docs updated

- Decision log (`D-145`); requirements (`FR-ACC-01/07/08/09`, `NFR-SEC-03`); feature scope;
  roadmap; timeline; data model; security; tech stack; stack inventory; integrations.
- UI inventory + audit (`UI-54`); open questions (`Q-021`); risks (`R-019`); `docs/README.md`.
- Client docs: requirements checklist and technology overview.

## Verification

- `npm run lint` — pass.
- `npm run typecheck` — pass.
- `npm test` — 22 files, 102 tests pass (new: password hashing, profile/password schemas).
- `npm run build` — pass; 43 routes including `/login`, `/forgot-password`, `/account/profile`,
  `/checkout`.
- Migration `20261125054133_add_customer_password_auth` applied; Prisma Client regenerated.
- HTTP smoke test: OTP sign-in created a customer (name empty), password sign-in succeeded after
  setting a hash, `/account` showed the completion prompt, `/account/profile` showed the name field
  and password section; the temporary test customer was removed afterwards.
