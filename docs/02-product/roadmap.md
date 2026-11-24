# Roadmap

**Status:** PROPOSED
**Last updated:** 2026-11-20

Phases are sequential; each has **exit criteria** that must be met before the next. Durations
assume the flexible, focused schedule from the kickoff (see `docs/06-project/timeline.md`).

---

## Phase 0 — Discovery & documentation ✅ COMPLETE

**Goal:** Align on scope, design direction, and technical approach before code.
**Deliverables:** this documentation set; signed-off decision log; client checklists issued.
**Exit criteria:** blocking questions (`Q-001/003/004/006`) answered or explicitly deferred with an assumption; proposal accepted. ✅ (proposal approved `D-029`; code held pending brand kit)

## Phase 1 — Foundation (IN PROGRESS)

**Goal:** A working skeleton others can build on.
**Includes:** repo + tooling, CI, Prisma schema, DB, auth scaffold, design system + layout, seeded sample data, environment setup, deploy pipeline to preview.
**Exit criteria:** preview URL renders home + placeholder catalogue; auth login works; CI green; schema reviewed.

## Phase 2 — Catalogue (IN PROGRESS — core built)

**Goal:** Shoppers can find and understand products.
**Includes:** category/collection listing, filters/sort, PDP, variants, size guides, images/zoom, SEO metadata + structured data.
**Exit criteria:** seeded catalogue browsable; PDP variant/stock logic correct; Lighthouse ≥ 90 on PLP/PDP; e2e browse test.

## Phase 3 — Commerce core (IN PROGRESS — cart built; checkout paused for Razorpay; COD removed)

**Goal:** Take real orders.
**Includes:** cart, coupon, address/pincode, shipping calc, Razorpay, webhooks, order creation, GST invoice, confirmation emails. COD is out of scope (`D-109`).
**Exit criteria:** sandbox Razorpay order end-to-end; invoice correct; webhook idempotent; e2e checkout test green.

## Phase 4 — Accounts & admin (IN PROGRESS — admin orders + products/inventory + customer account built)

**Goal:** Customers self-serve; owner operates.
**Includes:** accounts, order history/tracking, wishlist, admin products/inventory/orders/categories, design-request inbox.
**Exit criteria:** owner completes "add product → receive order → fulfil → mark shipped" unassisted; tracking visible to customer.

## Phase 5 — Content & bespoke

**Goal:** Brand and bespoke funnel live.
**Includes:** blog, lookbook, custom-design form + upload + notifications.
**Exit criteria:** admin publishes post; design request submitted and visible in inbox + email.

## Phase 6 — Polish & launch

**Goal:** Production-ready.
**Includes:** SEO audit, analytics/events, performance pass, accessibility pass, security review, legal pages, go-live checklist, client handover + training.
**Exit criteria:** go-live checklist complete; real Razorpay + live domain; owner trained; monitoring/alerts active.

---

## Post-launch

- 2–4 week hypercare (bug fixes, small tweaks)
- Optional retainer for maintenance and v1.1 backlog
