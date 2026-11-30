# Requirements

**Status:** PROPOSED
**Last updated:** 2026-11-25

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
| FR-CHK-07 | Cash on Delivery | Must | DROPPED (`D-109`) |
| FR-CHK-08 | Order confirmation page + email | Must | CONFIRMED |
| FR-CHK-09 | GST-compliant invoice generation | Must | CONFIRMED |
| FR-CHK-10 | Abandoned-cart recovery email | Could | PROPOSED |

### Accounts (`FR-ACC`)

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-ACC-01 | Sign up / login via phone/email OTP or optional password (OTP auto-creates the account on first verify) | Must | CONFIRMED (`D-145`) |
| FR-ACC-02 | View order history and status | Must | CONFIRMED |
| FR-ACC-03 | Order tracking (status timeline + shipment link) | Must | CONFIRMED |
| FR-ACC-04 | Wishlist / save for later | Must | CONFIRMED |
| FR-ACC-05 | Manage saved addresses | Should | CONFIRMED |
| FR-ACC-06 | Download invoices | Should | PROPOSED |
| FR-ACC-07 | Profile completion prompt after account creation (name; skippable) and editable profile name | Must | CONFIRMED (`D-145`) |
| FR-ACC-08 | Add/change password in the account; forgot-password via one-time code; account lockout after repeated failures | Must | CONFIRMED (`D-145`) |
| FR-ACC-09 | First checkout collects and saves a missing name for signed-in customers | Must | CONFIRMED (`D-145`) |
| FR-ACC-10 | Dedicated OTP-only registration page, separate from sign-in; password creation prompted after first sign-in | Must | CONFIRMED (`D-146`) |
| FR-ACC-11 | Two-step OTP on login, register and reset: send code, then verify; resend cooldown and change identifier | Must | CONFIRMED (`D-147`) |
| FR-ACC-12 | Registering with an existing email/phone signs into the existing account with a visible notice; no duplicate customer is created | Must | CONFIRMED (`D-148`) |
| FR-ACC-13 | Auth pages show inline errors for invalid phone/email format and failed credentials/codes without navigating or reloading | Must | CONFIRMED (`D-150`) |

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
| FR-ADM-10 | Manage store configuration (tax, shipping, payments, content, SEO, feature flags) with code defaults | Must | CONFIRMED |
| FR-ADM-11 | Audit log for settings/content changes (who/what/when, before→after) | Must | CONFIRMED |

### Content & custom design (`FR-CNT`)

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-CNT-01 | Blog with categories and SEO metadata | Should | CONFIRMED |
| FR-CNT-02 | Lookbook / editorial gallery | Could | CONFIRMED |
| FR-CNT-03 | Custom-design inquiry form with reference image upload | Must | CONFIRMED |
| FR-CNT-04 | Notify admin of new design requests (email/dashboard) | Must | CONFIRMED |

### Customer support (`FR-SUP`)

Confirmed model (`D-131`): in-house support inbox + help centre at launch, staffed by the client team;
see `05-operations/support.md`.

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-SUP-01 | Create a support ticket on the website (signed-in or guest) with category, message and optional order reference | Must | CONFIRMED (`D-131`) |
| FR-SUP-02 | Support entry points from contact page, help centre, order detail/tracking and footer | Must | CONFIRMED (`D-131`) |
| FR-SUP-03 | Threaded customer/staff replies, internal notes and image attachments (private, validated) | Must | CONFIRMED (`D-131`) |
| FR-SUP-04 | Admin support inbox with search, filters, statuses, priority, assignment and SLA due/overdue timers | Must | CONFIRMED (`D-131`) |
| FR-SUP-05 | Guest access via secure emailed link; email notifications for new tickets, replies and status changes | Must | CONFIRMED (`D-131`) |
| FR-SUP-06 | Auto-acknowledgement, published response targets and out-of-hours messaging | Must | CONFIRMED (`D-131`) |
| FR-SUP-07 | Canned responses/macros for common replies | Must | CONFIRMED (`D-131`) |
| FR-SUP-08 | Help centre with admin-managed articles/categories, public search and SEO metadata | Must | CONFIRMED (`D-131`) |
| FR-SUP-09 | Channel routing: ticket primary, WhatsApp/phone during store hours; staff can log offline conversations | Must | CONFIRMED (`D-131`) |
| FR-SUP-10 | Grievance officer contact and support/response policy page | Must | CONFIRMED (`D-131`) |
| FR-SUP-11 | Support metrics and post-resolution CSAT survey | Should | PROPOSED |
| FR-SUP-12 | Live chat widget | Could | DEFERRED |
| FR-SUP-13 | WhatsApp Business API automation (templates, inbox sync) | Could | DEFERRED |
| FR-SUP-14 | AI support assistant grounded in catalogue/policies | Could | DEFERRED |

### Browser notifications (`FR-NTF`, v1.1)

