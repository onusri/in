# Meeting Notes — 2026-11-24 — Header Lockup Review

- **Date:** 2026-11-24
- **Type:** Design review (no change — `D-112` stands)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-112`; `D-044`/`D-114` (Heirloom Modern / Quiet Gallery); `D-019` (provisional kit)

---

## Reference

JoyAlukkas masthead: full-colour emblem left of the wordmark, tagline under the
wordmark. Works inside a maximalist red/gold mass-retail system.

## Findings

- `public/icons/icon-192.png` / `icon-512.png` is the PWA app icon (wired in
  `site.webmanifest`): circular red-ringed badge with gold glitter and a necklace
  motif. Built for 48px+ homescreen display.
- As a header mark it fails three ways: (1) jewellery/glitter detail turns to mud at
  32–40px; (2) a full-colour red/gold/green badge breaks Quiet Gallery restraint and
  becomes the loudest element in a minimal header; (3) rounded-square app-icon shape
  clashes with the serif masthead register.
- The white O monogram is masthead-grade art but reversed for olive surfaces; mounting
  it on bone would need an olive chip — a new treatment of provisional art ahead of the
  final brand kit (`D-019`).
- Current `D-112` lockup (wordmark + width-matched `Axomiya gohona` descriptor, quiet
  and typographic) is the right register for the house. No change made.

## Follow-up offered (not applied)

Wire `/icons/icon-192.png` as `apple-touch-icon` so iOS install/share sheets use the
badge — the manifest already covers Android/standalone.

## Action items

| Action | Owner | Due |
|---|---|---|
| Decide on apple-touch-icon wiring | Bridge person | Next review |

## Open questions

None.
