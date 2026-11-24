# Checkout & Payment Flow

**Status:** CONFIRMED — Razorpay only + provider adapter (`D-048`); **COD removed and checkout paused (`D-109`)**; pan-India shipping (`D-110`)
**Last updated:** 2026-11-23

> Implementation: checkout is paused until Razorpay is integrated. No orders can be placed; COD is
> removed entirely.

Online payments use **Razorpay only** for v1, behind a `PaymentProvider` adapter so Cashfree can be
added later without changing checkout. Currency **INR**; money in integer paise.

---

## 1. Providers

| Provider | Role | Notes |
|---|---|---|
| **Razorpay** | Online (UPI/cards/netbanking/wallets) | Hosted checkout, refunds, webhooks |

**Provider adapter** (`features/payments`):

```ts
interface PaymentProvider {
  id: 'razorpay' | 'cashfree';
  createPayment(order): Promise<{ providerOrderId: string; checkout: unknown }>;
  verifyCallback(payload): Promise<{ ok: boolean; providerPaymentId?: string }>;
  verifyWebhook(rawBody: Buffer, headers): Promise<WebhookEvent>;
  refund(paymentId, amountPaise, reason): Promise<RefundResult>;
  getStatus(paymentId): Promise<PaymentStatus>;
}
```

v1 implements `RazorpayProvider`. A second gateway = a new adapter + a config switch
(`PaymentMethodConfig`), not a checkout rewrite.

> **Why one gateway:** simpler reconciliation, refunds, and support; avoids double-charge risk from
> naive auto-routing. Add a second only on evidence (downtime, success rate, settlement).

## 2. Order & payment states

- **Order:** `PENDING → CONFIRMED → PACKED → SHIPPED → DELIVERED` (+ `CANCELLED`, `RETURNED`, `REFUNDED`).
- **Payment:** `CREATED → PAID | FAILED | REFUNDED`.
- Only valid transitions are allowed; each writes an `OrderEvent`.

## 3. Checkout sequence (online payment)

1. **Validate** cart, address, pincode serviceability; apply coupon.
2. **Recompute totals server-side** (variant price + inclusive GST per `D-017` + shipping per `D-018`
   − discount). Never trust client amounts.
3. **Transaction:** check availability, **reserve stock**, create `Order` (`PENDING`) + `OrderItem`
   snapshots; set `reservationExpiresAt` (~15 min); capture an **idempotency key**.
4. **Create Razorpay order** via the adapter; return checkout data.
5. Customer pays on **Razorpay hosted checkout** (card data never touches our servers).
6. **Callback:** verify signature; treat as UX only — **webhook is authoritative**.
7. **Webhook** (`payment.captured`): verify `X-Razorpay-Signature` with raw body, **dedupe** by event
   id, mark payment `PAID`, commit stock (`quantity -= qty`, `reserved -= qty`), order `CONFIRMED`,
   write `OrderEvent`, send confirmation email/invoice.
8. **Confirmation page** shows order number, summary, delivery estimate, tracking link.
9. **Reconcile** pending orders against Razorpay on a schedule; alert on mismatches.

## 4. Stock reservation (anti-oversell)

- On submit: verify `available = quantity − reserved ≥ qty`; increment `reserved`; set order
  `reservationExpiresAt`.
- On payment success: `quantity -= qty`, `reserved -= qty`.
- On failure/expiry: `reserved -= qty` (release); order → `CANCELLED`/`FAILED`.
- **Scheduled job** releases expired `PENDING` reservations.
- All inside a DB transaction to prevent oversell under concurrency.

## 5. Checkout status (paused)

1. COD is removed; Razorpay is the only payment method (`D-109`).
2. Until Razorpay is integrated, `/checkout` shows an online-payment notice and **does not place
   orders**. The cart and server-side cart validation remain.
3. No COD OTP, cap, fee, or offline reconciliation exists.
4. Razorpay integration restores the online-payment sequence in §3.

## 6. Idempotency

- Checkout submit carries an idempotency key → duplicate submits return the same order.
- `PaymentWebhookEvent` (unique `providerEventId`) dedupes webhook retries.
- Stock changes and order creation happen once, in one transaction.

## 7. Failure & retry

- Payment failed → payment `FAILED`; order stays `PENDING` until retry or expiry.
- Customer can retry; reservation held until expiry.
- Expired order → stock released; clean state.
- Never mark `PAID` from the client callback alone.

## 8. Refunds

- Admin-initiated only (`OWNER`/`STAFF` per policy) via provider refund API.
- Record `Refund` (amount, reason, providerRefundId, status); order → `REFUNDED`.
- Partial refunds supported; never refund more than captured.

## 9. Reconciliation

- Scheduled job compares gateway payments ↔ `Payment`/`Order`.
- Alerts: paid-but-no-order, order-but-no-payment, amount mismatch, stuck `PENDING`.
- Runs at least daily; results logged.

## 10. Security

- Verify callback and webhook **signatures**; reject unsigned/invalid.
- Hosted checkout → PCI **SAQ-A**; no card data stored/logged.
- Rate-limit checkout submit; server-authoritative totals.
- Webhook endpoint: raw body preserved, idempotent, returns 200 fast.

## 11. Acceptance tests

- [x] Checkout paused: no order can be placed before Razorpay is live.
- [ ] Razorpay (test mode): pay → webhook → `PAID` → stock committed.
- [ ] Invalid webhook signature → rejected, order unchanged.
- [ ] Duplicate webhook → processed once.
- [ ] Expired reservation → stock released.
- [ ] Concurrent purchases cannot oversell the last unit.
- [ ] Partial/full refund records correct status and amount.
- [ ] Recompute totals ignore tampered client prices.

## 12. Future (Cashfree)

Add `CashfreeProvider` behind the same interface; enable via `PaymentMethodConfig`. Optional
smart routing is **out of scope** unless evidence justifies the added risk. See `D-048`.
