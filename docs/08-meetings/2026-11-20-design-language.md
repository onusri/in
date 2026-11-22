# Meeting Notes — 2026-11-20 — Design Language

- **Date:** 2026-11-20
- **Type:** Pre-code design discussion
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-044`, `D-045`, `D-046`; `docs/03-design/design-language.md`

---

## Purpose

Define the design language specifics (mood, colour usage, typography, layout density, imagery,
motion) before code. Exact brand values await the client brand kit (`D-019`), so the language is
locked with **provisional, token-based values** that can be swapped.

## Discussion

- Established the mood as **"Heirloom Modern"** — heritage materials, contemporary restraint.
- Colour usage ratio 60/30/10 (ivory surfaces / ink text / brand+gold accents); gold is accent-only.
- Typography: **serif display + sans body** (provisional Fraunces/Cormorant + Inter/DM Sans).
- Layout: **editorial & airy**, 4px scale, 1280 container, 2/3/4 PLP grid, sticky mobile CTA.
- Shape: subtle radii (4/8/12/pill), warm subtle shadows.
- Imagery: macro jewellery detail, on-model outfits, 4:5 product / 16:9 hero, zoom, alt text.
- Icons: lucide line, 1.5px stroke. Motion: 150–250ms ease-out, reduced-motion respected.
- Accessibility AA and performance budgets carried over from architecture/performance docs.
- Documented a **token swap process**: brand kit updates primitives only; components unchanged.

## Decisions

| ID | Decision |
|---|---|
| `D-044` | Visual direction: Heirloom Modern (provisional palette + serif/sans) |
| `D-045` | Typography pairing: serif display + sans body |
| `D-046` | Layout density: editorial & airy |

## Consequences

- `design-language.md` created (CONFIRMED, provisional values).
- `theme-instructions.md` links to it; tokens remain the single implementation source.
- On brand-kit delivery, update primitive values and re-check contrast — no component rework.
- Dark mode remains out of scope for v1.

## Action items

| # | Action | Owner |
|---|---|---|
| 1 | Deliver brand kit (logo, palette, fonts, photography) | Client |
| 2 | Swap primitives + verify AA on brand-kit arrival | Developer |
| 3 | Implement tokens/components in Phase 1 | Developer |
