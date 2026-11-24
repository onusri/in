# Meeting Notes - 2026-11-23 - COD Removal & Pan-India Shipping

- **Date:** 2026-11-23
- **Type:** Commerce scope correction
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-109`, `D-110`; supersedes COD decisions and the regional shipping rule

---

## Direction

1. **No Cash on Delivery.** Remove COD from the product, docs, code, settings, admin, and database.
   Online payment (Razorpay) is the only method.
2. **Checkout is paused** until Razorpay is integrated. The checkout page explains that online
   payment is being enabled and blocks order placement. No fake orders and no COD fallback.
3. **Delete the existing COD data** — 4 orders plus their payment/OTP records — as approved by the
   bridge.
4. **Pan-India shipping.** Remove the Assam/Northeast restriction and all regional delivery copy.
   Standard rates stay: free above ₹1,999, ₹99 flat below; Shiprocket remains the courier.

## What changed - documents

- Decision log: `D-109` (COD removed, checkout paused) and `D-110` (pan-India shipping).
- Product: vision, scope, requirements, journeys, personas, roadmap, concept/IA.
- Design/copy: site copy, content style guide, UI inventory/audit, guardrails, theme.
- Engineering/ops: data model, checkout/payment flow, security, configuration, testing, SEO.
- Project: client dependencies, risks, current-state summaries.
- Client pack: proposal, SOW, questionnaire, checklists, next steps.
- Skill + `AGENTS.md`.

## What changed - code

- Checkout form/action/service and COD OTP service removed; checkout page is a paused state.
- Settings: `cod.enabled` and `cod.capPaise` removed; admin settings COD group/confirmation removed.
- Admin orders: COD filter, COD fee row, and COD mark-paid-on-delivery removed.
- Storefront: home ribbon, PDP/cart trust points, FAQ, shipping/returns, terms, privacy, order
  confirmation/account/admin fee rows.
- Seed: no COD rule; pan-India shipping zone remains.

## Data cleanup

- Delete COD orders (cascade: items, events, payments, refunds, shipments, invoices), then
  `CodOtp`, `CodRule`, and COD setting overrides.
- Drop `CodRule`, `CodOtp`, `Order.codFeePaise`, and remove `COD` from `PaymentMethod`.

## Verification

- `typecheck`, lint, unit tests, build.
- Smoke: cart, checkout paused state, home, PDP, FAQ, shipping/returns, terms, privacy, admin
  orders/settings.
- Confirm no COD copy remains in customer-facing pages and no regional delivery copy remains.

## Verified — 2026-11-23

- `npm run typecheck` — pass; `npm run lint` — pass.
- `npm test` — 67/67 pass.
- `npm run build` — pass (41 routes).
- Smoke: `/`, `/cart`, `/faq`, `/shipping-returns`, `/terms`, `/privacy`, `/shop/necklaces` → 200
  with no COD copy and "Delivery across India"; `/checkout` → 307 to `/cart` when the bag is empty;
  `/admin/orders` and `/admin/settings` → 307 to `/login` when signed out.
- DB: 0 COD orders; `CodRule`/`CodOtp` tables absent; no `cod.enabled`/`cod.capPaise` setting
  overrides; migration `20261123150000_remove_cod` applied.

## Follow-ups

- Razorpay integration is the next checkout milestone; checkout stays paused until then.
- Shiprocket pan-India serviceability still needs its normal account setup (no regional list).
- `C-05` MSG91 remains for auth OTP only.
