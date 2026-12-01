# Roadmap

**Status:** PROPOSED
**Last updated:** 2026-11-25

Phases are sequential; each has **exit criteria** that must be met before the next. Durations
assume the flexible, focused schedule from the kickoff (see `docs/06-project/timeline.md`).

> **Scope addition (2026-11-24):** in-house support inbox + help centre are v1 Must (`D-131`).
> Remaining schedule/commercial impact is assessed via `CR-001`.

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
**Includes:** accounts, order history/tracking, wishlist, **profile completion + editing, optional password auth**, admin products/inventory/orders/categories, design-request inbox, **customer support inbox** (tickets, SLA timers, canned replies, attachments). **Support phases 2–3 done (`D-154`/`D-155`/`D-175`): `/support` intake + guest/customer ticket UI + admin inbox; owner-only staff accounts (`D-176`); SLA timers, canned replies, attachments and email notifications remain.**
**Exit criteria:** owner completes "add product → receive order → fulfil → mark shipped" unassisted; tracking visible to customer; owner resolves a support ticket with order context unassisted; customer updates their name and password unassisted.

## Phase 5 — Content & bespoke

**Goal:** Brand and bespoke funnel live.
**Includes:** blog, lookbook, custom-design form + upload + notifications, **help-centre articles + support/grievance policy page**.
**Exit criteria:** admin publishes post; design request submitted and visible in inbox + email; help-centre article published and support policy live.

## Phase 6 — Polish & launch

**Goal:** Production-ready.
**Includes:** SEO audit, analytics/events, performance pass, accessibility pass, security review, legal pages, support staff training, go-live checklist, client handover + training.
**Exit criteria:** go-live checklist complete; real Razorpay + live domain; owner trained; support inbox + help centre live and staff trained; monitoring/alerts active.

## Phase 7 - v1.1 Browser notifications (AFTER LAUNCH - not a launch gate)

**Goal:** Consent-based re-engagement through browser push notifications.
**Includes:** Firebase Cloud Messaging + service worker, consent prompt, guest/account tokens,
preference centre, back-in-stock, new arrivals, price-drop/offers, order status, wishlist reminders,
frequency caps/quiet hours, deep links, metrics, privacy-policy update.
**Exit criteria:** consent flow tested (allow/deny/dismiss/withdraw); guest and signed-in customers
receive back-in-stock notifications; preferences/caps respected; iOS Home-Screen limitation
documented; email/account remain authoritative for orders.

---

## Post-launch

- 2-4 week hypercare (bug fixes, small tweaks)
- Optional retainer for maintenance and v2+ backlog
