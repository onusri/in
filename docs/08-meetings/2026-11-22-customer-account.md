# Meeting Notes — 2026-11-22 — Customer Account Area

- **Date:** 2026-11-22
- **Type:** Phase 4 storefront implementation
- **Attendees:** Developer (agent)
- **Related:** `D-068`; `docs/04-engineering/security.md`

---

## What was built

- `/account` overview (orders count, wishlist count, recent orders).
- `/account/orders` and `/account/orders/[id]` with items, totals, timeline, shipment/tracking.
- `/account/wishlist` with saved products and remove/save toggle.
- `/account/profile` (read-only details; editing later).
- Header wishlist icon + count; PDP “Save to wishlist”.
- Checkout now links `Order.customerId` to the signed-in customer.
- Moved the account area under the storefront shell (header/footer) and removed the old `(account)` page.

## Security

- `requireCustomer` guards the account area.
- Order queries are scoped by `customerId`; another customer's order returns **404**.
- Wishlist mutations require auth and validate a published product.

## Verification (two customers, real Neon data)

- Customer A login session id matched the stored customer id (sign-in = sign-up).
- Created order A (customer A) and order B (customer B); added wishlist item for A.
- `/account` **200** with recent order; `/account/orders` **200**; order detail **200**.
- `/account/wishlist` **200** with product + header `Wishlist (1 items)`.
- `/account/profile` **200** with email.
- Customer A requesting order B → **404** (IDOR check).
- Test orders/customers deleted and stock restored.
- `typecheck`, `lint`, **tests 18/18**, `build` pass.

## Deferred

- Saved addresses CRUD + checkout prefill.
- Profile editing.
- Guest-cart merge on login.
- Guest order lookup/linking by email/phone.

## Next

- Storefront-first: custom-design form, blog/lookbook content, search.
- Or saved addresses + checkout prefill.
