# Meeting Notes — 2026-11-24 — Site-Wide Catalog Filters

- **Date:** 2026-11-24
- **Type:** Feature / UI extension (authorized by bridge)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-124`; `D-123`; `UI-50`

---

## Direction

The redesigned filter UI/UX must be the same on every product listing, not just `/shop`.

## Implemented

- Shared `ShopCatalog` now powers:
  - `/shop` (all jewellery)
  - `/shop/[category]`
  - `/collections/[slug]`
  - `/search` results
  - `/account/wishlist` when non-empty
- Every route supplies its own product base, compact title, base path and URL context:
  - Category pages hide the locked Categories facet.
  - Collection pages hide the locked Collections facet.
  - Search preserves `q` and keeps its suggestion-only empty/no-query states.
  - Wishlist uses the shared filter UI under an h2; its empty state stays dedicated.
- All routes get the same: Refine header, active count/Clear, sort options, dual price slider,
  availability/categories/collections/occasion counts, chips, URL/history state, empty state and
  full-height mobile drawer with live count/Clear/Apply.
- Catalog queries now return a common `ShopProduct` record with collections, occasion, featured and
  confirmed-order sales data, reused by `/shop`, category, collection, search and wishlist.
- Navigation between category/collection routes resets filter state to the new listing context;
  search results reset when the query changes. No cross-route filter leakage.
- No schema/data changes; no global header/nav/home changes. The legacy `CatalogFilters` component
  is no longer imported by storefront listing pages.

## Verification

- `/shop` → 6 pieces; `/shop/necklaces` → 2; `/shop/necklaces?collection=festive` → 2 with chip.
- `/collections/festive` → 6; `?category=rings` → 1 with chip; Collections facet hidden.
- `/search?q=gold` → 5; `?q=gold&category=rings` → 1 with chip and `q` preserved; Categories and
  Collections facets available.
- Category navigation from Necklaces (with Festive selected) to Rings resets the chip/state to the
  new category.
- Desktop collection/category/search screenshots reviewed; mobile category button reviewed.
- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 76/76 pass.
- `npm run build` — pass; 42 routes.

## Scope note

“Everywhere” here means every customer-facing product listing/filter surface. The admin product
table keeps its internal admin filters; home editorial product previews and the collections index
are not filterable listings.
