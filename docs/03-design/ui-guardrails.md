# UI Guardrails (All Sessions)

**Status:** CONFIRMED — standing rule across feature and UI/UX sessions (`D-076`).
**Last updated:** 2026-12-01
**Applies to:** every session that adds, changes, or reviews UI.

`theme-instructions.md` defines **what** the UI is. This document defines **how to build or change
it without regressing** the fixes made in the 2026-11-22 UI audit. If this document conflicts with
the decision log, the decision log wins — flag the conflict and update this file the same session.

---

## 1. Read before UI work (in order)

1. `theme-instructions.md` — tokens, type scale, component states.
2. `design-language.md` — visual grammar and usage rules.
3. `ui-guardrails.md` — this file (build rules + regression ledger).
4. `ui-inventory.md` — screen intent and required components.
5. `ui-audit.md` — current status of known gaps and dependencies.

## 2. Session boundaries (`D-074`)

- **Feature session:** may add routes, data, and logic; UI it writes still obeys this document.
- **UI/UX session:** polish only — no new features, schema, or commerce behaviour.
- **Dependencies:** if a UI requirement needs feature/data work, record it in `ui-audit.md` as
  `DEPENDENCY` with what/why/owner/acceptance. Do not invent the feature in the UI session.
- **Documentation:** every UI change updates the affected docs in the same session; a direction
  change gets a decision entry.

## 3. Non-negotiables

### Tokens & primitives
- Semantic tokens only — **no raw hex, no arbitrary px** (`bg-bg`, `text-ink`, `text-muted`,
  `border-border`, `shadow-md`, `rounded-md`, spacing scale).
- Surfaces: `text-on-brand` on olive, `text-on-accent` on red. Never `text-bg` + `text-white`
  as a substitute for the semantic aliases.
- Use the primitives in `src/components/ui/`: `Button`, `Input`, `Select`, `Label`, `Card`,
  `Badge`, `EmptyState`, `Skeleton`; shared helpers in `src/components/common/`: `Breadcrumbs`,
  `SkipLink`. Extend a primitive first if a new variant is needed — then use it.
- Do not fork canonical layout patterns (header menu, filters, breadcrumbs) into one-off copies.

### Typography
- Use `text-display`, `text-h1`, `text-h2`, `text-h3`, `text-price` — not raw `text-3xl/4xl/6xl`.
- Display headings use Cinzel Decorative at **400** (`D-075`); 700 only where explicitly designed.
- Product names (PDP H1, product cards, cart lines) use **Inter medium**, not Cinzel (`D-100`).
  Cinzel is for page/section headings, collection names and brand statements.
- Prices use `text-price tabular-nums` and `formatInr()`.

### States (complete, every time)
- Interactive: default · hover · focus-visible · active · disabled · loading · error.
- Enabled buttons, links and `role="button"` controls show a pointer cursor; disabled controls do not.
- Async screens: a route `loading.tsx` or skeleton; lists: an empty state; failures: an error state.
- Forms: inline field errors **and** a summary with anchors on submit failure.
- Overlays/drawers/menus: ESC, close control, focus management/trap, scroll lock, `aria-*`.
- Touch/hybrid devices use the universal press state (`D-174`); do not rely on the browser tap
  highlight or add per-component tap handlers. Use `data-no-press` only when a component supplies
  its own feedback.
- Render full-screen overlays (mobile menu, sheets) in a **portal to `document.body`**. Never nest
  a `position: fixed` overlay inside an element with `backdrop-filter`, `filter`, or `transform` —
  that element becomes the containing block and traps the overlay (see ledger).
- No invisible focus; use the global focus ring token.

### Accessibility & motion
- WCAG 2.1 AA contrast; keyboard operable; 44×44px minimum touch targets.
- Skip link in every top-level layout (`#main-content`).
- Animate ≤ 250ms ease-out with `motion-safe:`; respect `prefers-reduced-motion`.
- Icon-only actions need an accessible name; decorative icons `aria-hidden`.

