# Timeline & Milestones

**Status:** PROPOSED — flexible schedule per kickoff; recalibrate after blockers clear
**Last updated:** 2026-11-20

Assumes ~10–12 weeks part-time-equivalent (or ~6–8 weeks focused). Durations are indicative and
depend on client response times for blocking questions and content.

---

## Milestones

| # | Milestone | Scope | Indicative window | Exit criteria (payment gate) |
|---|---|---|---|---|
| M0 | Discovery & docs | This documentation, proposal, SOW | Week 0 | Docs signed off; proposal accepted |
| M1 | Foundation | Repo, CI, schema, auth, design system, deploy preview | Weeks 1–2 | Preview URL + green CI + auth login |
| M2 | Catalogue | PLP, filters, PDP, variants, size guides, SEO | Weeks 3–4 | Seeded catalogue browsable; Lighthouse ≥90 |
| M3 | Commerce core | Cart, coupons, address, Razorpay + COD, invoice, emails | Weeks 5–6 | Sandbox + COD order end-to-end; e2e green |
| M4 | Accounts & admin | Accounts, tracking, wishlist, admin CRUD, design inbox | Weeks 7–9 | Owner fulfils an order unassisted |
| M5 | Content & bespoke | Blog, lookbook, custom-design funnel | Week 10 | Post published; request inbox live |
| M6 | Launch | SEO/a11y/perf passes, legal, go-live, training | Weeks 11–12 | Go-live checklist complete; real payment test |

**Status (2026-11-21):** M0 approved (`D-029`); **M1 Foundation started** (`D-058`). Photography (C-09),
SKU data (C-08), and size charts (C-10) are needed for M2; the GST table (C-13) for M3.

## Critical path

`M1 → M2 → M3 → M4 → M6`. `M5` (content) can overlap with `M4`.

## Dependencies that can stall the timeline

- **Blocking questions** `Q-001`, `Q-003`, `Q-004`, `Q-006` — each day unanswered pushes design/checkout.
- **Brand assets & photography** (`Q-006`) — needed for final design + launch.
- **Razorpay KYC** (`Q-007`) — must start early; can take several days.
- **Client review turnaround** — assume ≤3 business days per review round; longer delays shift dates.
- **Legal copy** (`Q-015`).

## Working assumptions

- One developer.
- Weekly demo/check-in.
- Scope frozen for v1 (Must items); Should/Could items may slip to v1.1 without penalty.

## Reporting

Weekly status: what shipped, what's next, blockers, decisions needed. See `communication-plan.md`.

## Schedule risks

See `risks.md`. The two biggest schedule threats are unanswered blocking questions and delayed
photography; both are client-dependent and should be chased from week 0.
