# Meeting Notes — 2026-11-20 — Self-Hosted Local Fonts

- **Date:** 2026-11-20
- **Type:** Pre-code design/engineering directive
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-047`; `docs/03-design/design-language.md`; `docs/03-design/theme-instructions.md`

---

## Purpose

Record the requirement that typography must use **local font files**, not external/browser-dependent
font loading.

## Discussion

- Client directive: "we must use local text files for typography — not depending on browser."
- Interpreted as **self-hosted font files** (`.woff2`) served from our own origin, loaded via
  `next/font/local`.
- Agreed to **avoid**:
  - external font CDNs (Google Fonts CDN, Fontshare, Adobe Fonts runtime),
  - relying on system/browser fonts for the brand typefaces.
- Benefits: privacy (no third-party requests), reliability (no CDN outage), performance (control
  caching/preload), and brand consistency across devices.
- Licensing: brand fonts must include a licence permitting self-hosting; open-source (OFL) fonts for
  provisional use (Fraunces/Cormorant + Inter/DM Sans) are fine.

## Decision

| ID | Decision |
|---|---|
| `D-047` | Self-host all typography as local `.woff2` via `next/font/local`; no external font CDN |

## Implementation notes

- Fonts live in `src/fonts/` with their licence files; definitions in `lib/fonts.ts`.
- `next/font/local` with `display: 'swap'`, `preload`, variable weights where available.
- Subset to Latin; provide fallback metrics to avoid CLS.
- CSP: `font-src 'self'` — no external font sources.
- Performance budget: ≤ 2 families, ≤ 4 weights.

## Consequences

- Docs updated (design language, theme instructions, brand guidelines, tech stack, folder structure,
  performance, security, stack inventory, client overview).
- No external font dependency; better privacy/compliance.

## Action items

| # | Action | Owner |
|---|---|---|
| 1 | Include licensed font files (woff2 + licence) in brand kit | Client |
| 2 | Add `src/fonts/` + `lib/fonts.ts` at scaffold | Developer — Phase 1 |
| 3 | Verify no external font requests in CSP/network | Developer — Phase 1 |
