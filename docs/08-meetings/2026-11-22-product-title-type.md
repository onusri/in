# Meeting Notes — 2026-11-22 — Product-Title Typography

- **Date:** 2026-11-22
- **Type:** UI/UX decision (`D-074`)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-100`; `D-056`, `D-075`; `UI-36`

---

## Question

Product names were set in the same display serif as headings (Cinzel Decorative). The bridge felt
it was **too fancy** for product titles.

## Decision

- **Product names use Inter medium**: PDP H1, product cards, cart line names.
- **Cinzel stays** for page/section headings, collection names, editorial/brand statements, and the
  home category cards.
- Existing size tokens are unchanged (`text-h1` on PDP, `text-h3` on cards, `text-lg` in cart);
  only the family/weight changes.

## Why

- Product grids are scanned, not read as editorial; sans names stay legible at card size and next
  to prices.
- Keeps the two-family hierarchy meaningful: Cinzel = brand/editorial, Inter = commerce/UI.
- No new font or token; the existing type system is simply applied more strictly.

## What changed

- `product-card.tsx`: title `text-h3 font-medium` (no `font-display`).
- `product/[slug]/page.tsx`: H1 `text-h1 font-medium` (no `font-display`).
- `cart-line.tsx`: product link `text-lg font-medium` (no `font-display`).
- Docs: `D-100`, `UI-36`, theme/design-language typography rules, guardrail ledger,
  ui-inventory PLP/PDP notes.

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 43/43 pass.
- `npm run build` — pass.
- Checked product card, PDP, cart line render with Inter; collection/section headings still Cinzel.
