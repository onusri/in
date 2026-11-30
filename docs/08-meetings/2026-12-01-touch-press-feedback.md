# 2026-12-01 — Universal touch press feedback (UI/UX session)

**Attendees:** Bridge person, delivery team (UI/UX session).
**Workstream:** UI/UX polish (`D-074`/`D-076`); interaction states only. No routes, data, commerce
logic, colours or fonts changed.

## Brief

Buttons, links, product cards and other controls show a hover impression on desktop, but touch
devices gave no visible response. Fix it site-wide with one universal mechanism rather than
per-component handlers.

## Direction

Hover is a pointer-only state, so touch needs its own **pressed** state. The global layer applies a
quiet opacity dim to every control, a stronger dim to images inside controls (product and
collection cards), and a 98% scale that is skipped when the visitor asks for reduced motion. A
single passive `touchstart` listener unlocks `:active` on iOS Safari, which otherwise suppresses it.
`data-no-press` is the escape hatch for a component that supplies custom feedback.

## Changes

- `src/app/globals.css`
  - Touch/hybrid media block (`(hover: none), (any-pointer: coarse)`): `:active` opacity 75% on
    links, buttons, input buttons, `[role="button"]`, summaries and checkbox/radio labels; image
    brightness 90% inside controls.
  - Scale 98% in the same media block combined with `(prefers-reduced-motion: no-preference)`;
    reduced-motion users keep the opacity/image feedback without motion.
  - `data-no-press` opt-out; `-webkit-tap-highlight-color` kept transparent for these controls.
- `src/components/common/touch-feedback.tsx` — new client component with one passive document
  `touchstart` listener so iOS Safari applies `:active`; no visible output.
- `src/app/layout.tsx` — mounts `TouchFeedback` once in the root layout.

## Decisions

- `D-174` — universal touch press feedback; extends `D-076` interaction-state rules.

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 128/128 pass.
- `npm run build` — pass (one transient DB retry).
- Playwright mobile emulation at 390px: product link `opacity 0.75`; button `opacity 0.75` +
  `scale 0.98`; `summary` and checkbox label `opacity 0.75`; product image
  `brightness(0.9)`; pressed product image visibly scales inside its mat.
- Reduced motion: opacity/image feedback remains, `scale: none`.
- Desktop (1280px, fine pointer): active controls stay at `opacity 1`; hover is unchanged.

## Action items

- [ ] Bridge: device pass on iOS Safari and Android Chrome (press feel, scroll-cancel, checkbox rows)
  (owner: bridge).
