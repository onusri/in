# Meeting Notes — 2026-11-20 — Kickoff & Discovery

- **Date:** 2026-11-20
- **Type:** Kickoff / discovery (agent–client)
- **Attendees:** Developer, Client (Onusri)
- **Facilitator:** Developer
- **Related:** `D-001`…`D-006`, `D-012`; `01-discovery/*`; `07-decisions/ADR-0001-*`

---

## Purpose

Understand the project, decide the technical approach, and establish a documentation-first process
before any code is written.

## Discussion summary

1. **Project:** new e-commerce website for **Onusri**, a jewellery and traditional outfit brand,
   built from scratch.
2. **Platform decision:** agreed on **Next.js + TypeScript + Tailwind + PostgreSQL** (D-001).
3. **Payments:** **Razorpay (UPI/cards/netbanking) + Cash on Delivery**, India domestic (D-002).
4. **v1 scope:** client selected **all** offered areas — catalogue/cart/checkout, admin panel,
   accounts+wishlist+tracking, blog/lookbook/custom design, size guides/variants (D-003).
5. **Commercial:** paid client project, **flexible timeline** (D-004).
6. **Design:** client will **supply brand assets**; design direction to follow their brand kit (D-005).
7. **Process:** client requested a **senior-level documentation set** prepared before coding, plus a
   client-shareable folder, with every decision and discussion documented on time (D-006).
8. **Current action:** **hold off on code**; deliver plan + estimate + documentation first (D-012).

## Decisions made

| ID | Decision |
|---|---|
| D-001 | Stack: Next.js + TypeScript + Tailwind + Postgres |
| D-002 | Payments: Razorpay + COD (India) |
| D-003 | v1 scope includes all five areas |
| D-004 | Paid client project; flexible timeline; docs-first |
| D-005 | Client supplies brand assets |
| D-006 | Adopt documentation system (this repo's `docs/` + `client/`) |
| D-012 | Hold code until deal confirmed |

## Action items

| # | Action | Owner | Due | Status |
|---|---|---|---|---|
| A-01 | Produce complete pre-development documentation set | Developer | 2026-11-20 | Done |
| A-02 | Review docs; confirm/adjust taxonomy, payments, scope | Client | Week 0 | Open |
| A-03 | Answer blocking questions Q-001/003/004/006 (see `open-questions.md`) | Client | Before M1 | Open |
| A-04 | Start Razorpay KYC early | Client | Before M3 | Open |
| A-05 | Deliver client bundle (`client/`) + proposal/estimate | Developer | Week 0 | Done |
| A-06 | Accept/adjust proposal; sign off to begin Phase 1 | Client | Week 0–1 | Open |

## Open questions raised

See `01-discovery/open-questions.md` (Q-001 … Q-015). Blocking: **Q-001, Q-003, Q-004, Q-006**.

## Next meeting

Weekly check-in — date TBD. Agenda: review this documentation, answer blocking questions,
confirm proposal, agree start date for Phase 1.
