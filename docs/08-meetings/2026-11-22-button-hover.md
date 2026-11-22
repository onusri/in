# Meeting Notes — 2026-11-22 — Secondary Button Hover

- **Date:** 2026-11-22
- **Type:** UI polish (UI/UX workstream, `D-074`)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-091`; `D-076`; `UI-31`

---

## Direction

- The storefront has two button treatments: red (primary) and white (secondary/outline).
- The red button's hover is correct: it darkens within its own red family.
- The white button's hover added a brass tint (`brass-soft/20`) that read **green** and felt
  unrelated to the button's colour. Hover must follow the red button's logic: darken the same
  family, do not shift hue.

## What changed

- Added semantic token **`--color-surface-hover: #F3EFE6`** (warm ivory) in `src/app/globals.css`.
- `Button` secondary variant: `hover:bg-surface-hover active:bg-surface-hover` (was
  `hover:bg-brass-soft/20 active:bg-brass-soft/30`).
- `src/app/error.tsx`: "Back home" link now uses `buttonVariants({ variant: "secondary" })`
  instead of one-off white-button styling, so it gets the same hover.
- Docs: token table (`theme-instructions.md`), regression ledger (`ui-guardrails.md`), audit row
  `UI-31` (`ui-audit.md`), and `D-091`.

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- Secondary buttons now go white → warm ivory on hover; no hue shift; ink text contrast remains
  high; border and focus ring unchanged.

## Not changed

- Primary/danger/ghost variants are untouched.
- Ghost buttons still use a brass-soft hover tint; flag if the same correction is wanted there.
