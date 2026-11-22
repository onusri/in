# Performance Budget

**Status:** PROPOSED
**Last updated:** 2026-11-20

Performance is a conversion and SEO lever. These budgets are enforced in CI (Lighthouse CI) and
monitored in production (Vercel Analytics/Core Web Vitals).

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

- `next/image` with responsive `sizes`, AVIF/WebP, explicit dimensions (CLS).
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
