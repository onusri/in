# Meeting Notes — 2026-11-24 — Home Testimonials

- **Date:** 2026-11-24
- **Type:** Feature build (new home chapter; authorized by bridge)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-134`; `C-36` (genuine reviews); `Q-014` (moderation deferred); `D-116` (chapter numbering)

---

## Direction

Add a "what customers say / happy customers" slideshow to home — beautiful, modern,
with demo images, text, and names. Download suitable free images; do not reuse store
images.

## Images

Downloaded to `public/images/testimonials/` (Pexels License — free commercial use,
no hotlinking; credited in code):
- `pexels-14062404.jpg` (~170KB) — bridal gold jewellery + red roses — Ravi Roshan
- `pexels-8489647.jpg` (~125KB) — smiling festive jewellery + henna — Thirdman
- `pexels-37538354.jpg` (~140KB) — silver statement jewellery — Sunannya Das
- `pexels-38344607.jpg` (~155KB) — spare, held back (documentary tone, wrong register
  for "happy customers"); kept as a future spare, not rendered.

All four verified visually (faces, jewellery context, portrait orientation).

## Implemented

- `components/common/testimonial-carousel.tsx`: snap track 3/2/1 with next-card
  preview on mobile, arrows, progress bar, `01 / 03` counter, no autoplay,
  reduced-motion respected; cards carry avatar, brass stars, quote, name + edit.
- Home chapter 05 between brand story (04) and bespoke; bespoke → 06, lookbook → 07;
  inventory chapter range updated to `01–07`.
- Demo quotes/names/details flagged `DEMO` in code; `C-36` logged for genuine reviews
  with photo consent (publishing invented reviews as real would breach CCPA rules).
- Drive-by fix: stale "The Kesaxun bride" home carousel caption → "The bridal edit"
  (`D-121` compliance, one line, same file).

## Verification

- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 85/85 pass.
- `npm run build` — pass. `/` → 200: section, all 3 photos, 05 numbering verified.
- Visual sign-off belongs with the bridge person's browser review.

## Docs updated (same session)

- Decision log: `D-134` (CONFIRMED).
- `03-design/ui-inventory.md`: sections order + chapter range.
- `03-design/ui-guardrails.md`: testimonial carousel pattern.
- `03-design/ui-audit.md`: verification entry.
- `06-project/client-dependencies.md`: `C-36`.

## Action items

| Action | Owner | Due |
|---|---|---|
| Visual sign-off (desktop/mobile carousel feel) | Bridge person | Next review |
| Supply genuine reviews + photo consent (`C-36`) | Client | M5 |

## Open questions

None (`Q-014` moderation stays deferred post-v1 by prior decision).
