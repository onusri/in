# Meeting Notes — 2026-11-24 — Shop All Products Page

- **Date:** 2026-11-24
- **Type:** Feature (catalog route), authorized by bridge
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-122`; `D-121`; `UI-48`

---

## Problem

There was no `/shop` page. The header Shop trigger only exposed categories and collections, so
there was no single place to browse every product without choosing a category first.

## Decision

Add `/shop` as the canonical all-products catalog:

- Lists every `PUBLISHED` product in an active category.
- Reuses the compact catalog header and the `D-121` left filter rail / mobile filter sheet.
- Adds **Shop all jewellery** to the desktop Shop dropdown, mobile menu and footer.
- Adds an active **All jewellery** link in the Categories facet.
- Keeps `/shop/[category]` and `/collections/[slug]` as focused subsets for intent and SEO.
- Adds `/shop` to the sitemap and makes it the Shop breadcrumb target.
- No schema, data, price or advanced-facet changes.

## Results

- `/shop` renders 6 published pieces.
- Price filters: `₹10,000–₹25,000` → 3; `₹25,000–₹50,000` → 2.
- Sort works via the existing `filterCatalogProducts` helper.
- Empty-filter state offers **Clear filters**.
- `/shop` metadata title: “Shop all Assamese jewellery | ONUSRI”; canonical `/shop`.
- Desktop and mobile screenshots reviewed; Shop dropdown shows Shop all first.
- Sidebar category links now hide categories with no published products; the Shop breadcrumb
  on category pages points to `/shop`.

## Deferred

- Pagination/load-more when the catalog grows.
- Colour/tag facets when their data exists.
- Empty `/collections/bridal` remains a data task (no products assigned yet).

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 70/70 pass.
- `npm run build` — pass; 42 routes including `/shop`.
- Sitemap contains `/shop`; `/shop` and filtered URLs return 200.
