# Meeting Notes — 2026-11-22 — Hero Text Width

- **Date:** 2026-11-22
- **Type:** UI polish (`D-074`)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-111`; `D-089` (width portion superseded); `UI-40`

---

## Direction

The hero H1 is now shorter, so the old desktop width (`max-w-4xl`) left the text sparse. Revert
the hero text area to roughly **half the desktop container**.

## Change

- `app/(storefront)/page.tsx`: hero block is now `sm:max-w-2xl` at all desktop sizes; the old
  `lg:max-w-4xl` override is removed.
- Subline is capped at `max-w-xl` (remove the `lg:max-w-2xl` widening).
- No copy, CTA, rotation, ribbon or imagery changes.

## Result

- At 1920×1080 the text block sits at ~52% of the 1280 container (672px max).
- The shorter H1 wraps to two lines; the body keeps a comfortable measure.
- Visual check via headless screenshot at 1920×1080.

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 67/67 pass in the current tree.
- `npm run build` — pass.
