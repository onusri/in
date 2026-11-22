# Meeting Notes — 2026-11-22 — Header UI Audit

- **Date:** 2026-11-22
- **Type:** UI audit + polish (UI/UX workstream, `D-074`)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-095`; `D-076`; `UI-33`

---

## Bridge feedback

- Main nav text feels small.
- Right-side icon glyphs feel light/narrow.
- Header groups feel too widely/unevenly spaced.

## Audit findings

| Area | Finding | Verdict |
|---|---|---|
| Nav type | 14px with only “Shop” at medium; reads thin against the 28px wordmark | Real polish issue; moved to 16px medium |
| Nav layout | `justify-between` with unequal logo/icon widths left the nav ~30px left of container centre and gaps uneven | Real issue; 3-column grid at `lg+` centres the nav |
| Icons | 20px glyphs in compliant 44px cells looked light | Real issue; glyphs moved to 24px, targets stay 44px |
| Icon hover | `brass-soft/30` tint (same hue issue raised on the white button) | Real consistency issue; moved to `surface-hover` |
| Utility bar | 32px height, 11px labels | Intentional (`D-078`); unchanged |
| Content | Home/Our Story/Journal · announcement · Login/Register/Contact · Shop/Collections/Custom Design/Lookbook | Correct per `D-077`, `D-087`, `D-090`; no copy change |

## What changed

- `site-header.tsx`: nav `text-base font-medium`; row becomes
  `lg:grid lg:grid-cols-[1fr_auto_1fr]`; icons `justify-self-end`; 24px glyphs; `surface-hover`
  icon cells.
- `shop-menu.tsx`: “Shop” trigger matches the 16px medium nav.
- `header-search.tsx`: search trigger glyph 24px; close-cell hover `surface-hover`.
- `mobile-menu.tsx`: menu trigger/close glyphs 24px; hover `surface-hover`.
- Docs: `D-095`, `UI-33`, ui-inventory header, guardrail ledger, this note.

## Not changed

- IA/labels, utility-bar height/labels, announcement copy, 44px targets, wishlist `sm+`
  visibility, search-mode behaviour.
- No new tokens or features.

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 38/38 pass.
- `npm run build` — pass.
- Responsive check: 360 (mobile cluster fits), 1024 (`lg` grid), 1280 (centred nav).
