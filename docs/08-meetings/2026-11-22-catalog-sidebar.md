# Meeting Notes — 2026-11-22 — Catalog Layout + Left Filters

- **Date:** 2026-11-22
- **Type:** UI/UX polish (`D-074`)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-121`; `UI-47`

---

## Direction

- Stop using the large `mt-5 max-w-2xl space-y-3` info block on catalog pages.
- The product listing is the priority; compact the header.
- Add a persistent **left filter sidebar** on catalogs; on mobile hide it behind a Filters button.
- Advanced facets (colour/tags/etc.) can follow; wire the simple ones now.

## Changes

- **Pages:** `/shop/[category]`, `/collections/[slug]` and `/search` now use a compact
  `ChapterLabel` + `text-h2` title + piece count; the long description is removed from the visible
  header (metadata keeps it).
- **Layout:** desktop `lg:grid-cols-[15rem_minmax(0,1fr)]`; sticky filter rail on the left,
  product grid on the right. Mobile keeps the listing full width and shows a **Filters** button
  above the grid.
- **Sidebar (`catalog-filters.tsx`):**
  - Sort, Price and Availability are functional and update the URL.
  - Categories and Collections are navigation facets (collapsible groups).
  - Mobile reuses the same content in the bottom sheet; all option links close it.
  - Clear resets sort/price/availability; search preserves `q`.
  - Native `<details>` groups with plus/minus indicators; 44px options.
- **Filtering:** `filterCatalogProducts` applies price, availability and sort to the card data on
  shop, collection and search pages. Collection/search share the same helper; advanced colour/tag
  facets are not invented.
- **Product grid:** unchanged responsive 2 → 3 → 4 grid, now inside the main column.

## Deferred

- Colour, tags, brands and further facets: add once the data/backend exists (record as audit
  dependencies).
- Search is `noindex`; filter state still preserves `q`.

## Verification

- Desktop screenshot `/shop/necklaces`: compact header, left rail, 2-column usable product area.
- Mobile screenshot at 390px: compact header, full-width Filters button, 2-col grid; filters sheet
  opens from the bottom with Sort/Price/Availability and scrollable categories/collections.
- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 70/70 pass (new filter-param tests).
- `npm run build` — pass.
- URL checks:
  - `/shop/necklaces` — 2 pieces; `?price=25k-50k` — 2; `?availability=in-stock` — 2; `?sort=price-desc` — 2.
  - `/search?q=gold` — 5; `?price=10k-25k` — 3; `?price=25k-50k` — 2; `?sort=price-asc` — prices ascend.
  - `/collections/festive` — 6; `?price=10k-25k` — 3; `?price=25k-50k` — 2.
- Data note: `/collections/bridal` currently has 0 products, so its empty state is correct until products are assigned; no UI change made.
