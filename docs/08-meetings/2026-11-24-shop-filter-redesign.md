# Meeting Notes — 2026-11-24 — Shop Filter Sidebar Redesign

- **Date:** 2026-11-24
- **Type:** Feature / UI (authorized by bridge)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-123`; `D-121`; `D-122`; `UI-49`

---

## Direction

Rebuild the `/shop` filter sidebar as a premium, editorial, fully functional filter experience:
compact header, sort, price, availability, categories, collections, additional supported facets,
accordion behaviour, removable chips, live counts and a touch-friendly mobile drawer.

## Data audit

- 6 published products across 4 categories with products; Bridal Sets and the Bridal collection
  currently have zero products and are therefore not offered as facets.
- Occasion has real values (`Festive`, `Everyday`) and becomes a filter.
- Material is a single free-text field with combined descriptions (e.g. "Gold-tone finish, pearls,
  red-tone stones"), so it is not a meaningful facet yet; Style has no field. Both are omitted.
- Pre-order has no schema state; omitted. Made to Order is a real product flag and remains a visible
  option with its live count (currently 0).
- Orders: 0, so Bestselling uses confirmed-or-later `OrderItem` quantities (all zero); ties fall
  back to Featured then newest. No fabricated sales data.

## Implementation

- `/shop` now mounts a client `ShopCatalog` with all published product data; filtering/sorting is
  instant and requires no extra API requests.
- Sidebar: **Refine your selection**, active count, Clear all; sort radio group; dual range slider
  with formatted INR min/max inputs and catalogue-derived bounds; Availability/Categories/
  Collections/Occasion multi-select with OR within a group and AND across groups; live facet
  counts; chevrons; selected-count badges; Show more/less for long lists.
- Active filter chips above the grid with individual removal and Clear all. Result count and grid
  update together.
- Mobile: full-height native drawer with active count, touch targets, live result count, Clear all
  and Apply. Selections survive closing/reopening.
- URL state: `sort`, repeated comma values for `category`, `collection`, `availability`,
  `occasion`, plus `minPrice`/`maxPrice`; `history.pushState` for discrete changes and popstate
  restore. Defaults are Featured and the full price range.
- Empty state: clear message, Clear all filters, Modify filters.
- Category/collection/search catalogs retain the `D-121` filter rail; only `/shop` uses the new
  system.

## Verification

- Desktop screenshots reviewed: full sidebar, active chips, price-filtered results, empty state.
- Mobile screenshots reviewed: Filters button/count, active chips, full-height drawer with sticky
  footer.
- URL checks: `/shop?category=rings` → 1; `/shop?category=rings,necklaces` → 3;
  `/shop?minPrice=10000&maxPrice=25000` → 3; category+collection removal and price-chip removal
  restore the grid and URL.
- Back/forward tested: Rings → add Festive → Back returns to Rings → Forward restores both.
- Sorting tested: price ascending order is correct and does not clear filters.
- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 76/76 pass (new shop-filter unit tests).
- `npm run build` — pass; 42 routes.

## Deferred

- Structured Material and Style attributes, then add those facets.
- Pre-order support (schema).
- Move from all-products client filtering to paginated/server filtering if the catalogue grows.
- The mobile Apply button closes the live-updated drawer; revisit if a draft-then-apply model is
  preferred.

## Update — same day

`D-124` extends this filter system beyond `/shop` to every product listing (category, collection,
search and non-empty wishlist). The earlier note that category/collection/search retain the
`D-121` rail is superseded.
