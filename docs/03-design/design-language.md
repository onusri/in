# Design Language

**Status:** CONFIRMED — direction `D-044`, type `D-045`/`D-056`, density `D-046`, palette `D-049`/`D-051`, logo `D-050`, token implementation `D-075`, brand profile/imagery `D-084`/`D-088`; remaining primitives swap when the brand kit arrives (`D-019`)
**Last updated:** 2026-11-23

The **visual grammar** of Onusri. Exact brand values are provisional until the client brand kit; the
*language* (mood, ratios, pairing, density) is locked. Everything is a **design token**, so the kit
swaps primitive values only — components don't change.

---

## 1. Mood — "Heirloom Modern"

Heritage materials, contemporary restraint. Traditional jewellery character expressed through
clean layouts, generous space, and warm neutrals. Premium, calm, never busy.

## 2. Colour

**Usage ratio 60/30/10:** ~60% warm bone/white surfaces, ~30% olive/neutral text, ~10% red actions +
brass detail. Colour carries **meaning** (CTA, status), not decoration.

**Semantic tokens (derived from client colours + logo, `D-049`/`D-051`):**

| Token | Value | Use |
|---|---|---|
| `brand` | `#151E0D` olive | Identity, nav, footer, strong headings |
| `brand-hover` | `#1D2913` | |
| `accent` | `#B90D16` refined red | Primary CTA, links, focus |
| `accent-hover` | `#A00810` | |
| `accent-soft` | `#F2747C` | Accent text/icons on olive (hover) |
| `highlight` | `#ED090C` brand red | Sale/badges, sparingly |
| `brass` | `#B08D57` | Fine dividers, small icons, premium labels |
| `brass-soft` | `#D9C39A` | Soft borders/labels |
| `bg` | `#FAF7F0` bone | Page background |
| `surface` | `#FFFFFF` | Cards, sheets |
| `text` → `ink` | `#14180F` | Primary text |
| `text-muted` → `muted` | `#454B3E` | Secondary text |
| `border` | `#E3DFD2` | Dividers, inputs |
| `on-brand` / `on-accent` | `#FAF7F0` / `#FFFFFF` | Text on olive / red |

**Rules**
- Ratio 60/30/10 (bone/olive/red); brass lives inside the accent budget.
- Red is action/emphasis only — never large fills or body text. Brass is fine detail only.
- Use refined red for buttons/links; reserve bright client red for sale/highlights.
- On olive surfaces use `accent-soft` for red hover text/icons; refined red itself is below AA on olive.
- Semantic tokens for `success`/`warning`/`danger`; AA contrast enforced.
- Dark mode is **out of scope for v1** (tokens structured so it can be added later).

## 3. Typography

- **Pairing:** serif display + sans body (locked, `D-045`).
- **Families:** display = **Cinzel Decorative** (brand font, SIL OFL, `D-056`); body/UI = **Inter**.
- **Two families max.** Body 16px / 1.6 line-height; UI labels 14px.
- **Fluid headings** via `clamp()`; display 40→64px, h1 32→48px, h2 26→36px, h3 20→24px.
- **Display weight 400:** Cinzel Decorative ships 400/700/900; 600 would faux-bold, so display
  headings stay at 400 (`D-075`). UI emphasis uses Inter 600.
- **Product names:** PDP H1, product cards and cart lines use **Inter medium**, not Cinzel.
  Cinzel is for page/section headings, collection names and brand statements (`D-100`).
- **Tabular numerals** for prices; Indian grouping (`₹1,25,000`).
- Sentence-case headings; tighter tracking on large display.
- Loading: **self-hosted `.woff2` via `next/font/local`** (no external font CDN); variable fonts, `font-display: swap`, subset + preload primary weights.

## 4. Layout & rhythm

- **4px base spacing scale** (`4, 8, 12, 16, 24, 32, 48, 64…`).
- Container max **1280px**; gutters **16 / 24 / 32** (mobile / tablet / desktop).
- Breakpoints: `sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536`.
- **Editorial & airy** (`D-046`): generous whitespace, larger imagery, fewer items per row.
- **Commerce density** (`D-115`): whitespace must serve product discovery. After the hero, the next
  content/products should be reachable with one small scroll; no empty bands or oversized section
  paddings/gaps. Imagery is content; blank height is not.
