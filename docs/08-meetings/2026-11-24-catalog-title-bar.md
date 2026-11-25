# Meeting Notes — 2026-11-24 — Catalog Title Strip

- **Date:** 2026-11-24
- **Type:** UI polish (existing listing headers only; no new features/routes/data)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-125`; `D-121` (header portion); `D-124`; `UI-51`

---

## Direction

Redesign the Shop and each catalog page's title area into a compact, single-line
editorial title bar: immediately below the breadcrumb, above the filter
sidebar/product grid. Left: listing title in the brand serif. Right: live product
count in smaller secondary type. Approximately 76–90px high, high-contrast brand
strip, minimal styling. No new colours, fonts, or visual identity changes; no
changes to header/nav, filtering, or product cards.

## Implemented

- New shared `CatalogTitleBar`
  (`src/features/catalog/components/shop/catalog-title-bar.tsx`) used by every
  product listing — no one-off page headers:
  - `/shop` (title "All jewellery" → renders ALL JEWELLERY)
  - `/shop/[category]` (category name)
  - `/collections/[slug]` (collection name)
  - `/search` results, zero-result, and no-query states (query titles)
  - `/account/wishlist` non-empty (h2) and empty states (h2)
- Strip spec (tokens only, `D-125`): `bg-brand` / `text-on-brand` high-contrast
  band; title in `font-display text-h3`, CSS-uppercase with `0.18em` tracking,
  truncating to one line; count in `text-xs uppercase tracking-widest
  text-on-brand/70 tabular-nums` with `aria-live="polite"`. `min-h-20` (80px,
  spacing scale), `rounded-md`, no shadow. Padding `px-4 sm:px-6` matches the
  container gutters so the strip aligns with the sidebar/grid.
- Removed from listing headers: the separate `SHOP`/section `ChapterLabel`,
  its decorative brass rule, and the isolated product-count line. The `label`
  prop is dropped from `ShopCatalog`; `title` + `headingAs` remain.
- Breadcrumbs preserved above the strip on every route; search no-query and
  zero-result states now also render the shared `Breadcrumbs` for consistency.
- Search `ChapterLabel` import removed; wishlist empty state drops its bespoke
  header (which also removes a raw `text-2xl` in favour of the `text-h3` token).
- No filtering, sorting, facet, URL-state, product-card, or global-header
  changes — `ShopCatalog`, `ShopFilterSidebar`, chips, drawer, and
  `ProductCard` are untouched.

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 76/76 pass.
- Smoke on the running dev server: `/shop` → 200 (strip: ALL JEWELLERY …
  6 pieces); `/shop/necklaces` → 200; `/collections/bridal` → 200;
  `/search?q=dhulbiri` → 200; `/search` → 200 (strip + suggestions);
  `/account/wishlist` → 307 to login when signed out (expected auth guard).
- Rendered `/shop` HTML confirmed: breadcrumb nav → single-line olive strip
  (h1 + live count) → filter grid, all inside the same `max-w-7xl` container.
- Responsive/a11y notes: fluid `text-h3` scales down on mobile; title
  truncates instead of wrapping; count keeps `aria-live`; `text-on-brand/70`
  on olive holds ~10:1 contrast; heading order unchanged (h1 per listing, h2
  under the account h1). Browser sign-off on visual feel still with the bridge
  person.

## Docs updated (same session)

- Decision log: `D-125` (CONFIRMED).
- `03-design/ui-inventory.md`: PLP header row now references the shared strip.
- `03-design/ui-guardrails.md`: canonical pattern register gains the title bar.
- `03-design/ui-audit.md`: `UI-51` logged DONE + verification entry.

## Action items

| Action | Owner | Due |
|---|---|---|
| Visual sign-off on the strip at 360 / 768 / 1280 | Bridge person | Next review |
| None — no client data or copy needed | — | — |

## Open questions

None. No new unknowns; `01-discovery/open-questions.md` unchanged (no BLOCKING
items against this task).

---

## Revision — quiet strip (same day, `D-126`)

- **Trigger:** bridge review of the shipped olive band (screenshot): it read as a third
  dark band on the page — utility bar (olive) → header (white) → strip (olive) — sandwiching
  the content and pulling the eye off the product imagery. All-caps Cinzel Decorative with
  wide tracking also contradicted the sentence-case heading rule (`design-language.md` §3)
  and photographed as costume rather than premium.
- **Decision:** no new colour plate — the theme tokens already cover it (`D-049`/`D-051`
  forbid new colours; `D-081` keeps the brand system closed). `CatalogTitleBar` revised to
  Quiet Gallery grammar: transparent on bone, ink serif sentence-case title (truncating),
  muted `text-xs` count with `aria-live`, one `brass-soft` hairline, `min-h-16` (64px),
  no radius or shadow.
- **Untouched:** breadcrumb position, filter sidebar/grid, product cards, header/nav,
  heading order, URL/filter state.
- **Verification:** typecheck ✓, lint ✓; `/shop`, `/shop/necklaces`, `/collections/bridal`,
  `/search?q=dhulbiri` → 200 with the quiet strip; old olive-strip markup confirmed absent
  from rendered HTML.
- **Docs:** `D-126` logged; `ui-inventory` header row, `ui-guardrails` register, and `UI-51`
  updated in the same session.
