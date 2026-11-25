# Meeting Notes — 2026-11-24 — PDP Redesign

- **Date:** 2026-11-24
- **Type:** Feature + UI (authorized by bridge brief with screenshots; new lightbox fulfils the lightbox portion of `UI-24` as an authorized exception, same pattern as the quick-view dialog)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-127`; `D-100` (PDP H1 size portion); `D-121` (PDP layout portion); `UI-52`

---

## Direction

Rebuild the product detail page as a premium, conversion-focused luxury jewellery
experience whose primary product view — image, understanding, variants, price, actions,
essential information — fits the initial desktop viewport without unnecessary scrolling.
Brand system locked: existing palette/tokens, Cinzel + Inter, no new colours/fonts/
packages. Image quality is not sacrificed; variants and purchase stay out of accordions;
related products stay below the fold.

## Implemented

- **Data (additive, no schema change):** `getProductBySlug` now exposes `options`
  (real group names + values, e.g. Length) and per-variant `optionValueIds`;
  `ProductVariantData.optionValueIds` populated for card and detail paths.
- **Combination logic:** new pure helper `features/catalog/lib/variant-combinations.ts`
  (`findVariantBySelection`, `isOptionValueAvailable`, `defaultVariantSelection`) with
  9 unit tests — exact-match resolution, unavailable-combination disabling, in-stock
  default. Fails closed (Select options / combination-isn't-available states).
- **Gallery:** sticky 52% column; `object-contain` primary on a white mat;
  desktop height capped via `clamp(26rem, 100dvh - 17rem, 42rem)`; compact
  `h-16/20` thumbnails with active ring; click-to-expand hint; full-screen
  `ProductLightbox` (native dialog portalled to body, prev/next, zoom toggle with
  scroll-pan, swipe, arrow keys, Escape, counter, `brass-soft` focus, focus return).
- **Buy box:** price + compare-at strike + `-N%` + incl. GST; availability line
  (In stock · ready to ship / Made to order · ships in N days / Sold out);
  grouped selectors with real names and selected values; full-width primary
  Add to cart (`h-12`, loading/success/error, View cart link); outlined Save to
  wishlist at matching height; mobile sticky bar retained.
- **Page:** breadcrumb (unchanged) → `52fr/48fr` grid → trust grid, WhatsApp line,
  compact Material/Occasion specs (Details accordion keeps description only — no
  duplication), Details/Care/Shipping/size-guide accordions with chevrons in a
  divided stack; PDP H1 is `text-h3` Inter medium. Related uses the shared card
  grid, constrained to a balanced two-column layout for 1–2 items, hidden when empty.
  Loading skeleton mirrors the new layout. SEO/JSON-LD, routes, cart/wishlist/pricing
  logic unchanged.

## Verification

- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 85/85 pass.
- Smoke: `/product/dhulbiri-gold-necklace` → 200; rendered HTML verified (single h1,
  52/48 grid, sticky contain gallery, live `Length` group, availability line,
  divided accordions, constrained related, JSON-LD). Real data confirms grouped
  variants end to end.
- Viewport note: title-to-Add-to-cart fits at 768px height; full panel incl. specs at
  900px and above. No overflow (grid uses `min-w-0` + truncation); heading order,
  focus rings, `aria` labelling, reduced-motion, and lazy below-fold imagery verified
  statically.

## Docs updated (same session)

- Decision log: `D-127` (CONFIRMED; supersedes `D-100` PDP-H1-size and `D-121` PDP-layout portions).
- `03-design/ui-inventory.md`: PDP section rewritten.
- `03-design/ui-guardrails.md`: PDP buy box + product lightbox canonical patterns.
- `03-design/ui-audit.md`: `UI-52` DONE + verification entry.

## Action items

| Action | Owner | Due |
|---|---|---|
| Visual sign-off at 1920×1080 / 1600×900 / 1366×768 / 360×800 + thumb/lightbox/variant/cart/wishlist/accordion passes | Bridge person | Next review |
| Supply PDP copy/specs review (descriptions, material/occasion values) | Bridge person | When ready |

## Open questions

None. `01-discovery/open-questions.md` unchanged (no BLOCKING items against this task).

---

## Revision — hover magnifier (same day, `D-128`)

- **Trigger:** bridge feedback on the shipped lightbox zoom — magnifying produced
  scrollbars. Direction: no scrollbars, no click-to-zoom; smart magnifier on hover with
  pan on mouse move.
- **Change:** removed the click toggle and the header zoom buttons. Hovering magnifies
  (~1.8x) with `transform-origin` tracking the cursor (set imperatively, no re-render
  per move); the stage is `overflow-hidden` always so scrollbars are impossible. Touch:
  drag pans while magnified, swipe navigates while unmagnified, tap toggles.
- **Verification:** typecheck ✓, lint ✓, PDP → 200 with no zoom-button markup.
  Pointer feel needs a browser pass — recorded in `ui-audit.md`, not assumed.
- **Docs:** `D-128` logged; `ui-guardrails` register, `ui-inventory` gallery line, and
  `UI-52` verification updated in the same session.

---

## Revision — uniform card size (same day, `D-129`)

- **Trigger:** bridge review — "You may also like" / listing cards differed in height
  between 3/4-column grids.
- **Finding:** card content blocks are already fixed-height and bottom-aligned; only the
  width-driven 1:1 image (locked `D-117` + design language §6) varies. The concrete
  outlier was the `D-127` two-column constraint enlarging sparse related cards.
- **Decision:** uniform standard size — constraint reverted, identical responsive grids
  everywhere; sparse related rows keep trailing space. Literal fixed-px heights rejected
  (spec conflict, mobile proportionality). Options offered with recommendation; bridge
  chose uniform standard size.
- **Verification:** typecheck ✓, lint ✓, PDP → 200 with standard grid, no constraint classes.
- **Docs:** `D-129` logged; `ui-inventory` related line and `UI-52` verification updated.