Confirmed model (`D-143b`): Firebase Cloud Messaging web push, consent-first, after launch; see
`05-operations/notifications.md`.

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-NTF-01 | Browser push via Firebase Cloud Messaging with a service worker; device tokens for guests and accounts | Must (v1.1) | CONFIRMED (`D-143b`) |
| FR-NTF-02 | Consent-first prompt on visit: dismissible soft prompt; browser permission requested only on explicit click; consent version/time stored | Must (v1.1) | CONFIRMED (`D-143b`) |
| FR-NTF-03 | Per-category notification preferences and easy unsubscribe (device for guests, account for signed-in) | Must (v1.1) | CONFIRMED (`D-143b`) |
| FR-NTF-04 | Back-in-stock subscriptions from the PDP for guests and accounts; one notification when restocked | Must (v1.1) | CONFIRMED (`D-143b`) |
| FR-NTF-05 | New-arrival/collection-drop notifications to opted-in subscribers; admin-sent campaign | Must (v1.1) | CONFIRMED (`D-143b`) |
| FR-NTF-06 | Price-drop/offer notifications only for explicitly followed/wishlisted products | Must (v1.1) | CONFIRMED (`D-143b`) |
| FR-NTF-07 | Order-status push as a supplement to authoritative email/account updates | Must (v1.1) | CONFIRMED (`D-143b`) |
| FR-NTF-08 | Wishlist reminders for signed-in customers with frequency caps | Must (v1.1) | CONFIRMED (`D-143b`) |
| FR-NTF-09 | Deep links to product/collection/order with graceful fallback when unavailable | Must (v1.1) | CONFIRMED (`D-143b`) |
| FR-NTF-10 | Frequency caps, quiet hours (default 21:00-09:00 IST), dedupe; marketing categories default off | Must (v1.1) | CONFIRMED (`D-143b`) |
| FR-NTF-11 | Notification metrics (sends, failures, clicks, opt-outs) with admin visibility | Should | PROPOSED |
| FR-NTF-12 | iOS Home-Screen guidance where push requires installation (iOS 16.4+) | Should | PROPOSED |

---

## Non-functional requirements

| ID | Requirement | Target | Status |
|---|---|---|---|
| NFR-PERF-01 | Mobile Lighthouse performance | ≥ 90 | PROPOSED |
| NFR-PERF-02 | Core Web Vitals | LCP < 2.5s, CLS < 0.1, INP < 200ms (p75 mobile) | PROPOSED |
| NFR-PERF-03 | Public catalogue/home/PDP served from ISR cache (≤60s staleness, revalidated on admin save); bag/account data never publicly cached; functions pinned near users/DB; TTFB < 800ms p75 | — | CONFIRMED (`D-164`) |
| NFR-A11Y-01 | Accessibility | WCAG 2.1 AA | PROPOSED |
| NFR-SEO-01 | Server-rendered, indexable product/collection pages, structured data | — | CONFIRMED |
| NFR-SEC-01 | OWASP Top 10 mitigated; secrets never in repo | — | PROPOSED |
| NFR-SEC-02 | Payment PCI scope minimised via Razorpay hosted checkout | SAQ-A | PROPOSED |
| NFR-SEC-03 | Passwords stored as scrypt hashes; constant-time verification; account lockout after 5 failures for 15 minutes; generic auth errors | — | CONFIRMED (`D-145`) |
| NFR-SEC-04 | OTP challenges HMAC-hashed, 5-minute expiry, single-use, max 5 attempts, 30-second resend, max 5 sends/15 minutes per identifier + **10/15 minutes per IP** (`D-168`); production delivery fails closed until configured | — | CONFIRMED (`D-147`/`D-168`) |
| NFR-REL-01 | Checkout success path uptime | 99.9% (hosting SLA) | PROPOSED |
| NFR-REL-02 | DB outage: storefront shell degrades with a visible notice after a 30s circuit opens; `/api/health` returns 503; no fake catalogue data | — | CONFIRMED (`D-158`) |
| NFR-REL-03 | External uptime: Sentry single monitor on `/api/health` every 1 min, multi-region, email alert after 3 failures; errors/DB events email-alerted | — | CONFIRMED (`D-160`) |
| NFR-SCALE-01 | Handle festive sale spikes (10× normal) without outage | — | PROPOSED |
| NFR-DATA-01 | Daily DB backups with tested restore | 30-day retention | CONFIRMED (`D-169`: daily Actions dump, 30-day artifacts, restore drill passed; `NEON_DIRECT_URL` secret `C-27` pending) |
| NFR-MAINT-01 | TypeScript strict; lint + typecheck pass in CI | — | CONFIRMED (`D-165` CI: lint/typecheck/unit/build/e2e on Postgres 18) |
| NFR-SUP-01 | Support ticket security — server-side role checks, audited staff actions, rate-limited/spam-protected intake, private signed attachment URLs, no card/OTP/bank secrets in tickets | — | CONFIRMED (`D-131`) |
| NFR-NTF-01 | Push security & privacy - FCM service credentials server-only, token registration rate-limited and authenticated where applicable, consent recorded and revocable, no PII/payment data in payloads, tokens invalidated on unsubscribe/deletion | - | CONFIRMED (`D-143b`) |

---

## Assumptions

- Single currency (INR) for v1 — **confirmed** (`D-020`, Q-002); international deferred to v2.
- English-only storefront for v1 — **confirmed** (`D-021`, Q-005); i18n deferred.
- Product range is **Assamese jewellery only** — **confirmed** (`D-085`, refined by `D-103`).
- Launch shipping is **pan-India** — **confirmed** (`D-110`); COD is dropped (`D-109`).
- Client supplies all product photography and copy; placeholders stay until photos arrive (`D-088`).
- No public business email; enquiries use the contact form, phone, or Facebook (`D-088`).
- Razorpay account and KYC completed by client.
- One warehouse / single origin for shipping.
