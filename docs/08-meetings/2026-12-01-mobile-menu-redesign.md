# 2026-12-01 — Mobile menu editorial index (UI/UX session)

**Attendees:** Bridge person, delivery team (UI/UX session).
**Workstream:** UI/UX polish only (`D-074`); scope limited to the mobile menu drawer and its
entrance token. Desktop header, footer, routes, data and commerce logic untouched (`D-076`).

## Brief

Rebuild the complete style and structure of the mobile menu into a premium, modern, balanced
experience under the locked Onusri theme. Keep every existing destination, the live category and
collection data, and the accessible open/close behaviour.

## Direction

The menu becomes a boutique **index** rather than a link sheet: the brand lockup leads, one
brass-ruled feature row carries the full range, categories read as numbered chapters, collections
sit as a compact 2×2 serif grid, and secondary navigation balances Discover / Help / Account under
shared chapter labels. The palette, type pairing, radii and motion stay within
`theme-instructions.md` / `design-language.md`; the signature move is the numbered category index
with brass-style rules and circular arrows.

## Changes

- `src/components/layout/mobile-menu.tsx`
  - Header: ONUSRI wordmark + `Axomiya gohona` subtitle linking home; round outlined close.
  - Shop: brass-ruled **Shop all jewellery** lead with circular arrow; numbered category rows
    (live `categories` prop) with full-width 44px+ tap rows.
  - Collections: 2×2 Cinzel tiles for the live picks + **All collections**.
  - More: Discover in two columns, Help and Account side by side; all existing links preserved.
  - Footer: quiet `Designed in Duliajan, Assam · Pan-India delivery` line.
  - Preserved: trigger, portal to `document.body`, dialog semantics, focus trap, ESC + focus
    return, body scroll lock, safe-area insets, `surface-hover` states, focus rings, 44px targets.
- `src/app/globals.css`: new `--animate-menu-in` token (200ms fade + 8px rise, motion-safe only;
  global reduced-motion rule still applies).

## Decisions

- `D-173` — mobile menu rebuilt as an editorial index; supersedes the structure/visual portion of
  `D-172` (2026-11-26 mobile menu refinement).

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 128/128 pass.
- `npm run build` — pass.
- Production screenshots at 360 / 390 / 768: no horizontal overflow; empty-data fallback renders
  the lead and All collections tile cleanly. Device feel pass (scroll, safe areas, back gesture)
  belongs with the bridge person.

## Action items

- [ ] Bridge: device pass at 360/390/430 and tablet portrait; confirm the new hierarchy feels right
  (owner: bridge).
- [ ] If approved as-is, no further UI work; future menu changes must keep the canonical pattern
  entry in `ui-guardrails.md` §4.
