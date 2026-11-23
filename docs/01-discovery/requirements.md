# Requirements

**Status:** PROPOSED
**Last updated:** 2026-11-23

Requirement IDs are permanent. Status: `PROPOSED` · `CONFIRMED` · `DEFERRED` · `DROPPED`.
Each CONFIRMED requirement should reference the decision that confirmed it (e.g. `D-004`).

---

## Functional requirements

### Catalogue & product discovery (`FR-CAT`)

Confirmed range: **Assamese jewellery only** (**Axomiya gohona**) — no Mekhela Sador, bridal outfits,
sarees, lehengas, kurta sets, or dupattas (`D-085`, refined by `D-103`).

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-CAT-01 | Browse products by category and collection | Must | CONFIRMED |
| FR-CAT-02 | Filter products by price, metal, occasion, size/type | Should | PROPOSED |
| FR-CAT-03 | Sort by newest, price, popularity | Should | PROPOSED |
| FR-CAT-04 | Product search (keyword; typo-tolerant optional) | Should | CONFIRMED |
| FR-CAT-05 | Product detail page with image gallery + zoom | Must | CONFIRMED |
| FR-CAT-06 | Select product variants (size / length / metal / stone) | Must | CONFIRMED |
| FR-CAT-07 | Per-variant inventory and sold-out state | Must | CONFIRMED |
| FR-CAT-08 | Size guide on relevant products | Must | CONFIRMED |
| FR-CAT-09 | Product reviews and ratings | Should | PROPOSED |
| FR-CAT-10 | Related / "complete the look" recommendations | Could | PROPOSED |

### Cart & checkout (`FR-CHK`)

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-CHK-01 | Add/update/remove cart items; persist across sessions | Must | CONFIRMED |
| FR-CHK-02 | Cart shows price breakdown incl. GST and shipping | Must | CONFIRMED |
| FR-CHK-03 | Apply coupon/discount code | Should | PROPOSED |
| FR-CHK-04 | Guest checkout allowed | Must | PROPOSED |
| FR-CHK-05 | Address entry with pincode validation | Must | CONFIRMED |
| FR-CHK-06 | Razorpay payment (UPI/cards/netbanking) | Must | CONFIRMED |
| FR-CHK-07 | Cash on Delivery with serviceability check, ₹10,000 cap, and OTP confirmation | Must | CONFIRMED |
| FR-CHK-08 | Order confirmation page + email | Must | CONFIRMED |
| FR-CHK-09 | GST-compliant invoice generation | Must | CONFIRMED |
| FR-CHK-10 | Abandoned-cart recovery email | Could | PROPOSED |

### Accounts (`FR-ACC`)

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-ACC-01 | Sign up / login via phone OTP and/or email (auto-creates the account on first verify) | Must | PROPOSED |
| FR-ACC-02 | View order history and status | Must | CONFIRMED |
| FR-ACC-03 | Order tracking (status timeline + shipment link) | Must | CONFIRMED |
| FR-ACC-04 | Wishlist / save for later | Must | CONFIRMED |
| FR-ACC-05 | Manage saved addresses | Should | CONFIRMED |
| FR-ACC-06 | Download invoices | Should | PROPOSED |

### Admin (`FR-ADM`)

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-ADM-01 | Create/edit/archive products and variants | Must | CONFIRMED |
| FR-ADM-02 | Manage inventory per variant | Must | CONFIRMED |
| FR-ADM-03 | View and update order status; print invoices/packing slips | Must | CONFIRMED |
| FR-ADM-04 | Manage coupons/discounts | Should | PROPOSED |
| FR-ADM-05 | Manage categories, collections, size guides | Must | CONFIRMED |
| FR-ADM-06 | Manage blog posts and lookbook | Should | CONFIRMED |
| FR-ADM-07 | View custom-design requests | Must | CONFIRMED |
| FR-ADM-08 | Role-based access (owner vs staff), enforced server-side | Must | CONFIRMED |
| FR-ADM-09 | Sales dashboard / basic reports | Could | PROPOSED |
| FR-ADM-10 | Manage store configuration (tax, shipping, COD, payments, content, SEO, feature flags) with code defaults | Must | CONFIRMED |
| FR-ADM-11 | Audit log for settings/content changes (who/what/when, before→after) | Must | CONFIRMED |

### Content & custom design (`FR-CNT`)

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-CNT-01 | Blog with categories and SEO metadata | Should | CONFIRMED |
| FR-CNT-02 | Lookbook / editorial gallery | Could | CONFIRMED |
| FR-CNT-03 | Custom-design inquiry form with reference image upload | Must | CONFIRMED |
| FR-CNT-04 | Notify admin of new design requests (email/dashboard) | Must | CONFIRMED |

---

## Non-functional requirements

| ID | Requirement | Target | Status |
|---|---|---|---|
| NFR-PERF-01 | Mobile Lighthouse performance | ≥ 90 | PROPOSED |
| NFR-PERF-02 | Core Web Vitals | LCP < 2.5s, CLS < 0.1, INP < 200ms (p75 mobile) | PROPOSED |
| NFR-A11Y-01 | Accessibility | WCAG 2.1 AA | PROPOSED |
| NFR-SEO-01 | Server-rendered, indexable product/collection pages, structured data | — | CONFIRMED |
| NFR-SEC-01 | OWASP Top 10 mitigated; secrets never in repo | — | PROPOSED |
| NFR-SEC-02 | Payment PCI scope minimised via Razorpay hosted checkout | SAQ-A | PROPOSED |
| NFR-REL-01 | Checkout success path uptime | 99.9% (hosting SLA) | PROPOSED |
| NFR-SCALE-01 | Handle festive sale spikes (10× normal) without outage | — | PROPOSED |
| NFR-DATA-01 | Daily DB backups with tested restore | 30-day retention | PROPOSED |
| NFR-MAINT-01 | TypeScript strict; lint + typecheck pass in CI | — | PROPOSED |

---

## Assumptions

- Single currency (INR) for v1 — **confirmed** (`D-020`, Q-002); international deferred to v2.
- English-only storefront for v1 — **confirmed** (`D-021`, Q-005); i18n deferred.
- Product range is **Assamese jewellery only** — **confirmed** (`D-085`, refined by `D-103`).
- Launch shipping is **Assam + Northeast only** — **confirmed** (`D-086`).
- Client supplies all product photography and copy; placeholders stay until photos arrive (`D-088`).
- No public business email; enquiries use the contact form, phone, or Facebook (`D-088`).
- Razorpay account and KYC completed by client.
- One warehouse / single origin for shipping.
