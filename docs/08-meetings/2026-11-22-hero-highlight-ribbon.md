# Meeting Notes — 2026-11-22 — Hero Highlight Ribbon

- **Date:** 2026-11-22
- **Type:** UI polish (UI/UX workstream, `D-074`)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-092`; `D-086`, `D-088`, `D-090`; `UI-32`

---

## Direction

- Add a **ribbon-styled single-line bar** attached to the **bottom edge of the hero**.
- The bar carries short, real highlights, e.g. free shipping above ₹1,999.
- Content must come from real settings/brand discussions — no invented values.

## Content (sources)

| Highlight | Source |
|---|---|
| Free shipping above {live threshold} | `commerce.freeShippingThresholdPaise` setting (default ₹1,999; `D-018`) |
| COD available across Assam & the Northeast | `cod.enabled` setting + `D-086` regional shipping + `D-024` COD |
| 7-day returns on ready-to-ship pieces | `D-023`; `shipping-returns` page |
| Designed in Duliajan, Assam | `D-090` brand/craft wording |

The free-shipping and COD lines are computed from settings at request time; if COD is switched
off in settings, that line disappears.

## What changed

- `src/app/(storefront)/page.tsx`: reads `commerce.freeShippingThresholdPaise` + `cod.enabled`;
  builds the highlight list with `formatInr()`; adds `HeroRibbon` inside the hero section
  (absolute, bottom edge); hero content bottom padding raised to clear the strip.
- Ribbon styling: `bg-surface` with `border-y border-brass-soft`, `shadow-sm`, uppercase
  `text-xs` with wide tracking, brass dot separators; one line only; horizontal scroll on narrow
  screens with hidden scrollbar; centred on `sm+`; no animation.
- Docs: `ui-inventory.md` (home), `ui-guardrails.md` canonical register, `ui-audit.md` `UI-32`,
  `site-copy.md` (home), decision `D-092`.

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 38/38 pass.
- Content renders one line at 360 (scrolls, no page overflow) and centres on desktop.

## Not changed

- Existing announcement band below the hero is untouched.
- Ribbon copy is not admin-editable yet; the shipping/COD values it shows already are. If the
  client wants to edit the four labels themselves, add a `content.heroHighlights` setting in a
  feature session (do not hardcode a second copy deck).

---

## Revision — marquee + icons (`D-093`)

- No horizontal scrollbar. The strip now slides continuously in a **seamless 50s linear loop**
  (four copies, `translateX(-25%)`).
- A **lucide icon starts each highlight**: `Truck` (free shipping), `Banknote` (COD),
  `RotateCcw` (7-day returns), `MapPin` (Designed in Duliajan). Icons use `text-brass`, 16px,
  decorative (`aria-hidden`).
- The strip **pauses on hover and on keyboard focus**; the group is focusable for keyboard users.
- `prefers-reduced-motion`: animation off, only the first copy shown, horizontal scroll enabled
  (accessible fallback). Duplicate copies are `aria-hidden`.
- Documented as an explicit motion exception in `ui-guardrails.md` §3 and `design-language.md` §8.
- Verification: typecheck, lint, tests 38/38, build pass; no page overflow.

---

## Revision 2 — olive band (`D-094`)

- Bridge direction: **no white background** on the ribbon; it must be theme-centric and distinct
  from white.
- Ribbon now uses **`bg-brand` (olive)** with **`text-on-brand`**, **`text-brass-soft` icons**, and
  **`bg-brass-soft/70` separators**, with a `border-brass-soft/40` hairline.
- Contrast: on-brand `#FAF7F0` on olive `#151E0D` is AA/AAA for small text; brass-soft icons are
  decorative and also high-contrast.
- No change to copy, marquee timing, pause behaviour, or reduced-motion fallback.
