# Meeting Notes — 2026-11-21 — Phase 1 Kickoff

- **Date:** 2026-11-21
- **Type:** Phase kickoff / build authorization
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-058`; `docs/02-product/roadmap.md`; `docs/04-engineering/folder-structure.md`

---

## Purpose

Confirm readiness to start building and agree how to handle outstanding content.

## Discussion

- **Product photography will arrive later** — confirmed this is **not** a Phase 1 blocker.
- Phase 1 (Foundation) needs no photographs or live SKUs; seed data and placeholders suffice.
- Local toolchain: Node v24.20.0, npm 11.19.0, Git 2.55. No Docker/local Postgres (so Neon is needed
  for migrations/seed/preview).
- Client will **create Neon** (client-owned per `D-015`).
- Client approved **local commits** (no push without asking).

## Decisions

| ID | Decision |
|---|---|
| `D-058` | Start Phase 1 Foundation now; defer photography/SKU/size charts/GST/domain; client creates Neon; local commits allowed |

## Deferred items and when they're needed

| Item | Needed by |
|---|---|
| Product photography (C-09) | M2 — placeholders now |
| SKU data (C-08) | M2 |
| Size charts (C-10) | M2 |
| GST/HSN table (C-13) | M3 |
| Razorpay KYC | M3 — start now |
| Domain (C-02) | M6 |
| Legal copy | M6 — we draft |

## Action items

| # | Action | Owner |
|---|---|---|
| 1 | Create Neon project; place `DATABASE_URL` in `.env.local` (not chat) | Client |
| 2 | Create GitHub repo/remote for CI (later) | Client/Developer |
| 3 | Scaffold Next.js + design tokens + Prisma schema + settings registry + CI | Developer — now |
| 4 | Start Razorpay KYC | Client |
| 5 | Begin gathering SKU data/photos/size charts | Client |
