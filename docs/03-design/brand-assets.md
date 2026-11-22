# Brand Assets Inventory

**Status:** LIVING
**Last updated:** 2026-11-22

What we've received, what we derived, where it lives, and what's still needed.

## Received

| Asset | File | Format | Notes |
|---|---|---|---|
| Wordmark PNG | `client/Onusri-logo.png` | PNG, 1231×237 | White wordmark (opaque olive bg) |
| Wordmark SVG | `client/Onusri-logo.svg` | SVG, 1231×237, 10KB | **Auto-traced** (VTracer); includes olive background (`D-055`) |
| Wordmark variants | `client/onusri-wordmark-{mono,olive,white}.svg` | SVG | Transparent, `viewBox`, single fill; mono = `currentColor` |
| Lockup | `client/Onusri.png` | PNG, 1800×600 | Icon + wordmark on dark olive |
| Favicon (ICO) | `client/favicon/favicon.ico` | ICO | Ornate icon; usable |
| Favicon set (client) | `client/favicon/` | 96 PNG, SVG, apple-touch 180, manifest 192/512, webmanifest | Complete set; `favicon.svg` is raster-wrapped (don't ship); generic manifest replaced by ours |
| Font | **Cinzel Decorative** | SIL OFL | Client brand font (`D-056`); self-host (`D-047`) |
| Hero image | `public/images/lookbook/hero-assamese-bridal.jpg` | JPEG | Client-supplied (Gemini-generated) bridal hero, supplied 2026-11-22; not product photography |

## Derived production assets (`client/derived/`)

| File | Purpose |
|---|---|
| `icon-source.png` (480×480) | Tight crop of the ornate icon |
| `monogram-o-source.png` (238×200) | "O" cropped from the wordmark |
| `icon-96.png`, `icon-180.png`, `icon-192.png`, `icon-512.png` | App/PWA icons (ornate) |
| `monogram-16/32/48/96/180.png` | Simplified favicon / touch (white O on olive) |
| `favicon.ico` | Valid 48×48 ICO from the monogram |
| `og-image.png` (1200×630) | Social/OG image with the lockup |
| `site.webmanifest` | PWA manifest (icons/theme/background) |

## Needed

| Asset | Why | Priority |
|---|---|---|
| Designer original vector wordmark | Cleaner curves than the auto-trace (`D-055`) | Medium |
| SVG lockup + icon-only | Header, social, print | High |
| Dedicated favicon vector (monogram) | Crisp small-size; current monogram is raster | Medium |
| Product photography | Catalogue / launch | High |

## Notes

- Derived assets are **production-usable stopgaps**, generated from the supplied logo; a designer's
  original vector will be cleaner.
- Never upscale PNGs; prefer SVG. Do not ship the raster-wrapped `favicon.svg`.
- Assets are in place: `public/brand/`, `public/icons/`, and `src/app/` (favicon, apple-icon, opengraph).
- Fonts live in `src/fonts/` with the OFL licences (Cinzel Decorative + Inter).
