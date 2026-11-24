# Meeting Notes — 2026-11-22 — Header Logo Lockup

- **Date:** 2026-11-22
- **Type:** UI polish (`D-074`)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-112`; `UI-39`

---

## Direction

- Add **“Axomiya gohona”** under the header wordmark.
- Small and quiet — not a second headline.
- Centred with the logo; if possible, the line should run the same width as the wordmark.

## Implementation

- `site-header.tsx`: the logo link wraps an inline lockup (`flex w-fit flex-col items-center`).
- Subtitle: `text-[10px]`, `font-medium`, uppercase, `text-muted`, tight leading; responsive
  tracking (`0.18em`, `sm:0.3em`) so it spans the logo without crowding the mobile header.
- The lockup is `justify-self-start` at `lg` so the wordmark stays aligned with the header's left
  edge; the subtitle is centred under it and its block width matches the wordmark.
- The home-link accessible name is now `Onusri — Axomiya gohona, home`.

## Rationale

- The logo already carries the brand; the descriptor gives first-time visitors the category without
  competing with the nav or the CTA.
- Muted text keeps the balance ratio: the wordmark leads, the descriptor supports.

## Verification

- Headless screenshot at 1920×1080: subtitle sits centred under ONUSRI, roughly the same width,
  and the lockup remains left-aligned with the utility bar.
- `typecheck`, `lint`, `tests (67/67 in the current tree)`, `build` — pass after the header change.
- Checked 360 / sm / lg breakpoints in markup: wrapper width follows the wordmark; the subtitle never
  forces the header to overflow.
