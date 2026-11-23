# 2026-11-23 — Admin categories

**Status:** CONFIRMED
**Attendees:** Bridge person, delivery team (agent)
**Scope:** Feature session — remainder of `FR-ADM-05`, part 2 (`D-107`).

## Context

Collections and size guides were built first. The remaining `FR-ADM-05` item was categories, but
category editing would have been a no-op: the shop dropdown, mobile menu, footer Shop column, and
search suggestion chips hardcoded category links. The slice therefore pairs the category admin with
DB-driven catalogue navigation.

## Decisions

- Built category management: list/search/current-archived-all, create/edit, SEO title/description,
  sort order, visibility, archive (soft delete) and restore.
- Archiving is blocked while **any product** references the category. The form shows the product
  count and links to the filtered product list; the server enforces the same guard.
- The shop dropdown, mobile menu, footer Shop column, and search chips read active categories from
  the DB. The shop/mobile Collections column reads live collections with the preferred order
  Festive → New Arrivals → Bridal, fills from other live collections, and always ends with All
  collections.
- PLP metadata now uses category `seoTitle`/`seoDescription`, falling back to name/description.
- Category `image` and `parentId` remain unused and are not exposed; the v1 taxonomy is flat.
- Changing a slug changes the shop URL. No redirect is created; the form warns the owner.
- Legacy inactive categories (Sarees, Lehengas, Kurta Sets, Dupattas) appear in admin as Hidden and
  can be archived because they have no products. They were not auto-archived.
- The fixed home collection cards from `D-105` are unchanged.
- Logged `D-107`.

## What changed

- New `src/features/admin/categories-*` data layer (types, Zod schema, sort/state helpers, queries,
  service, server actions) and `/admin/categories` list/create/edit routes.
- Admin nav entry between Collections and Size guides.
- `StorefrontLayout` loads nav categories/collections once and passes them to the header, mobile
  menu, and footer; the search page uses the same active categories.
- New `src/features/catalog/lib/nav.ts` maps categories and picks collection links.
- PLP metadata uses category SEO fields.
- Unit tests for sort parsing, category state, and nav link selection.

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 65/65 pass.
- `npm run build` — pass (39 routes, including `/admin/categories`,
  `/admin/categories/new`, `/admin/categories/[id]`).
- Runtime check: 9 categories read (5 live, 4 inactive); archive guard returned
  `CATEGORY_HAS_PRODUCTS` for Necklaces; invalid sort order returned `INVALID_SORT_ORDER` before a
  write; nav resolved 5 active categories and Festive / New Arrivals / Bridal.
- Smoke: `/` and `/shop/necklaces` → 200 (PLP title "Necklaces & Golpota | ONUSRI"); `/search` →
  200 with DB category chips; `/admin/categories` and `/admin/categories/new` → 307 to `/login`
  when signed out (auth guard).

## Action items

| Action | Owner | Due |
|---|---|---|
| Review and archive the legacy inactive categories if they are no longer needed | Bridge person | 2026-11-24 |
| Decide whether slug changes need redirects; add them if old shop URLs are shared | Bridge person / delivery team | Before launch |
| Decide whether home collection cards should read from the database | Bridge person | Before launch |
| Browser sign-off on the DB-driven nav (desktop + mobile) | Bridge person | 2026-11-24 |

## Open questions

- None blocking. Slug changes do not create redirects yet; the form warns the owner.
