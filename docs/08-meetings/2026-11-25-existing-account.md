# Meeting Notes — 2026-11-25 — Registering an Existing Identifier

- **Date:** 2026-11-25
- **Type:** UX audit + decision + build
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-148`; `D-145`/`D-146`/`D-147`; `FR-ACC-12`; `Q-022`

---

## Question

What happens if someone tries to create a new account with an email or phone that already exists?

## Audit — actual behaviour

- `Customer.email` and `Customer.phone` are unique; the OTP flow uses
  `findOrCreateCustomerWithStatus`, so an existing identifier returns the existing customer.
- A concurrent create race falls back to the existing row on Prisma `P2002`; no duplicate is created.
- The old UX silently signed the person into the existing account from `/register`, which looked like
  a new account had been created.
- Email and phone are separate identifiers: using email on one account and phone on another creates
  two `Customer` rows. There is no automatic identity linking.

## Decision (`D-148`)

1. **No duplicates.** Existing email/phone always resolves to the existing `Customer`.
2. **Clear outcome.** A one-session `isNewUser` claim distinguishes new from existing accounts:
   - new → `/account/profile?welcome=1`;
   - existing → `/account?existing=1` with a notice: signed in, no duplicate created, orders and
     saved details unchanged.
3. **No enumeration before proof.** The notice appears only after a successful OTP verification; the
   send step never says whether an account exists.
4. **Passwords untouched.** OTP sign-in from the register page does not reset or replace a password.
5. **Identifier linking is separate.** Email-vs-phone account merging needs a deliberate policy and
   is tracked as `Q-022`; do not silently merge accounts.

## Validation

- Session claim: new account → `isNewUser=true`; subsequent OTP sign-in for the same identifier →
  `isNewUser=false`.
- No duplicate rows for repeated requests/sign-ins with the same email.
- Build/lint/typecheck/tests: see Verification below.

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 22 files, 102 tests pass.
- `npm run build` — pass; 44 routes.
- HTTP smoke: first OTP sign-in for a new email → session `isNewUser=true`; second OTP sign-in
  for the same email → `isNewUser=false` with the **same customer id** and `customer-rows=1`.
- Temporary test customer/challenges removed.

## Docs updated

- Decision log (`D-148`); requirements (`FR-ACC-12`); data model note; security; UI inventory +
  audit (`UI-57`); open questions (`Q-022`); `docs/README.md`.
