# Performance Budget

**Status:** PROPOSED (budgets); caching + measurement implemented 2026-11-30 (`D-164`/`D-165`)
**Last updated:** 2026-11-30

Performance is a conversion and SEO lever. These budgets are enforced in CI (Lighthouse CI) and
monitored in production (Vercel Analytics/Core Web Vitals).

**Implementation status (2026-11-30):** public pages are ISR-cached (`revalidate = 60`,
`generateStaticParams` for PDP/category/collection), functions pinned to `bom1`, settings reads
cached 60s, bag/wishlist/session personalisation loads client-side (`D-164`). Measurement:
`@vercel/speed-insights` (real-user CWV) + `lighthouse.yml` (weekly/manual, warn-first budgets
below). Lighthouse enforcement flips from warn to fail after the first clean baseline on the
production domain. **Measured:** hero LCP delivered at **57 KB (1920w AVIF) / 23 KB (1080w)** —
within the 200 KB budget without recompressing the 214 KB source. Search is index-assisted
(`pg_trgm` GIN, `D-171`).

---

## Budgets (p75, mobile)

| Metric | Budget |
|---|---|
| LCP (Largest Contentful Paint) | < 2.5s |
| INP (Interaction to Next Paint) | < 200ms |
| CLS (Cumulative Layout Shift) | < 0.1 |
| TTFB | < 800ms |
| Lighthouse Performance (Home/PLP/PDP) | ≥ 90 |
| Lighthouse Accessibility | ≥ 95 |

## Resource budgets

| Asset | Budget |
|---|---|
| JS shipped to PDP | ≤ 170 KB gzipped |
| JS shipped to PLP | ≤ 150 KB gzipped |
| CSS | ≤ 40 KB gzipped |
| Hero image (LCP) | ≤ 200 KB (AVIF/WebP, correctly sized) |
| Fonts | ≤ 2 families, ≤ 4 weights, subset, preloaded, **self-hosted (no external requests)** |
| Third-party scripts | Lazy, consent-gated, ≤ 100 KB combined initial |

## Techniques

- `next/image` with responsive `sizes`, AVIF/WebP (AVIF first, `D-133`), explicit dimensions (CLS).
- **Blur-up everywhere (`D-133`):** every image pairs `placeholder="blur"` with the shared brand-toned shimmer (`src/lib/image-placeholder.ts`) — perceived speed without per-image blur data. LCP keeps `priority`; below-fold declares `loading="lazy"`.
- **Loading shells (`D-133`):** every async route ships a matching `loading.tsx` (shared listing shell, cart/PDP/home/collections/checkout shells); skeletons mirror the page layout so streaming never reflows.
- Server Components by default; client JS only for interactive islands.
- Route-level code splitting; dynamic import heavy widgets (gallery zoom, rich text editor).
- Fonts: variable, `font-display: swap`, fallback metric matching.
- ImageKit transformations (width/format/quality auto) rather than shipping originals.
- Prefetch on hover/viewport for likely navigation; avoid over-prefetching.
- Cache/revalidate catalog pages; personalise only what must be dynamic.
- Avoid layout shift from banners/ads/toasts (reserve space).

## Measurement

- **CI:** Lighthouse CI on Home/PLP/PDP against preview; fail on budget breach (warn first, then enforce).
- **Prod:** real-user monitoring via Vercel; weekly review during hypercare, monthly after.
- **Regressions:** any budget breach becomes a bug with an owner; fix before next release unless explicitly waived (logged).

## Anti-patterns

- Hero carousels with multiple heavy images above the fold.
- Loading full-size originals in grids.
- Client-side fetching page data that could be server-rendered.
- Unbounded third-party tags (chat, pixels) loaded eagerly.
- Images without `sizes`, without blur placeholders, or without aspect-ratio mats.
- Async routes without a matching `loading.tsx` (blank navigation while streaming).