### Documented exceptions
- **Header utility bar (`D-078`):** 32px tall; links use full-height square hover cells
  (`brand-hover`) with **no radius and no top/bottom padding or margin**. This is an explicit
  client-directed exception to the 44px target rule — do not “fix” it without a new decision.
- **Hero highlight ribbon (`D-093`):** slow seamless marquee (50s linear loop) on the decorative
  highlights strip. Pauses on hover/focus; reduced motion shows a static, horizontally scrollable
  line. Explicit client-directed exception to the ≤250ms motion rule — applies to this strip only.
- **Footer link rows:** 44px on coarse pointers; 36px on fine pointers (desktop mouse) so the link
  stack stays compact. The 44px touch target remains for touch input.

### Responsive & media
- Verify 360 / 768 / 1280; no horizontal overflow; PLP grid 2 → 3 → 4.
- `next/image` with `sizes`/dimensions and meaningful `alt`; `priority` only for the LCP image.
- Product imagery: **1:1 on cards**, **4:5 on PDP/gallery**; show the screen-colour note on PDP.

### Commerce density (`D-115`)
- No dead space: after the hero, the first product/collection chapter must be within one small scroll.
- Desktop section rhythm 48–64px, not 80px+. Tighten story/bespoke padding and section gaps before
  adding more empty space.
- Full-bleed imagery is content and is allowed; blank bands, oversized paddings, and decorative
  spacers are defects.

### Content & commerce
- Copy follows `content-style-guide.md`; prices state “incl. GST” where shown.
- Business values shown in UI must come from settings when they already exist — otherwise record
  a dependency; never hardcode a second source of truth.
- No secrets, tokens, or real PII in UI code, fixtures, or screenshots.

## 4. Canonical pattern register

