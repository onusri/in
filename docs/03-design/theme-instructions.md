# Theme Instructions (Design System Spec)

**Status:** CONFIRMED — tokens implemented in `src/app/globals.css` (`D-075`); palette fixed by `D-049`/`D-051`, brand profile `D-084`, final kit swap still possible (`D-019`).
**Last updated:** 2026-11-23
**Compliance:** every UI change must also follow [`ui-guardrails.md`](ui-guardrails.md) (`D-076`).

> Visual language (mood, palette usage, type pairing, imagery, motion): [`design-language.md`](design-language.md).

This is the contract between design and code. **All UI must be built from the tokens and
components defined here.** Components must not introduce raw colour, spacing, or font values.

Stack mapping: **Tailwind CSS + CSS custom properties** (design tokens as CSS variables, exposed
to Tailwind via `theme.extend`). Exact Tailwind config lands in Phase 1.

---

## 1. Token architecture (three layers)

1. **Primitive tokens** — raw scale values (`--color-olive-900`, `--color-red-700`, `--space-4`). Never used directly in components.
2. **Semantic tokens** — intent aliases (`--color-brand`, `--color-ink`, `--color-surface`, `--color-danger`). **Components use these only.**
3. **Component tokens** — optional per-component aliases (`--button-primary-bg`).

Benefit: rebranding = swap primitive values, not editing components.

### Colour tokens (semantic)

| Token | Purpose | Value |
|---|---|---|
| `--color-brand` | Brand identity, nav, footer, strong text | olive-900 `#151E0D` |
| `--color-brand-hover` | Hover/active brand | olive-800 `#1D2913` |
| `--color-accent` | Primary CTA, links, focus | red-700 `#B90D16` |
| `--color-accent-hover` | CTA hover/active | red-800 `#A00810` |
| `--color-accent-soft` | Accent text/icons on olive surfaces | red-300 `#F2747C` |
| `--color-highlight` | Sale badges / emphasis | red-500 `#ED090C` |
| `--color-brass` | Fine accents, dividers, small icons | brass-500 `#B08D57` |
| `--color-brass-soft` | Soft brass borders/labels | brass-300 `#D9C39A` |
| `--color-on-brand` | Text/icons on olive | bone-50 `#FAF7F0` |
| `--color-on-accent` | Text/icons on red | white `#FFFFFF` |
| `--color-bg` | Page background | bone-50 `#FAF7F0` |
| `--color-surface` | Cards/sheets | white `#FFFFFF` |
| `--color-surface-hover` | Secondary/outline button hover/active | warm ivory `#F3EFE6` |
| `--color-border` | Dividers, inputs | `#E3DFD2` |
| `--color-ink` | Primary text | `#14180F` |
| `--color-muted` | Secondary text | `#454B3E` |
| `--color-success` / `--color-warning` / `--color-danger` | States | `#2F6B3A` / `#B26A00` / `#9F1D1D` |
| `--color-danger-hover` | Danger hover/active | `#871519` |
| `--color-focus` | Focus outline | accent `#B90D16` |

Primitive scales live in `brand-guidelines.md`. Use refined red for actions; reserve `#ED090C` for
highlights. Primitive-scale-only usage is not allowed in components.

Dark mode: not in v1 scope; tokens are structured so it can be added without refactor.

### Spacing scale (4px base)

`0, 1(4), 2(8), 3(12), 4(16), 5(20), 6(24), 8(32), 10(40), 12(48), 16(64), 20(80), 24(96)`.
Use scale only — no arbitrary pixel padding.

### Radius

`--radius-sm: 4px`, `--radius-md: 8px`, `--radius-lg: 12px`, `--radius-pill: 999px`.
Buttons/cards default `md`; inputs `md`; pills/badges `pill`.

### Elevation (shadows)

`--shadow-sm` (cards), `--shadow-md` (popovers), `--shadow-lg` (modals/drawers). Subtle, warm-tinted
(olive-tinted alpha, no heavy drop shadows). Implemented in `globals.css`, so `shadow-sm/md/lg`
utilities use the brand shadows automatically.

### Breakpoints

`sm 640` · `md 768` · `lg 1024` · `xl 1280` · `2xl 1536` (px). Mobile-first. Primary target: 360–430px width.

### Container & grid

- Max content width `1280px`; gutters `16px` mobile / `24px` tablet / `32px` desktop.
- PLP grid: 2 cols mobile → 3 tablet → 4 desktop.

---

## 2. Type scale

Fluid utilities implemented in `@theme`: `text-display`, `text-h1`, `text-h2`, `text-h3`,
`text-price` (≈1.25 ratio via `clamp()`). Display headings use **Cinzel Decorative 400** — the
brand face ships 400/700/900, so 600 would faux-bold (`D-075`); UI text uses Inter 600 where
emphasis is needed. **Product names** (PDP H1, product cards, cart lines) use **Inter medium**, not
Cinzel; Cinzel is reserved for page/section headings, collection names and brand statements
(`D-100`).