- PLP grid **2 → 3 → 4** columns; PDP two-column desktop, stacked mobile with **sticky add-to-cart**.

## 5. Shape & elevation

- Radius: `sm 4 · md 8 · lg 12 · pill`; buttons/cards `md`, inputs `md`, badges `pill`.
- Shadows **subtle and warm-tinted**; rely on space and hairline borders more than shadow.

## 6. Imagery & art direction

- Jewellery: **macro detail**, colour-accurate, consistent warm-neutral backgrounds.
- **Jewellery:** macro detail and on-model/scale shots; bridal sets: flat-lay compositions
  (`D-088`). No outfit photography (`D-103`).
- Aspect ratios: product **cards 1:1**, PDP/gallery **4:5**, hero **16:9 / 3:2**; hover/pinch **zoom**.
- Every image has meaningful **alt text**; add "screen colours may vary" disclaimer.

## 7. Iconography

- **lucide-react line icons**, **1.5px** stroke, sizes 16/20/24.
- Primary actions pair an icon with a **label**; never icon-only without an accessible name.

## 8. Motion

- **150–250ms, ease-out**; fades and gentle image zoom; no bouncy or attention-grabbing animation.
- Respect `prefers-reduced-motion`; **no auto-advancing carousels**.
- Exception: the hero highlight ribbon runs a slow 50s linear marquee, pauses on hover/focus, and
  falls back to a static scrollable line under reduced motion (`D-093`).

## 9. Component language

- **Buttons:** primary = filled red; **brand** = solid olive (product-card primary CTA); secondary = outline; ghost = text. Visible focus ring.
- **Editorial labels:** a tracked uppercase label followed by a short brass rule on the same line;
  Home numbers its chapters, other pages use labels without numbers (`D-116`).
- **Inputs:** label above, hint/error below, 44px touch targets, clear focus state.
- **Product cards:** image-led, minimal chrome, subtle hover zoom, restrained badges (`NEW`,
  `SOLD OUT`); one-line Inter-medium product names; solid olive add/choose CTA + outlined quick
  view; wishlist is a small circle on the image (`D-101`/`D-117`/`D-118`).
- **Modals/drawers:** focus-trapped, ESC/close, scroll lock.
- **Mobile:** sticky add-to-cart on PDP; filters in a drawer.

## 10. Accessibility & performance

- WCAG 2.1 AA; keyboard-operable; visible focus; reduced-motion aware.
- Fonts subset/preloaded; responsive images via `next/image`; **zero layout shift** (explicit dimensions).
- JS shipped to PDP ≤ 170KB gzipped (see `05-operations/performance.md`).

## 11. Token implementation

Three layers: **primitive → semantic → component**.

```css
:root {
  --color-brand: #151E0D;      /* olive — identity */
  --color-accent: #B90D16;     /* refined red — actions */
  --color-highlight: #ED090C;  /* bright red — sale/emphasis */
  --color-brass: #B08D57;      /* brass — fine detail */
  --color-bg: #FAF7F0;         /* bone */
  --color-ink: #14180F;        /* ink — primary text */
  --radius-md: 8px;
  --space-4: 16px;
}
```

Tailwind `theme.extend` maps utilities to these variables. **Components use semantic tokens only —
no raw hex or arbitrary px.**

## 12. Swapping in the brand kit (`D-019`)

1. Replace **primitive** values (colours, font families, radii) from the brand kit.
2. Keep semantic/component tokens unchanged.
3. Re-verify AA contrast and imagery colour accuracy.
4. No component rewrites — the language already matches if the kit is within this direction.

## 13. Do / Don't

| Do | Don't |
|---|---|
| Generous whitespace, one clear focal point | Crowded grids, competing CTAs |
| Brass for fine accents | Brass/gold as large fills or body text |
| Two type families, clear hierarchy | Many fonts/weights |
| Consistent product imagery | Mixed backgrounds/lighting |
| Meaning-bearing colour | Decorative colour for its own sake |

## 14. Acceptance checklist

- [ ] Uses semantic tokens only (no raw hex/px)
- [ ] AA contrast verified
- [ ] Responsive at 360 / 768 / 1280
- [ ] All states present (hover/focus/disabled/loading/error)
- [ ] Keyboard + screen-reader sanity checked
- [ ] No CLS; images sized + alt text
