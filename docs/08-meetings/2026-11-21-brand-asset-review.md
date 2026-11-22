# Meeting Notes — 2026-11-21 — Brand Asset Review (Logo)

- **Date:** 2026-11-21
- **Type:** Brand asset review / design decision
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-050`, `D-051`, `D-052`; `docs/03-design/brand-guidelines.md`

---

## Purpose

Review the client-supplied logo assets and align the design system with them.

## Assets received

- `client/Onusri-logo.png` — white all-caps **Didone serif** wordmark, transparent background.
- `client/Onusri.png` — full lockup: ornate icon (gold glitter, red ring, Kundan necklace) + white
  wordmark on dark olive.

## Observations

- The wordmark confirms the serif-display direction and is a **Didone** (higher contrast than the
  earlier provisional Fraunces/Cormorant).
- Dark olive background confirms olive as the brand ground; red ring confirms the red accent.
- **Gold is central to the logo** (glitter + necklace), justifying a restrained brass UI accent.
- The ornate icon will not read at favicon sizes; a simplified small-size mark is required.
- The current wordmark is white; a dark/olive wordmark is needed for light backgrounds.

## Decisions

| ID | Decision |
|---|---|
| `D-050` | Logo received; request SVG variants, dark wordmark, icon-only/favicon, font licence |
| `D-051` | Add restrained brass accent (`#B08D57`, soft `#D9C39A`) for fine details only |
| `D-052` | Display font **Bodoni Moda** (Didone) to match the wordmark; body Inter/DM Sans |

## Consequences

- `brand-guidelines.md` updated with the received assets, brass scale, and Bodoni Moda.
- `design-language.md` and `theme-instructions.md` add brass tokens and Bodoni Moda.
- No component rework; tokens remain the implementation path.

## Requests to client

| # | Request | Why |
|---|---|---|
| 1 | SVG logo (wordmark, lockup, icon-only) | Crisp scaling, favicon |
| 2 | Dark/olive wordmark variant | Light, airy header on bone |
| 3 | Simplified favicon/small icon | Ornate detail unreadable at 32px |
| 4 | Wordmark font name + web licence (or approve Bodoni Moda) | Self-hosted fonts (`D-047`) |
| 5 | Monochrome/reversed lockups + OG image | Social/OG, print |
