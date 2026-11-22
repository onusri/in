# Meeting Notes — 2026-11-22 — Header Utility Bar

- **Date:** 2026-11-22
- **Type:** UI/UX change (header navigation)
- **Attendees:** Bridge person (request), Developer (agent)
- **Related:** `D-077`; `D-038` (nav IA), `D-066` (OTP-first auth), `D-074`/`D-076` (UI workstream + guardrails)

---

## Request

Add a simple utility navigation to the top brand bar:

- **Left:** Home · About · Blog
- **Right:** Login · Register · Contact
- Keep the shipping/COD note in the middle.
- Reduce the number of items in the main header navigation.

## Decision

`D-077` — header utility bar added; main nav trimmed to **Shop, Collections, Custom Design,
Lookbook**. The shipping/COD note stays centered on `md+`.

## Implementation

- New `components/layout/top-bar.tsx`; 44px targets, semantic `on-brand` tokens.
- Left: Home / About / Blog. Right: Login / Register / Contact.
- Register links to `/signup`, which redirects into the shared OTP flow (`D-066`).
- Signed-in state replaces Login/Register with **My account** (the header account icon remains).
- Responsive: About/Blog/Register hidden below `sm`; center note hidden below `md`; mobile keeps
  Home, Login, Contact at the corners and the full nav in the mobile menu.
- Header is now 109px tall (44px utility bar + 64px main row); PDP size-guide scroll offset raised
  to `scroll-mt-32`.
- Main nav trimmed (Blog/About/Contact moved to the utility bar); Shop dropdown and mobile menu
  unchanged.

## Verification

- CDP at 320/360/390/768/1024/1280: no horizontal overflow; links appear at the intended
  breakpoints; main nav reads Shop / Collections / Custom Design / Lookbook; header 109px.
- Screenshots reviewed at 360/768/1280.
- `typecheck`, `lint`, `tests 38/38`, and `build` pass.

## Follow-ups

- None blocking. If the client wants About/Blog/Register on mobile too, expose them in the mobile
  menu rather than shrinking targets below 44px.

---

## Refinement (same session) — height & hover

**Direction:** do not increase the top bar height; add a hover background to the nav links with
no radius and no top/bottom padding/margin.

- Bar restored to the original **32px** (`h-8`), header total **97px**.
- Links are full-height (`h-full`) with horizontal padding only; hover uses `brand-hover` and
  full `on-brand` text; **no radius, no vertical padding/margin**.
- Logged as `D-078`; this is a documented **exception to the 44px target rule** for this bar, so
  future sessions do not “fix” it back.
- Verified via CDP at 320/360/768/1280: bar 32px, link height 32px, padding/margin 0, radius 0,
  hover background `#1D2913`, no overflow.
