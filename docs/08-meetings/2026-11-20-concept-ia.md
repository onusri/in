# Meeting Notes — 2026-11-20 — Website Concept, IA & Design Considerations

- **Date:** 2026-11-20
- **Type:** Pre-code product/design discussion
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-038`, `D-039`; `docs/02-product/website-concept-and-modules.md`

---

## Purpose

Confirm that the website concept, modules/features, and design considerations are documented, and
resolve the parts not yet discussed (information architecture and homepage composition).

## Discussion

- Reviewed existing coverage: vision, personas, requirements, feature scope, module boundaries,
  journeys, design principles, theme/design system, UI inventory, content style.
- Identified a gap: **no single concept + module map**, and **IA/navigation + homepage order** were
  not yet explicitly agreed.
- Created `02-product/website-concept-and-modules.md` as the master overview (links to source-of-truth
  docs, no duplication).
- Proposed header/footer navigation and a sitemap; proposed a homepage section order.
- Client approved both as proposed.

## Decisions

| ID | Decision |
|---|---|
| `D-038` | Navigation/IA approved: Shop (Jewellery, Outfits, Collections), Custom Design, Lookbook, Blog, About, Contact; footer help/legal/social/newsletter |
| `D-039` | Homepage composition approved: announcement → hero → featured collections → new arrivals → best sellers → brand story → custom-design CTA → lookbook teaser → newsletter → footer |

## Consequences

- `website-concept-and-modules.md` status → CONFIRMED for IA/homepage.
- `ui-inventory.md` Home section updated with the approved order.
- Remaining design unknowns are client-dependent: brand kit specifics (`D-019`).

## Action items

| # | Action | Owner |
|---|---|---|
| 1 | Keep concept/module/design docs in sync with future changes | Developer |
| 2 | Deliver brand kit; refine visual direction | Client |
| 3 | Build IA + homepage per approved structure in Phase 1/2 | Developer |

## Next

Continue pre-code discussion: project structure, detailed design language (pending brand kit),
approaches, quality/ops, handover.
