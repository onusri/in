# Meeting Notes — 2026-11-24 — Lookbook Redesign

- **Date:** 2026-11-24
- **Type:** UI redesign (existing brand system; authorized by bridge)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-132`; `D-103` (jewellery-only range); `D-081` (brand docs over skill anchors); `C-09` (client photography); `UI-53`

---

## Direction

Redesign 100% of the lookbook page. First gather as many demo and best-fit images as
possible.

## Image audit (the honest maximum)

Local `public/images` holds 14 files. Best-fit for an Assamese jewellery lookbook: **9**
(5 lookbook + 4 product shots), of which 3 had never been shown (`earrings-market.jpg`,
`bangle-gold-single.jpg`, `necklace-kundan-set.jpg`). Excluded: 5 lehenga/outfit files —
reintroducing them would violate the jewellery-only range (`D-103`). No stock downloads:
wrong craft, licence risk, and client photography (`C-09`) is the real path to more.
Bridge approved building with the 9 local photos.

## Design (frontend-design skill, brand-locked per `D-081`)

- **Anchor:** inherited Heirloom Modern / Quiet Gallery — the brand is locked, so no new
  anchor is chosen. The lookbook reads as the magazine the products deserve.
- **Differentiator:** spread rhythm — alternating cinematic wide and intimate portrait
  spreads with serif pull-captions in one continuous editorial flow, cover to CTA.
- **System:** bone + olive + brass tokens; Cinzel display, Inter body; hairlines;
  bottom-gradient covers (collection-card precedent `D-119`); no new colours/fonts.
- **Content discipline:** every caption describes what is visible; craft notes reuse
  approved claims (Dhulbiri/Golpota, henna, Duliajan); the honest growth note stays
  ("More chapters arrive with the client's photography"); real routes only
  (`/shop`, `/collections/bridal`, `/custom-design`).

## Implemented

- Cover: client v2 hero, cinematic crop, gradient, overlaid serif title (server-rendered,
  priority LCP).
- Spreads (`lookbook-gallery.tsx`, client): Up-close wide → Details 3-up → Worn-beyond-
  the-wedding duo → Quiet pieces duo; chapter labels without numbers (`D-116`); figures
  open the shared product lightbox with focus return.
- Olive craft-notes band (Layers/Sparkles/MapPin) + shop-the-edit CTA band.
- SEO: title "Lookbook", kept description + canonical; URL unchanged (no sitemap change).

## Verification

- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 85/85 pass.
- `npm run build` — pass. `/lookbook` → 200: cover, all 9 images, chapters, craft band,
  CTAs, and lightbox triggers verified in HTML.
- Visual sign-off belongs with the bridge person's browser review (all viewports).

## Docs updated (same session)

- Decision log: `D-132` (CONFIRMED).
- `03-design/ui-inventory.md`: Content/lookbook section rewritten.
- `03-design/ui-guardrails.md`: lookbook page spreads registered; carousel row preserved.
- `03-design/ui-audit.md`: `UI-53` DONE + verification entry.

## Action items

| Action | Owner | Due |
|---|---|---|
| Visual sign-off at desktop/tablet/mobile + lightbox pass | Bridge person | Next review |
| Supply client photography (`C-09`) for further chapters | Client | When ready |

## Open questions

None.

---

## Revision — closing CTA centred (same day)

- **Trigger:** bridge review — the left-aligned `max-w-2xl` closing read as a
  half-screen section with dead space on the right. That narrow-column treatment only
  fits pages with a balancing right-side image (`/custom-design`, `/about` splits).
- **Fix:** closing CTA is now centred (`max-w-3xl text-center`, home-newsletter rhythm);
  no layout change anywhere else. Narrow intro headers above full-width content
  (collections, contact) and the PDP buy panel (balanced by the gallery) stay as-is —
  they are not half-empty sections.
