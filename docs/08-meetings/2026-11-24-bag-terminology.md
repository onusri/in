# Meeting Notes — 2026-11-24 — Bag Terminology

- **Date:** 2026-11-24
- **Type:** Copy standard (no visual change)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-135`; `03-design/site-copy.md` (line 42 already standardized bag)

---

## Direction

Buttons say "Add to cart" while the cart page says "bag". Unify on one word — a
unique word is better than the widely used "cart".

## Finding

The docs already decided this: `site-copy.md` maps customer-facing "shopping cart" to
**"your bag"**, and the page title is already "Your bag". The buttons were the
outliers, not the page. No word choice was needed — only enforcement.

## Implemented

- UI copy: Add to bag (PDP, sticky bar, cards, quick view), Added to your bag,
  View bag, header `Bag (N items)`, privacy cookie copy.
- Copy docs aligned: `site-copy.md`, `content-style-guide.md`, `ui-inventory.md`
  (incl. `### Bag (page)`), `theme-instructions.md`, `design-language.md`,
  guardrails register.
- Deliberately unchanged: routes (`/cart`), code identifiers, DB models,
  requirement IDs, sitemap/robots, and all historical records.

## Verification

- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 85/85 pass.
- PDP + PLP → 200 with "Add to bag" and zero "Add to cart" leftovers in HTML.

## Open questions

None.
