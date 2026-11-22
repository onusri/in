# Meeting Notes — 2026-11-21 — Font & Derived Brand Assets

- **Date:** 2026-11-21
- **Type:** Brand font + asset production
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-056`, `D-057`; `docs/03-design/brand-assets.md`

---

## Font

- Client named the brand font: **Cinzel Decorative**.
- It is **free under SIL OFL** — so we can legally **self-host** it (no CDN, `D-047`).
- Usage: wordmark, hero, and **short** display headings; **Inter** for body/UI and longer headings
  (Cinzel Decorative is highly decorative and hurts long-form legibility).
- Supersedes `D-052` (Bodoni Moda) as the display font.

## Derived assets (can we create them?)

Yes — we can derive production assets from the supplied logo. Generated in `client/derived/`:

- **Icon crops/sizes:** `icon-96/180/192/512.png` from a 480×480 tight crop of the ornate icon.
- **Monogram favicon:** `monogram-16/32/48/96/180.png` — white "O" on olive, derived from the wordmark.
- **ICO:** valid 48×48 `favicon.ico` (regenerated after an initial malformed write).
- **OG image:** `og-image.png` 1200×630 with the lockup on olive.
- **PWA manifest:** `site.webmanifest` (theme `#151E0D`, background `#FAF7F0`).
- **Transparent wordmark variants** (earlier): `client/onusri-wordmark-{mono,olive,white}.svg`.

**Limits:** these are derived from a raster PNG (and an auto-traced SVG). A designer's **original
vector** will have cleaner curves. Derived assets are production-usable stopgaps.

## Decisions

| ID | Decision |
|---|---|
| `D-056` | Display font **Cinzel Decorative** (OFL, self-hosted); body Inter |
| `D-057` | Derived brand assets generated (wordmark variants, icon sizes, monogram favicons, ICO, OG, manifest) |

## Requests to client

- Original **vector** logo (wordmark + lockup + icon-only) from the designer.
- Product photography.
- Any brand guidelines (clear space, usage rules) if they exist.

## Action items

| # | Action | Owner |
|---|---|---|
| 1 | Self-host Cinzel Decorative + Inter with licences at Phase 1 | Developer |
| 2 | Copy derived assets into `public/brand/` + `app/` icons at Phase 1 | Developer |
| 3 | Replace derived icons if a designer vector arrives | Developer |
