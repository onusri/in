# Meeting Notes — 2026-11-22 — Modern UI Direction (Exploration)

- **Date:** 2026-11-22
- **Type:** Design exploration — **no build**
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-044`/`D-049`/`D-051`/`D-056` (brand), `D-076` (guardrails), `D-081` (frontend-design skill)
- **Status:** CONFIRMED — **A+ applied site-wide** (`D-116`): Quiet Gallery system + one Modern
  Heirloom moment. The preview was approved, ported into the live Home, and removed.

---

## Selected plan (`D-114` → rollout `D-116`)

- **System:** small chapter labels in section eyebrows, brass hairlines, one brand-mark motif,
  quiet motion, photography-led; no new palette or type.
- **The single B moment:** the Home brand story is a full-bleed dark olive chapter — edge-to-edge
  image on one side, copy on the other, a large low-opacity chapter index, brass hairline, and the
  monogram watermark behind the copy. This is the only expressive section.
- **Rollout:** live on Home and the storefront labels/pages; admin untouched.
- **Motif:** the client’s simple monogram used as the watermark; a fine-line Assamese motif can
  replace it later if the client supplies a vector.
- **Cards:** quiet action rail retained; aligned to the system; no new features.
- **Not this:** gold gradients, glass, new fonts/colours, large indices on every section, patterns
  site-wide, extra marquees.

## Temporary preview

Built at `/design-preview` (`noindex`) for approval, then **removed** after the bridge approved and
the system was ported into the live Home and the storefront pages (`D-116`).

## Density rule + first look (`D-115`)

Bridge rule: **no dead space**; an ecommerce page must gently pull the user to the products.

- **Numbering:** `01–07` is coherent and reads like a catalogue. Recommendation: keep 01–06 and
  drop the `07` from “Stay close” — it is a closing utility, not a chapter.
- **Working:** the dark story chapter is strong; the `04` index + monogram watermark feel premium;
  the chapter labels and ruled Bespoke band give the system without decoration.
- **Not yet compliant:** the preview still uses the old airy rhythm — `space-y-20` (80px) between
  chapters, `mt-8` under headings, `py-20` in the story, `py-10` in Bespoke, and a full-screen
  hero. Air is fine; blank bands between products are not.
- **Density pass (applied `D-115`):** chapters now use 56px gaps (`space-y-14`), headings `mt-3`,
  story `py-14/16`, Bespoke `py-8`, footer `mt-12`; the full-bleed hero/imagery remains content.



---

## Brief

The site has the right ingredients but should feel more advanced and modern — minimal, not
decorative; beautiful, not generic. The example of “golden minimal graphics on off-white” is a
starting thought, not a mandate.

## Diagnosis

The current language is already strong: bone + olive + red + brass, Cinzel/Inter, editorial
spacing, full-bleed hero, quiet product cards, a real quick view. What reads less “advanced” is not
a missing effect; it is **rhythm** — the home alternates between gallery-like moments and standard
e-commerce blocks, and decoration is inconsistent. A re-theme would be wrong. The opportunity is a
**system edit**: fewer elements, stronger composition, one signature motif, quieter motion.

## Direction (recommended): “The Quiet Gallery”

Keep the locked Heirloom Modern brand (`D-081`); make it feel like a private jewellery catalogue /
gallery rather than a store theme.

1. **One motif, used twice.** Derive a single fine-line Assamese motif from the Kesaxun crescent,
   jaapi weave, and golpota circle. Use it as a large, low-opacity watermark (brass ~6–8% on bone;
   bone ~4% on olive) behind the brand-story section and in the footer — not as a site-wide pattern.
   Add a tiny brass seal before section eyebrows. This is the “minimal graphics” idea with intent.
2. **Editorial chapter system.** Sections become numbered chapters (`01 — The edit`, `02 — The
   house`), separated by hairlines and generous space. Use an asymmetric 7/5 or 8/4 grid for story
   and lookbook sections; let one full-bleed image break the page. Fewer boxes; more rules.
3. **Typography confidence.** Keep two families; use Cinzel only for page/section openings and
   collection names. Set more of the UI in Inter (product names already are), with small tracked
   meta. Reduce competing heading levels; let one display line lead each fold.
4. **Tactile surfaces.** Bone/surface layering, brass hairlines, one dark olive “chapter” band.
   No glass, no gradient blobs, no gold foil. Red stays for actions only. Product cards remain
   image-first with the quiet action rail.
5. **Quiet motion.** One language: 200–250ms ease-out, image crossfade/scale ≤1.03, underline
   reveals, sticky PDP, and view transitions between PLP/PDP. No extra marquees; the hero ribbon
   remains the one exception.
6. **Photography as the luxury.** The biggest “advanced” signal is consistent real photography:
   one crop language, warm-neutral backgrounds, macro details. Design can frame it; it cannot
   replace it. Placeholder/AI hero images will always cap the premium feel.

## Alternatives

| Direction | What it is | Risk | Verdict |
|---|---|---|---|
| **A. Quiet Gallery** | Editorial rules, chapter numbers, one motif, quiet motion | Low — evolves the current system | **Recommended** |
| **B. Modern Heirloom** | Bolder display moments, asymmetric grids, a dark olive chapter band, large index numbers | Medium — could tip into “designed” rather than “luxury” | Use selectively with A |
| **C. Jaapi Line** | Motif-led, more graphic patterns and decorative rules | High — decoration competes with the jewellery | Avoid site-wide |

## Concrete first moves (when approved)

- Home: chapter eyebrows + a 7/5 story layout + one watermark motif; keep the hero full-bleed and
  the ribbon.
- Cards/PLP: keep the quiet rail; add a hairline hover/underline detail and consistent image crops.
- PDP: a sticky gallery rail and chapter-style accordion; no new features.
- Footer: one large lockup + the motif watermark at low opacity.

## Not this

- Gold gradients, foil textures, glassmorphism, floating blobs, generic “luxury” serif overload.
- Multiple patterns, multiple fonts, oversized rounded cards, shadows everywhere.
- Animation without a reduced-motion path, or decoration over the jewellery.

## Open questions

1. Which direction: **A**, **A + one B moment**, or an exploration of C?
2. Scope: home + cards first, or a site-wide system pass?
3. Photography: is the real client shoot still coming? The design ceiling is set by the imagery.
4. Is a single watermark motif acceptable, or should the site stay purely photographic?
