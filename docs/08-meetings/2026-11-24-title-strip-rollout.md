# Meeting Notes — 2026-11-24 — Title Strip Rollout

- **Date:** 2026-11-24
- **Type:** UI consistency (extension of `D-125`/`D-126`; authorized by bridge)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-136`; `D-125`; `D-126`

---

## Direction

The shop/catalog hero update (quiet title strip) should apply to other common pages —
Bag and the Collections index still show the old label + display-title + isolated
count headers.

## Implemented

- Bag (populated): breadcrumb + `CatalogTitleBar` (`Your bag` + live piece count);
  header ghost link relocated into the order summary as Continue shopping.
- Bag (empty): same breadcrumb + strip (`0 pieces`); centred message steps down to h2
  (single h1 preserved).
- Collections index: breadcrumb + strip (`The Onusri edit` + collection count);
  existing standfirst kept as a lede below the strip.
- Cart + collections loading skeletons updated to the new headers.
- Deliberately untouched: about/contact/custom-design splits, checkout flow page —
  the strip is the listing/index pattern, not a global header.

## Verification

- `npm run typecheck` — pass. `npm run lint` — pass.
- `/cart` and `/collections` → 200; strip, breadcrumb, and counts verified in HTML.
  Populated-bag summary link verified statically (dev bag is empty).

## Docs updated (same session)

- Decision log: `D-136` (CONFIRMED; scope extension of `D-125`/`D-126`).
- `03-design/ui-inventory.md`: Bag section + PLP header line.
- `03-design/ui-audit.md`: verification entry.

## Open questions

None.

---

## Revision — contact header spans full width (same day)

- **Trigger:** bridge review — contact's `max-w-2xl` header block left a small blank
  area on the right, mismatching the card grid width; checkout's full-width header
  wins the comparison.
- **Fix:** header label + title now span the container; only the description paragraph
  keeps `max-w-2xl` (prose measure). Rule: header chrome aligns to section width;
  only body copy gets a measure cap.
