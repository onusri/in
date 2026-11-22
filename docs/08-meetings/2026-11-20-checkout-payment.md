# Meeting Notes — 2026-11-20 — Checkout & Payment Flow

- **Date:** 2026-11-20
- **Type:** Pre-code engineering discussion
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-048`; `docs/04-engineering/checkout-payment-flow.md`

---

## Purpose

Decide the checkout/payment architecture and whether to use one or two payment gateways.

## Discussion

- Compared: one gateway (Razorpay) vs two with manual fallback vs two with smart routing.
- Key insight: adding a gateway does **not** improve success by itself; only smart routing does, and
  naive routing risks double charges, orphaned orders, and dual reconciliation.
- Confirmed **COD is in-house** (not a gateway): pincode serviceability, ₹10,000 cap, OTP (`D-024`).
- Agreed to build a **`PaymentProvider` adapter** so Cashfree can be added later as a config + adapter
  change, not a checkout rewrite.
- Detailed the flow: server-authoritative totals, stock reservation with expiry, Razorpay hosted
  checkout, webhook-authoritative payment status, idempotency, failure/retry, refunds, reconciliation.

## Decision

| ID | Decision |
|---|---|
| `D-048` | **Razorpay only for v1**, behind a `PaymentProvider` adapter; Cashfree deferred; no auto-routing |

## Consequences

- `checkout-payment-flow.md` created (CONFIRMED).
- `data-model.md` adds `Order.reservationExpiresAt`; integrations/architecture updated.
- Simpler reconciliation and refunds at launch; future gateway is low-effort.

## Action items

| # | Action | Owner |
|---|---|---|
| 1 | Razorpay account + KYC + webhook secret | Client (`D-015`) |
| 2 | Implement RazorpayProvider + stock reservation + webhook | Developer — Phase 3 |
| 3 | Reconciliation job + alerts | Developer — Phase 3 |
| 4 | E2E: COD, Razorpay test, invalid/duplicate webhook, oversell | Developer/QA — Phase 3 |
