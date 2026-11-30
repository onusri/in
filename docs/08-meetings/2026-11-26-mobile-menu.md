# 2026-11-26 — Mobile menu refinement (UI/UX session)

**Attendees:** Bridge person, delivery team (UI/UX session).
**Workstream:** UI/UX polish only (`D-074`); drawer component strictly scoped — desktop header, footer, and global styles untouched (`D-076`).

## Brief

Refine `mobile-menu.tsx` into an editorial, premium drawer. Hard constraints: finalized palette/typography, all existing destinations preserved with identical URLs, open/close + a11y behaviour intact.

## Changes (`src/components/layout/mobile-menu.tsx` only)

- Sections: Jewellery and Collections stay two-column (live `categories`/`collections` props; `Shop all jewellery` → `/shop` and `All collections` → `/collections` anchors kept); Explore (Custom Design, Lookbook, Journal, Our Story), Support (Support, Contact), and Account (Account, Wishlist) as single-column groups under one `border-t` divider.
- Header: fixed `h-16` row, `px-5`, notch-aware top inset; logo and close behaviour unchanged; close keeps its 44px target.
- Interactions: `surface-hover` tap/pressed states, `transition-colors`, full-width link highlights, `motion-safe:animate-drawer-in` entrance (existing token), smooth independent scrolling with `overscroll-contain` and bottom notch inset.
- Accessibility: focus-visible rings on trigger, close, and every link; dialog semantics, focus trap, ESC-to-close with focus return, and body scroll lock all preserved.

## Verification

- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 128/128 pass. `npm run build` — pass.
- Device/browser pass (open/close, scrolling, safe-area, back behaviour) belongs with the bridge person.

## Action items

- [ ] Bridge: device pass at 360/390/430 widths (owner: bridge).
