# Meeting Notes — 2026-11-24 — Image + Loading Performance

- **Date:** 2026-11-24
- **Type:** Performance best-practice pass (engineering + UI polish)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-133`; `D-103` (alt-text compliance); `05-operations/performance.md`

---

## Direction

Site-wide image placeholders and loading functions, upgraded with best practices and
approaches that make the store feel fast and load fast.

## Image audit findings

- No image used any placeholder — grids and spreads popped in over empty mats.
- Home hero alt text mentioned an outfit (`D-103` breach in copy, now fixed).
- `next.config` served WebP without AVIF-first ordering.
- Below-fold images relied on implicit lazy defaults; sizes were correct per grid.

## Implemented

- Shared `lib/image-placeholder.ts`: brand-toned shimmer blur used with
  `placeholder="blur"` on every meaningful image (cards, gallery + thumbs, both
  lookbooks, collections, story/about/custom, cart, order history, quick-view).
- `priority` kept on LCP (home + lookbook heroes, PDP main); explicit
  `loading="lazy"` below the fold; all `sizes` re-verified; AVIF-first configured.
- New `loading.tsx` for home, collections index, checkout; shared
  `ProductCardSkeleton` extracted and reused. Account pages intentionally skipped
  (user-scoped, fast). Decorative monograms and the print packing-slip untouched.

## Verification

- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 85/85 pass.
- `npm run build` — pass. Smoke: `/`, `/collections`, `/checkout`, `/shop`,
  `/lookbook` → 200; blur placeholder confirmed in rendered HTML.
- Real Core Web Vitals need production RUM (per `performance.md`); Lighthouse CI
  remains the enforcement gate.

## Docs updated (same session)

- Decision log: `D-133` (CONFIRMED). Note: `D-130` (domain) and `D-131` (support) were
  logged by a parallel session; the lookbook entry was remapped to `D-132` same-day —
  no history edited, no duplicates.
- `05-operations/performance.md`: techniques + anti-patterns.
- `03-design/ui-guardrails.md`: Images canonical row.
- `03-design/ui-audit.md`: verification entry.

## Action items

| Action | Owner | Due |
|---|---|---|
| Confirm feel + speed on a real device pass | Bridge person | Next review |
| Client photography (`C-09`) for further lookbook chapters | Client | When ready |

## Open questions

None.
