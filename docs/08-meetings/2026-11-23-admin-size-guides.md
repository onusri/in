# 2026-11-23 — Admin size guides

**Status:** CONFIRMED
**Attendees:** Bridge person, delivery team (agent)
**Scope:** Feature session — remainder of `FR-ADM-05`, part 1 (`D-106`).

## Context

With collections done, the remaining `FR-ADM-05` work was categories and size guides. Size guides
were chosen first because the model and PDP rendering already exist, the feature is self-contained,
and it unblocks `FR-CAT-08` when the client supplies size charts (C-10). Category editing would be a
no-op today: the shop menu, mobile menu, footer, and search chips hardcode category links, so a
category screen must be paired with DB-driven navigation in the same slice.

## Decisions

- Built size-guide management: list/search/category filter, create/edit, column/row measurement
  grid, IN/CM unit, notes, and delete with confirmation.
- One guide per category, enforced in the service (no schema change). The PDP already renders the
  first guide for the product's category; a DB unique index can be added later if needed.
- Rows are stored as a JSON array of objects keyed by the column label. The editor derives columns
  from the union of keys, handles up to 8 columns × 30 rows, and keeps values to 40 characters.
- Category choices are limited to **active, non-deleted** categories so legacy inactive categories
  (Sarees, Lehengas, Kurta Sets, Dupattas) do not appear.
- Delete is a hard delete with a two-step confirmation because the model has no soft-delete field.
- No sample guides are seeded: measurements are client data (C-10); inventing them would break the
  no-invented-facts rule.
- Category admin is deferred until the hardcoded storefront category links are DB-driven.
- Logged `D-106`.

## What changed

- New `src/features/admin/size-guides-*` data layer (types, Zod schema, grid helpers, queries,
  service, server actions) and `/admin/size-guides` list/create/edit routes.
- Admin nav entry between Collections and Orders.
- Runtime validation keeps category, column, row, and one-guide-per-category rules server-side.
- Unit tests for deriving the editor grid, serialising rows, and duplicate columns.

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 58/58 pass.
- `npm run build` — pass (37 routes, including `/admin/size-guides`,
  `/admin/size-guides/new`, `/admin/size-guides/[id]`).
- Runtime query check: `getAdminSizeGuides` returned 0 (no guides yet); `saveSizeGuide` returned
  `EMPTY_ROW` and `DUPLICATE_COLUMN` before any write.
- Smoke: `/admin/size-guides` and `/admin/size-guides/new` → 307 to `/login` when signed out
  (auth guard).

## Action items

| Action | Owner | Due |
|---|---|---|
| Add the real size charts for each category when C-10 arrives | Bridge person / client | When C-10 is supplied |
| Categories admin + DB-driven shop/mobile/footer/search category links | Delivery team | Next admin slice |
| Review whether a DB unique index is needed for one-guide-per-category | Delivery team | Before launch |

## Open questions

- None blocking. Multiple guides per category are not supported; the PDP renders one guide. Revisit
  only if the client needs separate guides per variant.
