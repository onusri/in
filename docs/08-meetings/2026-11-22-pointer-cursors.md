# Meeting Notes — 2026-11-22 — Interactive Cursor

- **Date:** 2026-11-22
- **Type:** UI bug fix (`D-074`)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-102`; `UI-38`

---

## Report

Enabled controls — quick view, wishlist, search, the Shop nav trigger and others — kept the
default arrow cursor over the button/link.

## Root cause

Tailwind CSS v4 preflight no longer applies `cursor: pointer` to native buttons. Buttons rendered
by the component library and custom `<button>` controls therefore fell back to the browser
default. Anchors with `href` normally show a pointer; the reported “links” were button-styled
controls (Shop is a `<button>`).

## Fix

Added one base rule in `src/app/globals.css`:

- `a[href]`, enabled `button`, `[role="button"]`, `input[type="button|reset|submit"]` get
  `cursor: pointer`;
- `[aria-disabled="true"]` and `:disabled` are excluded.

No per-component patches; all current and future buttons inherit the behaviour.

## Verification

- Headless Chrome computed cursors on `/shop/rings`: Shop nav, search, wishlist heart, quick view,
  product link and card action all return `pointer`.
- `npm run typecheck`, `npm run lint`, `npm test` (47/47), `npm run build` — pass.
