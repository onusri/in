# User Journeys

**Status:** DRAFT
**Last updated:** 2026-11-20

Each journey is a sequence of screens/states. `[ ]` = step, `→` = transition.
These drive the UI inventory (`03-design/ui-inventory.md`) and tests (`04-engineering/testing.md`).

---

## J1 — Browse to purchase (core conversion)

1. Lands on **Home** (organic/social/ad) → sees hero lookbook, featured collections.
2. Taps a **Collection/Category** → **Product Listing Page** (filters: price, occasion, metal; sort).
3. Opens **Product Detail Page** → gallery + zoom, selects **variant** (size/length/metal), opens **size guide**, reads delivery estimate.
4. **Add to cart** → cart drawer shows line items + subtotal.
5. **Cart page** → applies coupon (optional) → **Checkout**.
6. Checkout: contact (guest or login via OTP) → shipping address (pincode validated) → shipping method → **online payment via Razorpay**.
7. Razorpay checkout → payment success → **Order confirmation** page + email (+ invoice).
8. Order appears in **Account → Orders** with tracking timeline.
9. Later: shipment updates visible via tracking; admin advances status.

**Edge cases:** out-of-stock variant, failed payment (retry/resume), checkout paused before Razorpay, coupon invalid, session expiry.

---

## J2 — Custom design request (bespoke funnel)

1. From nav/Home/PDP → **Custom Design** page explaining the process and lead times.
2. Fills inquiry form: occasion, budget range, description, reference **image upload**, contact.
3. Submits → confirmation message; **admin notified** (email + dashboard).
4. Admin reviews in **Admin → Design Requests**, replies offline (call/email/WhatsApp), advances request status.
5. (v2) Customer sees request status in account.

**Edge cases:** image too large/invalid type, spam (rate limit/captcha), duplicate submission.

---

## J3 — Find and track an existing order

1. Logs in via **phone OTP** → **Account → Orders**.
2. Opens an order → sees status timeline (Placed → Confirmed → Packed → Shipped → Delivered),
   shipment/courier + tracking link, invoice download.
3. If not logged in: uses **order lookup** via order ID + phone/email (`Q` — confirm desired).

---

## J4 — Admin daily operations

1. Logs into **/admin** → dashboard (today's orders, low stock, new design requests).
2. **Products:** create product → set variants + stock → upload images → publish.
3. **Orders:** filter new orders → verify online payment → mark confirmed → print packing slip/invoice → mark shipped with tracking.
4. **Inventory:** adjust stock; low-stock alerts.
5. **Content:** publish lookbook/blog post; respond to design requests.
6. **Coupons:** create a festive discount code.

**Edge cases:** payment webhook delayed, refund needed, oversell prevention, order cancellation.

---

## J5 — Wishlist & shortlist

1. Logged-in (or local for guest, `Q`) user taps ♡ on a product → saved to **Wishlist**.
2. Account → Wishlist → move to cart or remove.
3. Wishlist items show stock status.

---

## Critical paths (must be rock-solid)

- **J1** end-to-end on mobile (highest business value).
- **J2** submission → admin visibility (differentiator).
- **J4** product creation + order fulfilment (owner can operate).
- **J3** tracking (reduces support).

These critical paths are the priority for Playwright e2e tests.