| Concern | Canonical implementation | Do not |
|---|---|---|
| Desktop Shop dropdown | `components/layout/shop-menu.tsx` (button, ESC, outside-close) | bare `<details>`/hover CSS menu |
| Mobile navigation | `components/layout/mobile-menu.tsx` (full-screen editorial index: wordmark lockup, brass-ruled Shop lead, numbered category rows, 2×2 serif collection tiles, Discover/Help/Account grid, `menu-in` entrance; dialog, focus trap, scroll lock, `D-173`) | plain fixed `<div>` with links |
| Touch press feedback | `src/app/globals.css` touch media block + `components/common/touch-feedback.tsx` (75% opacity, 90% image brightness, 98% scale only when motion is allowed, `data-no-press` opt-out; one passive `touchstart` listener for iOS, `D-174`) | hover-only feedback, per-component tap handlers, or relying on the browser tap highlight |
| Catalog filters (all listing routes) | `features/catalog/components/shop/*` (shared Refine header, sort, dual price slider + inputs, availability/categories/collections/occasion checkboxes with counts, chips, full-height mobile drawer; context facets hidden on locked category/collection pages; `D-123`/`D-124`) | single-select link rows, price buckets, hidden counts, route-specific filter skins, or a filter sheet without live results/Clear/Apply |
| Header utility bar | `components/layout/top-bar.tsx` (32px, square full-height hover, `D-078`) | adding utility links back into the main nav |
| Header search | `components/layout/header-search.tsx` (search icon morphs the header row into one contained field; icon-only submit/clear, back-arrow close; `D-080`/`D-083`) | a separate search row, text submit button, search-icon link, page-level form, or duplicate clear/close icons |
| Rotating hero phrase | `components/common/rotating-phrase.tsx` (one phrase visible, reserved width, static reduced-motion fallback; `D-089`) | layout-shifting text swaps, multiple phrases visible, or animation without a reduced-motion path |
| Hero highlight ribbon | `app/(storefront)/page.tsx` `HeroRibbon` (single-line olive band at the hero's bottom edge, settings-driven, icon per highlight, slow marquee; `D-092`–`D-094`) | wrapping/multi-line strips, white/brass-tinted fills, invented shipping values, a second hardcoded source, or animation without hover/focus pause and a reduced-motion fallback |
| Footer | `components/layout/site-footer.tsx` (compact email newsletter form, icon contact/social links, legal + copyright bar; `D-096`–`D-099`, `D-143`/`D-144`) | fake success, WhatsApp in place of the email form, collecting email without a consent/privacy note, dead policy links, dead payment marks, or legal links outside the footer bar |
| Chapter labels | `components/common/chapter-label.tsx` (trailing brass rule + tracked uppercase label on one line; optional Home index; light/dark tone; `D-116`) | one-off eyebrow markup, numbers on every page/section, or oversized decorative labels |
| Product card states | `features/catalog/components/product-card.tsx` (1:1 image; one-line truncated name with full title in quick view/PDP; 36px visual wishlist in 44px target; solid olive primary CTA + outlined quick view; refined sale/new/made badges; `D-101`/`D-117`/`D-118`) | interactive buttons nested inside the card anchor, hover-only actions on touch, or a second quick-view implementation |
| Product quick view | `features/catalog/components/product-quick-view.tsx` (one shared native `<dialog>` portalled to body; variant choice, add to cart, wishlist, full-details link; `D-101`) | a quick view without focus trap/scroll lock, a per-card dialog copy, or guessing a variant |
| PDP buy box | `features/catalog/components/variant-selector.tsx` (price + compare-at + discount + incl. GST; availability line; grouped option selectors with pre-selected in-stock combo and disabled unavailable pairings; full-width primary Add to bag; mobile sticky bar; `D-127`) | price/variant/purchase controls hidden inside accordions, invented group labels, or enabling unbuyable combinations |
| Cart drawer | `features/cart/components/cart-drawer.tsx` (provider-owned state; header trigger with live count; native dialog sheet, full-screen mobile / 28rem rail; lazy fetch on open; compact stepper/remove rows; subtotal + GST note; View bag / Checkout; auto-opens on add-to-bag; focus trap + Escape + focus return; `D-137`) | a second overlay pattern, navigation without closing, or a drawer that fetches on every page load |
| Product lightbox | `features/catalog/components/product-lightbox.tsx` (one native `<dialog>` portalled to body; prev/next, hover magnifier with cursor-following pan and no scrollbars, tap/swipe on touch, arrow keys, Escape, `brass-soft` focus on the dark veil, focus return; `D-127`/`D-128`) | a lightbox without focus/ESC handling, a second overlay pattern, click-to-zoom toggles, or scrollable zoom stages |
| Collection cards | `app/(storefront)/page.tsx` `CategoryCard` (equal two-column heights, 1.03 image zoom, bottom gradient, serif title, arrow CTA, one card link; `D-119`) | nested links inside the card, underlined plain-text CTAs, or a second collection-card variant |
| Lookbook carousel | `components/common/lookbook-carousel.tsx` (native snap track 3/2/1, arrow paging + progress, image lightbox with keyboard/focus/scroll handling; `D-120`) | autoplay, another carousel library, nested slide links, or a lightbox without focus/ESC handling |
| Lookbook page spreads | `app/(storefront)/lookbook/lookbook-gallery.tsx` (chapter labels without numbers; alternating wide/portrait spreads with serif pull-captions; figures open the shared product lightbox; `D-132`) | numbered chapters off Home, stock/outfit photography, or invented craft claims |
| Testimonial carousel | `components/common/testimonial-carousel.tsx` (native snap track 3/2/1, arrow paging + progress, no autoplay, reduced-motion respected; photo avatar, stars, quote, name; demo content flagged; `D-134`) | autoplay, a second carousel library, or unpublished demo reviews presented as real |
| Breadcrumbs | `components/common/breadcrumbs.tsx` | duplicated inline nav |
| Account nav | `features/accounts/components/account-nav.tsx` (grouped rail with icons + active state + bottom sign-out on desktop; vertical list on mobile; `D-149`) | tab bars, duplicated nav copies, or unavailable features as functional links |
| Catalog title bar | `features/catalog/components/shop/catalog-title-bar.tsx` (single-line quiet strip below the breadcrumb; serif sentence-case title + live `aria-live` count; transparent on bone, `brass-soft` hairline, `min-h-16`, no shadow; `D-125`/`D-126`) | one-off listing headers with `ChapterLabel`/isolated counts, all-caps display titles, or solid-fill bands |
| Form field | `components/ui/field.tsx` + `input.tsx`/`textarea.tsx`/`select.tsx` (label above, required asterisk, hint, inline error, 44px, `aria-invalid` + describedby) | hand-rolled labels, missing required markers, or raw checkbox/select styling |
| Drawer | `components/ui/drawer.tsx` (native dialog right rail, full-screen mobile, sticky footer, close routed through caller guard; `D-151`) | bespoke overlay divs, drawers without focus/ESC handling, or silent data loss on dismiss |
| Listing loading shell | `features/catalog/components/shop/catalog-loading-skeleton.tsx` (breadcrumb + title strip + mobile filter button + desktop sidebar rail + 1:1 card skeletons; mirrors `ShopCatalog`; used by every listing `loading.tsx`) | stale per-route skeletons, wrong card aspect, or a listing route with no loading state |
| Empty states | `components/ui/empty-state.tsx` | bespoke empty `<div>` per page |
| Loading | route `loading.tsx` + `components/ui/skeleton.tsx` | blank screen / layout shift |
| Toasts | `components/ui/toast.tsx` + `lib/toast.ts` (provider in root layout; capped newest-first queue; auto-dismiss with pause; per-toast progress; `status`/`alert` roles; bottom-center viewport clearing sticky bars; `D-140`) | modal toasts, focus theft, viewport-blocking overlays, or unwired demo toasts |
| Images | `next/image` with responsive `sizes`, `placeholder="blur"` + shared shimmer (`lib/image-placeholder.ts`), `priority` on LCP, explicit `loading="lazy"` below fold, aspect-ratio mats; AVIF first (`D-133`) | un-sized images, missing placeholders, eager below-fold loads, or hardcoded dimensions |
| Selects | `components/ui/select.tsx` | raw `<select>` with ad-hoc classes |
| Buttons | `components/ui/button.tsx` | custom button styling per page |
| Skip link | `components/common/skip-link.tsx` in layouts | omitting it |
| Prices | `formatInr()` + `text-price tabular-nums` | plain text / manual ₹ formatting |

## 5. Regression ledger (never reintroduce)

| Old issue | Correct pattern | Audit ID |
|---|---|---|
| `<details>` Shop dropdown | `ShopMenu` button + ESC/outside close | UI-07 |
| Mobile menu without focus/scroll handling | Dialog + focus trap + scroll lock | UI-07 |
| Full-screen menu trapped at header height | Portal the panel to `document.body` (header `backdrop-blur` is the containing block) | UI-07 |
| 40px header icons / 36px stepper | 44px minimum targets | UI-06 |
| Default Tailwind shadows | Warm `shadow-sm/md/lg` tokens | UI-01 |
| Raw `text-3xl/4xl` headings | `text-display/h1/h2/h3` utilities | UI-02 |
| `text-bg` / `text-white` on brand surfaces | `text-on-brand` / `text-on-accent` | UI-03 |
| Long, motion-unsafe hover zoom | `motion-safe` ≤300ms + reduced-motion rule | UI-04 |
| Raw `<select>` | `Select` primitive | UI-08 |
| Missing empty/loading states | `EmptyState` + `Skeleton` + `loading.tsx` | UI-09 |
| No skip link | `SkipLink` in storefront + admin layouts | UI-05 |
| No checkout error summary | Field summary with anchors | UI-11 |
| “New arrivals” pointed to lehengas | `/collections/new-arrivals` | UI-17 |
| Duplicated breadcrumb markup | `Breadcrumbs` component | UI-16 |
| Sold-out products looked available | `inStock` on card data + SOLD OUT badge | UI-23 |
| No 404/500 handling | `not-found.tsx` + `error.tsx` | UI-20 |
| Non-tabular / 2px-stroke icons | `tabular-nums` + global 1.5px lucide rule | UI-19 |
| Inert admin nav/stats | Active nav + linked stat cards | UI-14 |
| Secondary (white) button hover tinted brass (read green) | Secondary hover/active darkens the surface family via `surface-hover`, not brass | UI-31 |
| Header nav undersized (14px mixed weights) and icon glyphs light (20px); brass-tinted icon hover; nav off-centre | 16px medium nav, 24px glyphs in 44px cells, `surface-hover` cells, 3-column grid centring the nav at `lg+` | UI-33 |
| Footer implied an email newsletter without a backend | Footer form posts to the real subscriber backend with honeypot + IP-hash rate limit + consent note; no fake success | UI-34 |
| Red focus ring on olive footer links (low contrast) | Footer links/CTA use a `brass-soft` focus outline | UI-34 |
| Refined red used as hover text on olive (below AA) | Use `accent-soft` for red hover text/icons on olive | UI-34 |
| Newsletter email collected without consent or an exit path | Consent note + Privacy link; unsubscribe page uses a per-subscriber token | UI-34/`UI-35` |
| Product names set in the display serif (hard to scan in a grid) | Product names use Inter medium; Cinzel only for headings/collections | UI-36 |
| Interactive buttons nested inside the product-card link | Card image/title links and action buttons are siblings; quick actions sit outside anchors | UI-37 |
| Quick view without focus/scroll handling | One shared native `<dialog>` portalled to body, `showModal`, body lock, focus return | UI-37 |
| Multi-variant card add guessed a variant | Single variant adds directly; multiple variants open quick view for an explicit choice | UI-37 |
| Default arrow cursor on enabled buttons/links | Global base rule sets `cursor: pointer` on enabled interactive controls | UI-38 |
| Hover-only affordances left touch taps with no visual response | Universal `:active` press feedback + iOS `touchstart` unlock (`D-174`) | UI-64 |

Any change that reintroduces a ledger issue is a **regression** and must be fixed in the same
session that introduces it.

## 6. New/changed UI checklist

- [ ] Read the five docs in §1; identify affected `UI-*`, `FR-*`, `NFR-*`.
- [ ] Reuse primitives and the canonical pattern register.
- [ ] All states present; 44px targets (except documented exceptions, e.g. utility bar `D-078`).
- [ ] Responsive at 360 / 768 / 1280; no overflow; reduced motion respected.
- [ ] Loading / empty / error covered for new async screens.
- [ ] Prices, copy, and GST note correct; no hardcoded business values.
- [ ] `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`; smoke the route.
- [ ] Docs updated: `ui-inventory.md` (screen), `ui-audit.md` (status/dependency),
      `ui-guardrails.md` (new canonical pattern), meeting note; decision if direction changes.
- [ ] No secrets/PII; images optimised with alt text.

## 7. Handoff format for feature dependencies

Record in `ui-audit.md`:

| ID | Pri | Area | Need | Owner session | Acceptance |
|---|---|---|---|---|---|
| `UI-xx` | P1/P2 | screen | what data/feature is missing | feature | what “done” means |

The feature session marks the audit row `DONE` when the data/feature exists; the UI session then
applies the visual pattern. Neither session silently skips the other.

## 8. Enforcement

- This document is the standing UI rule (`D-076`); the skill repeats the gate for every session.
- The **`frontend-design` skill** may be loaded for craft/content discipline (`D-081`); its eight
  aesthetic anchors are subordinate to the Onusri brand docs and this document. Do not re-anchor the
  storefront to a new palette/type system without a decision.
- Optional audit helpers (`D-082`): `web-design-guidelines` (UI), `writing-guidelines` (prose),
  `vercel-react-*` and Vercel ops skills. Onusri brand/security docs still win on conflict.
- A new canonical pattern must be added to §4 and, if it changes the system, to
  `theme-instructions.md` / `design-language.md` in the same session.
- Audit item statuses in `ui-audit.md` are the source of truth for what remains open.
