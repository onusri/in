# Browser Push Notifications

**Status:** CONFIRMED (v1.1 scope, `D-143b`) — not a v1 launch requirement
**Last updated:** 2026-11-24

Consent-first browser notifications via **Firebase Cloud Messaging (FCM)** for guests and signed-in
customers. Email/account pages remain the authoritative record for orders; push is best-effort.

## 1. Scope

| Notification | Audience | Notes |
|---|---|---|
| Back-in-stock | Guests + accounts | Shopper taps "Notify me" on an out-of-stock product; one push when it restocks |
| New arrivals / collection drops | Opted-in subscribers | Marketing consent; frequency-capped; admin-sent campaign |
| Price drop / offers | Opted-in followers of the product | Marketing consent; only for explicitly followed/wishlisted items |
| Order status | Opted-in customers | Supplement to email/account updates; never the only channel |
| Wishlist reminders | Signed-in customers | Gentle reminder; frequency-capped |

## 2. Architecture

- **Client:** Firebase JS SDK on the storefront registers a service worker and obtains an FCM token
  with the public VAPID key.
- **Token registration:** server endpoint stores the token against an anonymous device record for
  guests; on sign-in it is linked to the `Customer` (account tokens may merge device tokens).
- **Sending:** server sends via FCM HTTP v1 using a **service account** held only in Vercel env vars.
- **Payloads:** minimal — title, short body, deep link (product/collection/order); no PII, prices
  beyond the offer headline, or payment data.
- **Preferences:** per-category toggles stored server-side for accounts; device-level for guests.
  Unsubscribe deletes/invalidates the token.
- **Fallback:** notification failure never blocks commerce; order messaging stays on email/account.
- **Ops:** clean up stale tokens on FCM "unregistered" responses; no Firestore/Analytics required.

## 3. Consent (non-negotiable)

- Show a **soft, dismissible prompt** on visit (custom UI, not the browser dialog). Ask once per
  session with a cooldown; never nag.
- Call the **browser permission request only after an explicit user click** (user gesture). Do not
  auto-request on page load — Chrome/Safari block or penalise it.
- Explain the value in one line and link the privacy policy; record consent **version, timestamp,
  source and category choices**. Consent and preference UI follows `03-design/ui-guardrails.md`
  (semantic tokens, 44px targets, complete states, WCAG AA).
- Offer per-category opt-in: back-in-stock, new arrivals, price drops/offers, order status,
  wishlist reminders. Marketing categories start **off** until chosen.
- Easy withdrawal in-page and from browser settings; honour revocation immediately.
- **iOS Safari:** web push requires iOS 16.4+ and the site **added to the Home Screen**; regular
  Safari tabs cannot receive push. State this in the UI when relevant; do not fake support.

## 4. Frequency, relevance & quality

- Respect quiet hours (default 21:00–09:00 IST, configurable) and per-category frequency caps.
- Deduplicate events (one back-in-stock push per subscription; no repeat for the same restock).
- Back-in-stock requests expire after a configurable window (default 90 days) if not triggered.
- Suppress campaigns during major outages or when the catalogue link is unavailable.
- Admin campaign sends require an explicit confirmation and show the estimated audience size.

## 5. Privacy & security

- FCM service-account credentials are **server-only**; never expose them with `NEXT_PUBLIC_`.
- Token registration endpoints are rate-limited, validated and CSRF-protected; no token enumeration.
- Tokens are opaque identifiers; link to a customer only after authentication.
- No PII or secrets in notification payloads; deep links only.
- Consent and preference changes are auditable; delete tokens on account deletion/unsubscribe.
- Update the privacy policy for push consent, Firebase/Google as processor, retention and withdrawal
  (DPDP review with the client's advisor).
- CSP/Permissions-Policy allow only the required FCM/service-worker endpoints.

## 6. Metrics & runbook

- Track: tokens registered, opt-in rate, permission denial/dismiss rate, sends, failures, clicks,
  unsubscribes, per-category performance.
- Alert on delivery failure spikes, credential errors, or stale-token growth.
- Rotate the service account on suspicion; revoke at handover.
- Feature-flag the whole capability for a staged rollout; disable without shipping code.

## 7. Out of scope

- Native mobile apps, SMS/WhatsApp push campaigns, in-app inbox, rich media notifications, A/B
  testing, AI-timed sends, and notification-driven discounts. Revisit after v1.1 data.

## 8. Related

`D-143b`; `FR-NTF-*`; `NFR-NTF-01`; `05-operations/integrations.md`; `04-engineering/security.md`;
`C-25`; `Q-020`; `08-meetings/2026-11-24-browser-notifications.md`.
