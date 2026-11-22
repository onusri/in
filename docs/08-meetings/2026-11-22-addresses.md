# Meeting Notes — 2026-11-22 — Saved Addresses & Checkout Prefill

- **Date:** 2026-11-22
- **Type:** Storefront account feature
- **Attendees:** Developer (agent)
- **Related:** `D-070`; `docs/04-engineering/security.md`

---

## What was built

- `/account/addresses`: list, add, edit, delete, set-default.
- **Max 10 addresses** per customer; every customer keeps exactly one default when addresses exist.
- Deleting the default promotes the most recent remaining address.
- **Checkout prefill**: default address fills the form; a “Use a saved address” selector switches
  addresses and recalculates the pincode quote.
- Account nav now includes Addresses.

## Security

- All address actions require auth and scope by `customerId` (no cross-customer edits/deletes).
- Zod validation for name/phone/address/city/state/pincode.
- Transactional default handling.

## Verification (real Neon data)

- Service test: first address default → second marked default → set first default → delete first;
  remaining address became default (`44 Second Street`).
- `/account/addresses` **200** with address + default badge.
- `/checkout` **200** with saved-address selector and prefilled address.
- Test customer/addresses/cart cleaned up.
- `typecheck`, `lint`, **tests 22/22**, `build` pass.

## Deferred

- Profile editing.
- Saving a new address during checkout.
- Address labels (Home/Work) and country selection.
