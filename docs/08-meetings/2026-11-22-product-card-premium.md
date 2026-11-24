# Meeting Notes — 2026-11-22 — Product Card Premium Pass

- **Date:** 2026-11-22
- **Type:** UI/UX polish (`D-074`)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-117`; `UI-43`; `D-101`

---

## Brief

Refine all product cards into a premium, editorial jewellery experience without changing product
data/logic, cart, wishlist, quick-view behaviour or other sections.

## Changes

- **Image:** product cards are now **1:1** (`aspect-square`) with `object-cover` and the existing
  `motion-safe` 300ms zoom. PDP/gallery and collection cards stay 4:5. Image container keeps the
  warm hairline ring and quiet hover shadow.
- **Wishlist:** the visual circle is now **36px** (`size-9`) inside the existing **44px** button
  target; the inner circle has a soft surface, hairline border and a subtle hover/active scale.
- **Category:** 10px tracked uppercase, muted; consistent spacing above the title.
- **Name:** 16px Inter medium with `line-clamp-2` and `min-h-11`, so titles with one or two lines
  keep prices and actions aligned across the grid.
- **Price:** selling price stays on `text-price`; original is `text-xs` muted/struck; a subtle
  `-N%` badge (`sale` variant) is derived from `compareAtPricePaise` — display only.
- **Badges:** new `Badge` variants:
  - `sale` — soft accent tint (`bg-accent/10 text-accent`)
  - `new` — soft olive tint (`bg-brand/10 text-brand`)
  - `made` — surface + brass hairline
  - Sold out keeps the subtle `danger` tint.
  `isNew` is a display-only derivation from `createdAt` (30 days); no schema or product data change.
- **Actions:** Add to cart / Choose options remains the main outline action (full remaining width);
  Quick view stays a 44px square secondary. Both use `h-11` + `rounded-md`; the image badge stack is
  top-left and the wishlist top-right.
- **Grid:** unchanged 2 → 3 → 4 responsive grid; cards stay image-first and borderless.

## Not changed

- Cart/wishlist server actions, variant selection, quick-view dialog behaviour, product queries
  (apart from the derived `isNew` display flag), header/nav or other sections.

## Verification

- PLP (`/shop/rings`) and collection (`/collections/bridal`) screenshots reviewed: 1:1 images,
  refined Sale/New/Made badges, struck original + `-10%`, aligned action rows, small wishlist circle.
- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 67/67 pass.
- `npm run build` — pass.

---

## Revision — olive CTA + one-line title (`D-118`)

- Add to Cart / Choose Options now uses the new **`brand` Button variant**: solid dark olive
  (`--color-brand`), on-brand text, `brand-hover` hover/active. Red remains the commerce primary
  elsewhere; Quick View stays the outlined 44px square.
- Product names are **one-line truncated** (full name in the `title` attribute, quick view and PDP)
  so names, prices and action rows align regardless of title length.
- Price sits immediately under the title (`mt-1`); the action row tightens to `pt-2.5`; category,
  price and actions use consistent 44px geometry.
- Re-verified `/collections/bridal`: olive CTA vs outlined Quick View, tight name→price gap, aligned
  action rows, Sale/Made badges still secondary.
- Follow-up: image-to-category padding increased from `pt-3` (12px) to `pt-3.5` (14px) for a few
  extra pixels of breathing room.
