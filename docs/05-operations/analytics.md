# Analytics & Measurement

**Status:** PROPOSED
**Last updated:** 2026-11-20

Measure the funnel from landing to purchase, plus performance and errors. Consent-gated for privacy
compliance.

---

## Tools

- **GA4** — behaviour, funnel, ecommerce events.
- **Vercel Analytics** — real-user Core Web Vitals + traffic.
- **Sentry** — errors & performance traces.
- (Optional) PostHog for product analytics if deeper funnels needed post-launch.

## Consent

- Cookie/consent banner gates analytics until accepted (India DPDP-aligned; confirm legal copy with client, `Q-015`).
- No analytics cookies set before consent; document data usage in privacy policy.

## Ecommerce event taxonomy (GA4)

| Event | When | Key params |
|---|---|---|
| `view_item_list` | PLP rendered | item_list_name, items[] |
| `select_item` | Product card tapped | item_id, item_list_name |
| `view_item` | PDP viewed | item_id, item_name, price, currency |
| `add_to_cart` | Added to cart | item_id, quantity, value, currency |
| `remove_from_cart` | Removed | item_id, quantity |
| `view_cart` | Cart page | value, items[] |
| `add_to_wishlist` | Wishlist toggle | item_id |
| `begin_checkout` | Checkout started | value, items[] |
| `add_shipping_info` | Shipping chosen | shipping_tier |
| `add_payment_info` | Payment method chosen | payment_type (razorpay) |
| `purchase` | Order confirmed | transaction_id, value, tax, shipping, items[] |
| `refund` | Refund processed | transaction_id, value |
| `search` | Site search used | search_term |
| `generate_lead` | Design request submitted | form_name=custom_design |

Rules:
- Fire `purchase` **once** on the confirmation page (guard against refresh/duplicate).
- `value` always in INR; amounts in rupees at the analytics layer (convert from paise).
- Item ids = variant SKU where possible.

## Key KPIs / dashboard

- Traffic → PDP views → add-to-cart rate → checkout starts → purchase (conversion).
- AOV (average order value), online payment success rate.
- Cart abandonment, payment failure rate.
- Custom-design submissions per week.
- Core Web Vitals (p75 mobile).

## UTM / attribution

- Standard UTM conventions for campaigns; capture first-touch source on order for reporting.

## Privacy

- No PII sent to analytics; hash or omit emails/phones.
- Data retention configured per tool; disclose in privacy policy.

## Acceptance

- GA4 DebugView shows the full funnel firing correctly before launch.
- Purchase event reconciles with actual orders (count + value) for a test day.
