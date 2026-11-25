# Integrations

**Status:** PROPOSED
**Last updated:** 2026-11-25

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

## Shipping provider — Shiprocket (`D-025`)

- **Shiprocket** aggregator with **pan-India** serviceability (`D-110`); standard rates: free above
  ₹1,999, ₹99 flat below.
- Tracking API + webhooks; manual AWB entry remains a fallback. No COD remittance (`D-109`).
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
- The send step creates an `OtpChallenge` (HMAC-hashed, 5-minute expiry, single-use, resend caps). Delivery is a dev stub outside production; production sends fail closed until MSG91/email is wired (`D-147`, `C-05`).
- Rate-limited; OTP expiry ≤5 min; single-use.
- Password reset uses the same OTP verification. Production reset stays disabled until real OTP send/verify and reset rate limits ship (`D-145`, `Q-021`).

## Analytics

- GA4 via `next/script` (consent-gated), Vercel Analytics. See `analytics.md`.

## GST / invoicing

- No external API in v1: generate invoice PDF server-side with GSTIN, HSN summary, tax split (`D-017`).
- Keep sequential invoice numbering; store PDF in object storage/ImageKit, link from order.

## Firebase Cloud Messaging — browser push (v1.1, `D-143b`)

- **Consent-first:** soft prompt on visit; browser permission only after an explicit click; consent
  version/time and per-category choices recorded. No auto-request on load.
- **Client:** Firebase JS SDK registers a service worker and gets an FCM token (public VAPID key).
- **Server:** token registration (anonymous device for guests; linked/merged to the customer on
  sign-in); sends via FCM HTTP v1 using a server-only service account.
- **Payloads:** title/body/deep link only; no PII or payment data. Email/account pages remain
  authoritative for orders; push is best-effort.
- **Preferences & quality:** per-category toggles, quiet hours, frequency caps, dedupe; marketing
  categories default off; unsubscribe and stale-token cleanup.
- **Security:** service-account credentials in Vercel env only; rate-limited token endpoints; CSP/
  Permissions-Policy limited to required FCM/service-worker endpoints (`NFR-NTF-01`).
- **iOS:** web push requires iOS 16.4+ and Add to Home Screen; state this honestly in the UI.
- **Ops doc:** `05-operations/notifications.md`.

## Integration failure policy

- **Never block a sale** on non-critical integrations (email, analytics) — log and retry.
- **Always block** on payment verification for online orders (fail closed).
- All third-party calls wrapped with timeouts + retries (idempotent) + error capture in Sentry.
