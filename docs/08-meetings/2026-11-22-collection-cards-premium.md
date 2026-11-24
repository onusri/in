# Meeting Notes — 2026-11-22 — Home Collection Cards Premium

- **Date:** 2026-11-22
- **Type:** UI/UX polish (`D-074`)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-119`; `UI-45`

---

## Brief

Refine the homepage “Shop the house” editorial collection cards into a more premium, image-focused
experience without changing content, links, images, the two-column layout or other sections.

## Changes

- **Cards:** equal heights with `min-h-80` (320), `sm:min-h-96` (384), `lg:min-h-110` (440);
  `h-full`, `rounded-lg` and the existing two-column `lg` grid; mobile stacks.
- **Image:** `object-cover object-center`, hover zoom reduced to **1.03**, 300ms `motion-safe`;
  the card's `overflow-hidden` prevents spill.
- **Overlay:** bottom gradient `from-brand/85 via-brand/30 to-transparent` — enough contrast for
  the text while keeping the photography visible above.
- **Typography:** 10px tracked uppercase label, Cinzel collection title, `text-sm` sans
  description with `sm:min-h-11` so both cards keep the same text-block height.
- **CTA:** underline removed; the CTA is now `Shop jewellery →` / `Shop bridal →` with a lucide
  arrow that nudges right on card hover/focus. It stays inside the single card link (no nested
  links); the entire card is clickable and has a visible focus ring.
- **Spacing:** label → title `mt-2`, title → description `mt-2`, description → CTA `mt-4`, with
  consistent `p-5 sm:p-6`.

## Not changed

- Images, copy/links, section heading, grid columns, other homepage sections, navigation or product
  data/functionality.

## Verification

- Desktop screenshot reviewed: equal cards, aligned labels/titles/CTAs, dark-enough lower overlay,
  serif titles, arrow CTAs, visible photography.
- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 67/67 pass.
- `npm run build` — pass.
