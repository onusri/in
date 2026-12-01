# Testing Strategy

**Status:** PROPOSED
**Last updated:** 2026-11-20

Testing is proportionate to risk: money and orders get the most coverage; static pages the least.
CI runs unit tests on every PR; e2e runs on PRs and before releases.

---

## Test pyramid

```
        ▲  E2E (Playwright)          ~critical journeys (few, valuable)
       ┌────────────────────────┐
      ┌──────────────────────────┐   Integration (server actions + DB)
     ┌────────────────────────────┐  Unit (pure logic: money/tax/shipping/status)
```

### Unit (Vitest)
- Money formatting (Indian grouping, paise math), tax calculation, shipping rule selection,
  coupon application, order status transition rules, pincode/serviceability logic.
- Pure functions only; fast, no DB.
- **Target:** all pricing/tax logic 100%; overall meaningful coverage, not vanity %.

### Integration (server actions + test DB)
- Checkout order creation in a transaction (stock decrement, totals, snapshots).
- Webhook signature verification (valid/invalid) + idempotency.
- Auth/authorization on admin actions (deny non-admin).
- Use a disposable Neon branch or local Postgres; wrap tests in transactions/rollbacks.
### E2E (Playwright)

**Implemented (`D-170`):** `tests/e2e/guest.spec.ts` (browse → PDP → bag → paused checkout, header
search, URL filters) runs on Chromium + Pixel 5 against the production build; CI runs it after
seeding the disposable Postgres. `tests/e2e/auth.spec.ts` (register with dev OTP; admin OTP sign-in
-> support inbox reply/internal note/status -> create staff -> deactivate -> deactivated staff
blocked from `/admin`) runs against the dev server only (`npm run test:e2e:auth`) - production builds
fail OTP closed until MSG91 (`C-05`), so CI auth e2e waits on real delivery or a test-mode decision.
Test rows are removed through direct SQL in `finally`.

Critical journeys from `02-product/user-journeys.md`:
1. **J1 Browse → PDP → cart → checkout paused (until Razorpay)**
2. **J1** online payment path (Razorpay test mode; mock redirect)
3. **J2** custom-design submission → appears in admin inbox
4. **J3** login → view order + tracking
5. **J4** admin: create product → appears on storefront → fulfil an order
- Run on Chromium + a mobile viewport (Pixel 5 emulation).
- Seed known fixtures; clean up after.

## Non-functional checks

- **Accessibility:** axe-core in component/e2e tests; manual keyboard pass on key flows.
- **Performance:** Lighthouse CI budgets (see `05-operations/performance.md`) on PLP/PDP/Home.
- **Security:** dependency audit; webhook negative tests; authz tests.

## What we don't over-test (v1)

- Pixel-perfect visual snapshots (brittle) — use a few targeted screenshots, not full coverage.
- Third-party provider internals — test our adapter contract with mocks.

## Test data

- Factories/builders for Product, Variant, Order to keep tests readable.
- Deterministic seeds; no network calls in unit tests.
- Never use real PII or live keys in tests.

## CI gates

| Stage | Runs |
|---|---|
| PR | lint, typecheck, unit, integration (smoke), build — against a disposable `postgres:18` service with `prisma migrate deploy` (`D-165`) |
| Pre-release | full e2e, Lighthouse budgets, a11y scan |
| Post-deploy | production smoke (home, PLP, PDP, health endpoint) |
| Weekly/manual | Lighthouse CI vs preview/production (`lighthouse.yml`, warn-first; `D-164`) |

## Definition of done (testing)

- New logic has unit tests; changed critical flow has/updates e2e.
- No skipped tests without a linked issue/decision.
- Flaky tests fixed or quarantined within a sprint — not ignored.
