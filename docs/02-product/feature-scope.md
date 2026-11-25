# Feature Scope (MoSCoW)

**Status:** PROPOSED
**Last updated:** 2026-11-25

Scope is sliced into **v1 (launch)** and **post-launch**. Anything not listed is out of scope
unless added via a logged change request (`docs/06-project/communication-plan.md`).
Requirement IDs link to `docs/01-discovery/requirements.md`.

**Launch profile (`D-084`–`D-088`, `D-103`):** ONUSRI (full name ONUSRI Axomiya Gohona);
**Assamese jewellery only** — no Mekhela Sador or outfits; bridal customers in Assam/Northeast;
**pan-India shipping** (`D-110`); no COD — Razorpay only (`D-109`); 30–60 SKUs; launch promotion 10%
off selected bridal pieces through 27 Nov 2026.

---

## v1 — Must have (launch blockers)

| Area | Features |
|---|---|
| Catalogue | Category/collection listing (FR-CAT-01) using the confirmed Assamese taxonomy (`D-085`), PDP with gallery/zoom (FR-CAT-05), variants (FR-CAT-06), per-variant stock (FR-CAT-07), size guides (FR-CAT-08) |
| Cart & checkout | Cart persistence (FR-CHK-01), GST + shipping breakdown (FR-CHK-02), address + pincode (**pan-India**, FR-CHK-05), Razorpay (FR-CHK-06), confirmation + email (FR-CHK-08), GST invoice (FR-CHK-09), **first-checkout name capture** (FR-ACC-09). COD is dropped (`D-109`). |
| Accounts | Order history (FR-ACC-02), tracking (FR-ACC-03), wishlist (FR-ACC-04), **dedicated OTP registration** (FR-ACC-10), **profile completion + editing and optional password** (FR-ACC-07/08) |
| Admin | Products/variants (FR-ADM-01), inventory (FR-ADM-02), orders (FR-ADM-03), categories/collections/size guides (FR-ADM-05), design requests (FR-ADM-07), **settings/config hub** (FR-ADM-10), **audit log** (FR-ADM-11), roles (FR-ADM-08) |
| Support | In-house ticket inbox linked to customer/order — categories, statuses, priority, assignment, internal notes, replies, image attachments, SLA timers, canned responses (FR-SUP-01–07); guest secure links (FR-SUP-05); help centre + search (FR-SUP-08); channel routing/auto-ack (FR-SUP-09); grievance officer + policy (FR-SUP-10). Client team staffs support (`D-131`; `05-operations/support.md`). |
| Content | Blog (FR-CNT-01), custom-design form + upload (FR-CNT-03), admin notification (FR-CNT-04), **launch promotion banner** (`D-087`) |
| Auth | Phone/email login (FR-ACC-01) |
| Required pages | Home, Contact (confirmed contact details), About, Help centre, Support policy/grievance contact, Privacy, T&C, Shipping & Returns |

## v1 — Should have (include if schedule allows)

- Filters & sort (FR-CAT-02/03), product search (FR-CAT-04)
- Reviews (FR-CAT-09)
- Coupons (FR-CHK-03), guest checkout (FR-CHK-04)
- Saved addresses (FR-ACC-05), invoice download (FR-ACC-06)
- Lookbook (FR-CNT-02)
- Support metrics + CSAT survey (FR-SUP-11)

## v1 — Could have (stretch / v1.1)

- Related products (FR-CAT-10), abandoned cart email (FR-CHK-10), sales dashboard (FR-ADM-09)
- WhatsApp order updates
- Product video on PDP

## Post-launch backlog (v1.1 → v2+)

**v1.1 (first release after launch)**
- Browser push notifications (FCM) - consent-first prompt, guest + account tokens, per-category
  preferences, back-in-stock, new arrivals, price-drop/offers, order status (supplement), wishlist
  reminders; frequency caps, quiet hours, deep links (`FR-NTF-*`, `D-143b`). Not launch-blocking.

**v2+**
- Multi-language (Hindi)
- International shipping + multi-currency
- Loyalty/rewards, referral program
- Advanced recommendations / personalised home
- Customer-visible design-request status portal
- Bulk/wholesale enquiry portal
- Returns self-service portal
- Live chat, WhatsApp Business API automation, AI support assistant (FR-SUP-12–14)

## Explicitly out of scope

- Marketplace/multi-vendor, native apps, ERP/accounting integration, subscription commerce.

---

## Scope-change rule

Adding/removing any **Must** item after sign-off requires a written change request with impact
on timeline/cost, logged in the decision log before work proceeds.
