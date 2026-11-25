# Meeting Notes — 2026-11-24 — Listing Skeleton Audit

- **Date:** 2026-11-24
- **Type:** UI polish (conformance — no new direction, no decision ID)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-124`; `D-126`; `UI-20` (loading states)

---

## Direction

PDP skeleton was rebuilt with the redesign; other route skeletons still showed old
layouts. Audit every `loading.tsx` against its page and fix mismatches.

## Findings

- `shop/[category]` and `collections/[slug]` skeletons: old header block, flat filter
  bar instead of the sidebar rail, `aspect-[4/5]` card mats (product cards are 1:1).
- No `loading.tsx` on `/shop`, `/search`, or `/account/wishlist`.
- Cart skeleton: grid gaps and summary shape drifted from the page (`mt-8 gap-10` vs
  `mt-6 gap-8`; plain block vs bordered summary card); header count line missing.
- Admin skeleton is generic and fits all admin routes — left alone.

## Implemented

- Shared `CatalogLoadingSkeleton` mirroring `ShopCatalog`: breadcrumb, quiet title
  strip, mobile Filters button, desktop sidebar rail (sort + 4 facet groups), product
  grid with 1:1 card skeletons (category, title, price, full action row).
- Five listing loading states use it (`shop`, `shop/[category]`, `collections/[slug]`,
  `search`, wishlist with `withBreadcrumb={false}` and 4 cards).
- Cart skeleton aligned to the page grid, header, and summary card.

## Verification

- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 85/85 pass.
- `npm run build` — pass, all routes intact (validates the three new route files).
- Loading shells render only during suspense; visual pass belongs with the bridge
  person's next browser review.

## Docs updated (same session)

- `03-design/ui-guardrails.md`: listing loading shell registered as a canonical pattern.
- `03-design/ui-audit.md`: verification subsection (no new finding ID — conformance work).

## Action items

| Action | Owner | Due |
|---|---|---|
| Confirm skeleton feel during next browser review (throttled navigation) | Bridge person | Next review |

## Open questions

None.
