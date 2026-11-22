# Onusri — Jewellery & Traditional Outfits E-Commerce

Custom e-commerce platform for **Onusri**, a brand selling jewellery and traditional outfit design.

> **Status: PHASE 1 — Foundation in progress.**
> Discovery is complete, the proposal is approved (`D-029`), and Phase 1 has started (`D-058`).
> Brand colours, logo, and font are received; product photography, SKU data, and the GST table are
> deferred to later phases. Photography is **not** a Phase 1 blocker.

---

## What is this project?

A direct-to-consumer storefront for Onusri (India) covering:

- Catalogue and product pages with **variants** (size / length / metal / stone) and size guides
- Cart and checkout with **Razorpay (UPI/cards/netbanking) + Cash on Delivery**
- Customer accounts, wishlist, and order tracking
- An **admin back-office** for products, orders, inventory, and coupons
- Content: blog / lookbook and a **bespoke custom-design request** funnel
- SEO-first, mobile-first, performance-budgeted

## Documentation map

| Folder | Purpose |
|---|---|
| `docs/01-discovery/` | What the client wants; raw requirements and unknowns |
| `docs/02-product/` | Vision, personas, journeys, scope, roadmap |
| `docs/03-design/` | Brand rules, **theme/design-system instructions**, UI inventory, copy style |
| `docs/04-engineering/` | Stack, architecture, data model, structure, standards, security, testing, deploy |
| `docs/05-operations/` | Integrations, SEO, analytics, performance |
| `docs/06-project/` | Timeline, estimate, risks, client dependencies, communication plan |
| `docs/07-decisions/` | **Append-only decision log** + Architecture Decision Records (ADRs) |
| `docs/08-meetings/` | Dated meeting notes (source-of-truth for discussions) |
| `client/` | Polished, client-shareable documents only |

Start at **[`docs/README.md`](docs/README.md)** for how this documentation works.

## Golden rules

1. **Decisions are documented in the same session they are made** — see `docs/07-decisions/decision-log.md`.
2. **Every meeting gets a dated note** in `docs/08-meetings/` the same day.
3. **One source of truth per topic.** Link, don't duplicate.
4. **`client/` contains only client-safe material.** Internal notes, estimates rationale, and risk registers stay in `docs/`.
5. **No code without a signed-off decision log** for the items marked *blocking*.

## Client-facing entry point

Send the client **[`client/README.md`](client/README.md)** — it explains the proposal, scope, and what they need to provide.
