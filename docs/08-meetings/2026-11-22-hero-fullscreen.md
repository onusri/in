# Meeting Notes — 2026-11-22 — Hero Image + Desktop Full Cover

- **Date:** 2026-11-22
- **Type:** UI polish (`D-074`)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-113`; `D-104`; `UI-41`

---

## Direction

- Replace the home hero image with the supplied wide crop.
- On desktop, the hero **and** ribbon should cover the viewport below the header.
- Keep the section on the brand treatment (`bg-brand text-on-brand`).

## Change

- New asset: `public/images/lookbook/hero-assamese-bridal-v2.webp` (2400×1018, 219KB,
  client-supplied white/gold festive hero). The previous wide WebP was replaced because its path had
  already been served; the versioned filename avoids the cache. The original JPEG stays in the repo
  for the lookbook/category tiles.
- Hero `<Image>` uses the v2 WebP with a matching alt; OG/Twitter metadata also use it.
- Section: `bg-brand text-on-brand`; desktop `lg:min-h-[calc(100svh-6rem)]` so the hero + ribbon
  fill the space under the 6rem header. Desktop content is vertically centered and stays
  left-aligned (`lg:items-center`); mobile keeps the bottom alignment and `min-h-[68vh]`.
- Brand gradient softened (`from-brand/85 via-brand/45 to-brand/10`) because the supplied image
  already carries a dark left field and mandala.
- Ribbon remains pinned at the hero bottom.

## Verification

- Desktop screenshot at 1920×1080: hero + ribbon fill the viewport below the header; the text sits
  over the dark left field and the subject stays on the right.
- Mobile crop checked from the same asset (centred cover): hand/jewellery right, dark left for the
  text.
- `npm run typecheck`, `npm run lint`, `npm test` (67/67), `npm run build` — pass.