| Token | Use | Size (fluid) | Weight | Line-height |
|---|---|---|---|---|
| `text-display` | Hero | 40→64px | 400 | 1.1 |
| `text-h1` | Page title | 32→48px | 400 | 1.15 |
| `text-h2` | Section | 26→36px | 400 | 1.2 |
| `text-h3` | Card title | 20→24px | 400 | 1.3 |
| `text-body` | Body | 16px | 400 | 1.6 |
| `text-sm` | Meta | 14px | 400 | 1.5 |
| `text-xs` | Labels | 12px | 500 | 1.4 |
| `text-price` | Prices | 18→20px | 600 | 1.2 |

Font families via `--font-display` and `--font-body` tokens. **Self-hosted** `.woff2` files via `next/font/local` (no external font CDN); variable fonts; `font-display: swap`; preload the primary weights only.

---

## 3. Component inventory & required states

Every interactive component must define: **default · hover · focus-visible · active · disabled · loading · error** (where applicable). All focus states use `--color-focus` and are keyboard-visible.

| Component | Key states / notes |
|---|---|
| Button (primary/brand/secondary/ghost/danger) | sizes sm/md/lg; icon support; loading spinner; full-width mobile CTA; `brand` = solid olive for product-card primary CTAs (`D-118`) |
| Link | inline, with focus ring |
| Input / Textarea / Select | label above via shared `Field` (red-asterisk required marker, hint, inline error), 44px height, disabled, `aria-invalid` |
| Checkbox / Radio / Switch | keyboard, indeterminate (checkbox) |
| Quantity stepper | min/max, disabled at bounds |
| Badge / Tag | variants: new, sold-out, sale |
| Checkbox | shared `Checkbox` row: native input, 44px hit area, brand accent fill, visible focus |
| Drawer | shared `Drawer` shell: right-side native dialog, full-screen on mobile, sticky footer, Escape/backdrop routed through the caller (unsaved-changes guard lives with the form) |
| Card (product) | 1:1 image, one-line truncated title (full name in quick view/PDP), price + small struck original/discount, refined badges, 36px wishlist visual in a 44px target, hover zoom; solid olive primary CTA + outlined square quick view (`D-101`/`D-117`/`D-118`) |
| Gallery / lightbox | swipe (mobile), thumbnails, zoom, video (optional) |
| Variant selector | swatch + text, disabled/out-of-stock per option |
| Accordion | PDP details (details/care/shipping) |
| Tabs | PDP sections, account |
| Modal / Drawer | cart drawer, filters, focus trap, ESC/close, scroll lock; render in a portal to `document.body` (never inside a `backdrop-filter`/`transform` ancestor) |
| Toast / Alert | success/error/info, dismissible, aria-live |
| Pagination / Load more | PLP |
| Breadcrumbs | PLP/PDP |
| Rating stars | display + input (reviews) |
| Order status timeline | vertical, current-step emphasis |
| Stepper (checkout) | address → shipping → payment |
| Table (admin) | sortable, row actions, empty state, bulk select |
| Empty state | icon + message + CTA |
| Skeleton / Spinner | loading placeholders (no layout shift) |
| File upload (design request) | drag/drop, preview, size/type validation |
| Phone/OTP input | auto-advance, resend timer |

---

## 4. Domain-specific design rules

- **Pricing:** always format `₹` with Indian grouping; show original vs sale price with strikethrough; state "incl. GST" explicitly.
- **Jewellery imagery:** support pinch-zoom/hover zoom; consistent background; warn that "screen colours may vary slightly."
- **Jewellery sizing:** show the size/length guide link next to the selector; show model/scale
  reference if available. No apparel size charts (`D-103`).
- **Stock:** `Sold out` badge + disabled add-to-bag; low-stock hint ("Only 2 left") optional.
- **Trust:** surface delivery estimate, secure-payment signals, returns link near the buy CTA.
- **Custom design:** emphasise the human follow-up and expected response time.

---

## 5. Accessibility requirements

- WCAG 2.1 AA: contrast, keyboard operability, focus visibility, labelled controls.
- Semantic HTML; correct heading order; landmarks.
- `aria-live` for cart/toast updates; keyboard-trapped modals; skip-to-content link.
- Respect `prefers-reduced-motion`.
- Touch targets ≥ 44×44px (documented exception: 32px header utility bar, `D-078`).

---

## 6. Performance rules for UI

- Images via `next/image`, responsive sizes, lazy below the fold, explicit dimensions (CLS).
- No layout shift from fonts (`size-adjust`/fallback metrics).
- Icon set: single tree-shakeable source (e.g. lucide) — no icon fonts.
- Keep client components minimal; prefer server components for static UI.
- Budget: JS shipped to PDP ≤ 170KB gzipped (see `05-operations/performance.md`).

---

## 7. Implementation checklist (definition of done for a UI task)

- [ ] Uses only semantic tokens (no raw hex/px)
- [ ] All states implemented (hover/focus/disabled/loading/error)
- [ ] Responsive at 360, 768, 1280
- [ ] AA contrast verified
- [ ] Keyboard + screen-reader sanity checked
- [ ] No CLS; images have dimensions + alt
- [ ] Matches component spec and brand guidelines
