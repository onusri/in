# Meeting Notes — 2026-11-20 — Brand Colours (Olive & Red)

- **Date:** 2026-11-20
- **Type:** Brand update / design decision
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-049`; `docs/03-design/brand-guidelines.md`; `docs/03-design/design-language.md`

---

## Purpose

Apply the client's new banner colours and derive a modern, accessible palette — using red in its
best variant, not as a flat/generic red.

## Inputs from client

- `#151E0D` — very dark olive / near-black green.
- `#ED090C` — vivid red (used in banners).

## Discussion

- Raw `#ED090C` is highly saturated and borderline for text contrast (~4.5:1 on white), so it should
  not be the everyday action colour.
- Derived a **red scale** with a **refined deep red `#B90D16`** for buttons/links (AA with white),
  reserving the client's bright red for **sale/highlight** moments.
- Derived an **olive scale** from `#151E0D`; olive becomes the grounding **brand/identity** colour
  (nav, footer, strong text), replacing the earlier maroon/gold provisional palette.
- Warm **bone** neutral (`#FAF7F0`) keeps the premium, editorial feel and balances the dark olive.
- Usage ratio **60/30/10** (bone/olive/red); red is action/emphasis only, never large fills or body text.
- Typography direction (serif + sans) and editorial density remain unchanged.

## Decision

| ID | Decision |
|---|---|
| `D-049` | Palette: olive `#151E0D` (brand) + refined red `#B90D16` (action) + bright red `#ED090C` (highlight), with derived scales and bone neutrals |

## Consequences

- `brand-guidelines.md`, `design-language.md`, `theme-instructions.md` updated with semantic tokens
  and primitive scales.
- Components continue to use semantic tokens only; no rework.
- Contrast must be re-verified on implementation (especially bright red on white).

## Action items

| # | Action | Owner |
|---|---|---|
| 1 | Confirm final brand kit (logo, fonts, photography) | Client |
| 2 | Verify AA contrast in built components | Developer — Phase 1 |
| 3 | Provide any additional brand colours/usage notes | Client |
