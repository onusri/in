# Checkout & Payment Flow

**Status:** CONFIRMED — Razorpay only + provider adapter (`D-048`); **COD checkout + OTP implemented (`D-065`/`D-071`)**
**Last updated:** 2026-11-22

> Implementation: COD order flow is live (address, pincode quote, OTP, stock lock, idempotency); Razorpay is pending KYC.

Online payments use **Razorpay only** for v1, behind a `PaymentProvider` adapter so Cashfree can be
added later without changing checkout. **Cash on Delivery (COD)** is in-house. Currency **INR**;
money in integer paise.

---

## 1. Providers

| Provider | Role | Notes |
|---|---|---|
| **Razorpay** | Online (UPI/cards/netbanking/wallets) | Hosted checkout, refunds, webhooks |
| **COD** | Offline payment | Pincode serviceability, ₹10,000 cap, OTP (`D-024`) |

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

## 5. COD flow

1. Validate pincode serviceability. Apply the **₹10,000 cap to the total payable** (subtotal +
   shipping + COD fee); above the cap, only prepaid payment is offered (`D-024`/`D-071`).
2. **OTP confirmation** to the customer's phone (`D-071`):
   - 6 digits, 5-minute expiry, single-use, max 5 attempts; resend invalidates the previous code.
   - Salted hash (scrypt); bound to phone + cart token hash; no plaintext OTP stored.
   - Sends: 3 / 10 min per phone, 10 / 10 min per cart, 60-second cooldown.
   - Verified proof is valid for 10 minutes and is claimed atomically with order creation
     (replay-safe).
   - Dev uses `000000`; **production fails closed until MSG91 is connected**.
3. Create `Order` (`CONFIRMED`), commit stock; send confirmation.
4. Fulfilment without online payment; reconciliation not applicable.
5. Block repeat cancellers / flag high-risk customers (post-v1 follow-up).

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
- COD refunds handled manually/offline and recorded as an `OrderEvent` + `Refund` note.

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

- [x] COD OTP: wrong/expired/replayed codes rejected; cap enforced on total.
- [ ] COD order: confirm → stock committed → confirmation email.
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
