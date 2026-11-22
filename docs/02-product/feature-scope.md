# Feature Scope (MoSCoW)

**Status:** PROPOSED
**Last updated:** 2026-11-20

Scope is sliced into **v1 (launch)** and **post-launch**. Anything not listed is out of scope
unless added via a logged change request (`docs/06-project/communication-plan.md`).
Requirement IDs link to `docs/01-discovery/requirements.md`.

---

## v1 — Must have (launch blockers)

| Area | Features |
|---|---|
| Catalogue | Category/collection listing (FR-CAT-01), PDP with gallery/zoom (FR-CAT-05), variants (FR-CAT-06), per-variant stock (FR-CAT-07), size guides (FR-CAT-08) |
| Cart & checkout | Cart persistence (FR-CHK-01), GST + shipping breakdown (FR-CHK-02), address + pincode (FR-CHK-05), Razorpay (FR-CHK-06), COD (FR-CHK-07), confirmation + email (FR-CHK-08), GST invoice (FR-CHK-09) |
| Accounts | Order history (FR-ACC-02), tracking (FR-ACC-03), wishlist (FR-ACC-04) |
| Admin | Products/variants (FR-ADM-01), inventory (FR-ADM-02), orders (FR-ADM-03), categories/collections/size guides (FR-ADM-05), design requests (FR-ADM-07), **settings/config hub** (FR-ADM-10), **audit log** (FR-ADM-11), roles (FR-ADM-08) |
| Content | Blog (FR-CNT-01), custom-design form + upload (FR-CNT-03), admin notification (FR-CNT-04) |
| Auth | Phone/email login (FR-ACC-01) |
| Required pages | Home, Contact, About, Privacy, T&C, Shipping & Returns |

## v1 — Should have (include if schedule allows)

- Filters & sort (FR-CAT-02/03), product search (FR-CAT-04)
- Reviews (FR-CAT-09)
- Coupons (FR-CHK-03), guest checkout (FR-CHK-04)
- Saved addresses (FR-ACC-05), invoice download (FR-ACC-06)
- Lookbook (FR-CNT-02)

## v1 — Could have (stretch / v1.1)

- Related products (FR-CAT-10), abandoned cart email (FR-CHK-10), sales dashboard (FR-ADM-09)
- WhatsApp order updates
- Product video on PDP

## Post-launch backlog (v2+)

- Multi-language (Hindi)
- International shipping + multi-currency
- Loyalty/rewards, referral program
- Advanced recommendations / personalised home
- Customer-visible design-request status portal
- Bulk/wholesale enquiry portal
- Returns self-service portal

## Explicitly out of scope

- Marketplace/multi-vendor, native apps, ERP/accounting integration, subscription commerce.

---

## Scope-change rule

Adding/removing any **Must** item after sign-off requires a written change request with impact
on timeline/cost, logged in the decision log before work proceeds.
