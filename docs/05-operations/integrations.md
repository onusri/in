# Integrations

**Status:** PROPOSED
**Last updated:** 2026-11-20

External services and how they connect. Each integration is isolated behind an adapter in
`features/*` so it can be swapped.

---

## Razorpay (payments)

- **Flow:** server creates Razorpay Order → client opens hosted checkout → callback → server verifies signature → webhook as authoritative confirmation → mark order `PAID`.
- **Endpoints used:** Orders API, Payments API (refunds), Webhooks.
- **Webhook events:** `payment.captured`, `payment.failed`, `refund.processed` (and `order.paid` if useful).
- **Security:** verify `X-Razorpay-Signature` with raw body; dedupe by event id.
- **Config:** test keys in local/preview, live keys in prod; webhook secret per env.
- **Client must provide:** account + KYC complete, keys, settlement account (`D-015`).
- **Provider adapter (`D-048`):** Razorpay is the only gateway in v1 behind a `PaymentProvider`
  interface; Cashfree can be added later without changing checkout.
- **Failure handling:** if webhook missed, reconciliation job checks pending orders against Razorpay.

## Cash on Delivery (in-house)

- Serviceability from pincode allowlist (`config/shipping.ts`), restricted to **Assam + Northeast**
  at launch (`D-086`).
- **₹10,000 cap + OTP confirmation**; prepay above cap; block repeat cancellers (`D-024`).
- No third-party dependency; integrates with order status machine.

## Shipping provider — Shiprocket (`D-025`)

- **Shiprocket** aggregator: provider supports pan-India, but checkout is restricted to
  **Assam + Northeast** at launch (`D-086`). COD remittance and tracking API; manual AWB entry
  remains a fallback.
- Adapter interface: `createShipment(order)`, `getTracking(awb)`, `cancelShipment(awb)`.
- Rate calculation: client-supplied zone table (`config/shipping.ts`) or provider rates.

## ImageKit (media)

- Product images + design-request uploads.
- Use signed uploads from the server; store ImageKit `filePath`; deliver via URL transformations (responsive widths, auto format/quality).
- Alt text stored in DB, not only ImageKit.

## Zoho ZeptoMail (transactional email)

- Order confirmation, payment failure, shipping update, admin new-order, admin new-design-request, OTP fallback.
- HTML templates in `lib/email`; sent via ZeptoMail API/SMTP.
- `MAIL_FROM` on a verified domain (client domain DNS: SPF/DKIM/DMARC).
- Human inbox (`support@` / `orders@`) is **Zoho Mail**, separate from ZeptoMail.

## SMS / OTP provider — MSG91 (`D-026`)

- **MSG91** for phone OTP; DLT registration required in India for transactional SMS. Email-OTP fallback.
- Rate-limited; OTP expiry ≤5 min; single-use.

## Analytics

- GA4 via `next/script` (consent-gated), Vercel Analytics. See `analytics.md`.

## GST / invoicing

- No external API in v1: generate invoice PDF server-side with GSTIN, HSN summary, tax split (`D-017`).
- Keep sequential invoice numbering; store PDF in object storage/ImageKit, link from order.

## Integration failure policy

- **Never block a sale** on non-critical integrations (email, analytics) — log and retry.
- **Always block** on payment verification for online orders (fail closed).
- All third-party calls wrapped with timeouts + retries (idempotent) + error capture in Sentry.
