# Meeting Notes — 2026-11-22 — Hero Headline Rotation

- **Date:** 2026-11-22
- **Type:** UI/UX change — homepage hero
- **Attendees:** Bridge person (request), Developer (agent)
- **Related:** `D-089`; `D-039` (homepage composition); `D-076`/`D-083` (UI rules)

---

## Request

- The full headline is too long for the hero.
- Keep **“Assamese jewellery and Mekhela Sador, for ”** static.
- Cycle **“the festival.” / “the wedding.” / “the everyday.”** — one visible at a time, then repeat.
- Increase the text width on desktop so the H1 fits in **four lines maximum** and the subline uses
  fewer lines.

## Implementation

- New `components/common/rotating-phrase.tsx` (client): 3s interval, 200ms opacity crossfade,
  inline grid reserves the widest phrase; only the active phrase is visible.
- Hero H1: static prefix + rotating phrase; the **sr-only full sentence** is the accessible name.
  Under `prefers-reduced-motion`, the rotating grid hides and the same full sentence displays
  statically via `motion-reduce:not-sr-only`.
- Text block widened on desktop: hero container `sm:max-w-2xl lg:max-w-4xl`; subline
  `max-w-xl lg:max-w-2xl`.
- Mobile-first behaviour unchanged; copy remains the confirmed brand line.

## Verification

- CDP at 1280: H1 width 896px, **3 lines**, subline **2 lines**; height stable across all three
  phrases (no layout shift); loop order festival → wedding → everyday.
- 1024: H1 3 lines; 768: H1 3 lines, subline 3 lines.
- 360: H1 5 lines (long static prefix, expected), no horizontal overflow.
- Reduced motion: rotating grid `display: none`, full static sentence visible, H1 **4 lines**.
- `typecheck`, `lint`, `tests 38/38`, and `build` pass.

## Notes

- The grid intentionally reserves the longest phrase width, so line breaks stay stable between
  phrases.
- Crossfade keeps the transition under the 250ms motion budget.
