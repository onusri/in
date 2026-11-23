# 2026-11-23 — Admin collections

**Status:** CONFIRMED
**Attendees:** Bridge person, delivery team (agent)
**Scope:** Feature session — first slice of `FR-ADM-05` (one session, one decision: `D-105`).

## Context

`docs/README.md` named categories/collections as the next admin section. Verified against code: the
`Collection` model and `getAdminCollectionOptions()` existed and the product editor already assigned
collections, but there was no admin route or nav entry. Collections were chosen before categories
because the category taxonomy is static and seeded, while collections are the seasonal edits the
owner rotates; one self-contained model with no tree or size-guide JSON also keeps the slice small.

## Decisions

- Built collections management: list/search/current-archived-all view, create/edit, hero image URL
  (local/ImageKit), visibility, IST start/end dates, archive (soft delete) and restore.
- The active window is enforced on the storefront collection list, collection detail, and sitemap.
  Collection routes are dynamic; `/sitemap.xml` revalidates hourly and on admin saves.
- `/collections` uses the admin hero image and keeps the existing artwork map as the fallback. New
  collections sort after the curated order.
- `isFeatured` is **not** exposed in the editor yet: the storefront collections page uses a curated
  order and the home collection cards are fixed, so the toggle would be a no-op. Revisit with the
  data-driven-home decision.
- No schema change. Categories and size guides remain for the next admin slice.
- Logged `D-105`.

## What changed

- New `src/features/admin/collections-*` data layer (types, Zod schema, IST date/state helpers,
  queries, service, server actions) and `/admin/collections` list/create/edit routes.
- Admin nav entry between Products and Orders.
- Storefront visibility helper (`visibleCollectionWhere`) used by list/detail/sitemap; hero image
  and unknown-slug ordering on `/collections`.
- Product saves keep pre-existing links to archived collections (new links still require a live
  collection), so archiving does not lock product edits.
- Unit tests for IST date parsing/formatting and derived collection state.

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 52/52 pass.
- `npm run build` — pass (35 routes, including `/admin/collections`,
  `/admin/collections/new`, `/admin/collections/[id]`).
- Smoke: `/collections` → 200, `/collections/bridal` → 200; `/admin/collections` and
  `/admin/collections/new` → 307 to `/login` when signed out (auth guard).
- Browser sign-off by the bridge person still required for visual feel.

## Action items

| Action | Owner | Due |
|---|---|---|
| Review the collections list/form and set real schedules in the browser | Bridge person | 2026-11-24 |
| Categories + size guides admin (rest of `FR-ADM-05`) | Delivery team | Next admin slice |
| Decide whether home collection cards should read from the database; if yes, add manual ordering | Bridge person | Before launch |

## Open questions

- None blocking. Home collection cards and manual collection ordering stay fixed until a decision is
  made; `isFeatured` remains unexposed in the editor until then.
- Known limitation: the home page links to `/collections/bridal`, `/collections/festive`, and
  `/collections/new-arrivals` in code. Archiving one of those leaves a 404 from the home page until
  the home cards become data-driven (tracked in the action items above).
