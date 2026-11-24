# UI Audit — Storefront & Admin

**Status:** CONFIRMED — Waves A–D executed 2026-11-22; remaining items and dependencies tracked below.
**Last updated:** 2026-11-23
**Scope:** storefront + admin, docs-to-code comparison against `theme-instructions.md`,
`design-language.md`, `brand-guidelines.md`, and `ui-inventory.md`.

**Severity:** `P0` launch/AA blocker · `P1` clear spec gap · `P2` polish.

**Recurrence prevention:** every fixed item is codified in [`ui-guardrails.md`](ui-guardrails.md)
(`D-076`); future UI work in any session must follow it and must not reintroduce a ledger issue.

---

## 1. Method

1. Read every screen/component in `src/app` and `src/features/*/components`.
2. Compare tokens, states, responsive rules, and accessibility against the design docs.
3. Record gaps with file evidence, then fix in priority order — UI polish only, no new
   features (`D-074`).
4. Verify with `npm run typecheck`, `npm run lint`, and a manual browser pass.

## 2. Scorecard

| Area | Spec | Current | Verdict |
|---|---|---|---|
| Tokens | warm shadows, fluid type tokens, semantic aliases | colours/fonts/radius only; default Tailwind shadows and sizes | Gaps (`UI-01`…) |
| Primitives | button/link/field/select/empty/skeleton states | Button, Input, Label, Card, Badge, Textarea; gaps | Partial |
| Header/nav | keyboard-accessible menu, 44px targets | `<details>` dropdown, no ESC/outside-close; 40px icons | Gaps |
| Footer | IA includes help/legal/social/newsletter | email newsletter form, contact/social icons, legal + copyright bar | Good; campaign sending pending (`UI-35`) |
| Home | approved composition | matches composition; wrong “New arrivals” link | 1 bug |
| PLP | filter drawer mobile, skeletons, empty | inline pills only, no drawer/loading/availability | Gaps |
| PDP | sticky mobile CTA, zoom, size-guide link | no sticky bar, no zoom, guide buried in accordion | Gaps |
| Cart | stepper, states | 36px stepper targets; no coupon (feature) | Minor |
| Checkout | stepper, inline errors, summary | summary + errors good; raw selects, no error summary | Gaps |
| Account | tabs, empty states | good; one odd stat | Minor |
| Admin | active nav, tablet usable | no active state; tables scroll; stat cards inert | Gaps |
| A11y | AA, skip link, focus, reduced motion | focus ring present; no skip link; motion not reduced | Gaps |
| System pages | 404/500/offline | none implemented | Gap |

## 3. Findings & backlog

| ID | Pri | Area | Finding | Evidence | Status |
|---|---|---|---|---|---|
| UI-01 | P0 | Tokens | No warm shadow tokens; components use default Tailwind `shadow-sm/md/lg` | `src/app/globals.css`; `card.tsx`, header dropdown, mobile menu | DONE |
| UI-02 | P0 | Tokens | Type-scale tokens (`display/h1/h2/h3/price`) absent; raw `text-3xl/4xl` used | `globals.css`; all pages | DONE |
| UI-03 | P1 | Tokens | Docs named `text`, `text-muted`; code uses `ink`, `muted`; on-brand/on-accent missing | `globals.css` vs `theme-instructions.md` §1 | DONE — canonical `ink`/`muted`; aliases added |
| UI-04 | P1 | Motion | Hover zoom 300–500ms and no `prefers-reduced-motion` guard | `product-card.tsx`, home collection cards | DONE — `motion-safe` + global reduce rule |
| UI-05 | P0 | A11y | No skip-to-content link | `(storefront)/layout.tsx` | DONE (storefront + admin) |
| UI-06 | P0 | A11y | 40px header icons and 36px cart stepper (< 44px touch target) | `site-header.tsx`, `cart-line.tsx` | DONE |
| UI-07 | P0 | Nav | Shop dropdown was `<details>`: no ESC/outside close; mobile menu no ESC/scroll lock/focus management | `site-header.tsx`, `mobile-menu.tsx` | DONE — menu button + modal with focus trap; fixed-panel portal to body (backdrop-filter containing block) |
| UI-08 | P1 | Primitives | No `Select` primitive; raw selects bypass token/focus styling | `checkout-form.tsx`, admin orders/products | DONE |
| UI-09 | P1 | Primitives | No `EmptyState` or `Skeleton`; no loading files | `product-grid.tsx`, `search/page.tsx`, `app/**` | DONE |
| UI-10 | P1 | Buttons | No active state; danger hover used opacity; sm below touch target | `button.tsx` | DONE |
| UI-11 | P1 | Checkout | No error summary; radio focus weak | `checkout-form.tsx` | DONE |
| UI-12 | P1 | PLP | Mobile filters not a drawer; no loading skeleton; availability filter absent | `shop/[category]/page.tsx` | PARTIAL — sheet + skeleton done; availability filter needs feature |
| UI-13 | P1 | PDP | No sticky mobile add-to-cart; size guide not linked from selector; no screen-colour note | `product/[slug]/page.tsx`, `variant-selector.tsx` | PARTIAL — sticky CTA, guide link, note, hover zoom done; lightbox pending |
| UI-14 | P1 | Admin | Nav had no active state; dashboard stats inert; table headers not scoped | `admin/layout.tsx`, `admin/page.tsx` | DONE |
| UI-15 | P2 | Product card | No SOLD OUT overlay; no wishlist toggle; price not 18–20px | `product-card.tsx` | DONE — sold-out + price + wishlist toggle + quick actions/quick view (`D-101`) |
| UI-16 | P2 | Breadcrumbs | Duplicated markup in PLP/PDP; no shared component | `shop/[category]/page.tsx`, `product/[slug]/page.tsx` | DONE |
| UI-17 | P2 | Home | “New arrivals” view-all pointed to `/shop/necklaces` | `app/(storefront)/page.tsx` | DONE — `/collections/new-arrivals` |
| UI-18 | P2 | Account | “Account” stat showed role (`CUSTOMER`) as a value | `account/page.tsx` | DONE — removed |
| UI-19 | P2 | Tooling | lucide default 2px stroke vs 1.5px spec; prices not `tabular-nums` | global icon usage, price displays | DONE — global 1.5px rule; tabular prices |
| UI-20 | P2 | System | No `not-found.tsx`, `error.tsx`, or `loading.tsx` states | `src/app/**` | DONE |
| UI-21 | Dep | Footer | Social/newsletter entries in approved IA need real URLs + newsletter backend | `site-footer.tsx`; `D-038` | PARTIAL - WhatsApp + Facebook search live; email newsletter backend, admin list/CSV export and unsubscribe page done; exact Facebook URL pending |
| UI-22 | Dep | Header | Announcement copy hardcodes shipping values; should read settings | `site-header.tsx`; `D-018`/`D-031` | DONE - reads `system.announcement`; fallback is brand copy |
| UI-23 | Dep | Product card | Sold-out state needed stock in `ProductCardData` | `catalog/queries.ts` | DONE - `inStock` derived from inventory |
| UI-24 | Dep | Cart/PLP | Coupon field, pagination, availability filter, gallery lightbox are feature-level | `ui-inventory.md` | DEPENDENCY |
| UI-25 | Dep | Taxonomy/nav | Header/mobile menu/seed still use Sarees, Lehengas, Kurta Sets, Dupattas; replace with the Assamese range (`D-085`) | feature session (categories/seed/nav data) | DONE - Assamese categories, collections, seed and nav (`D-089`) |
| UI-26 | Dep | Home/announcement | Launch promotion (10% off selected bridal pieces through 27 Nov 2026) needs announcement copy, homepage banner, and config (`D-087`) | feature + UI | DONE - `system.announcement` + home band + sale prices; admin editing and IST auto-expiry via `system.announcementEndsAt` (`D-108`); set the end date in Settings |
| UI-27 | Dep | Contact/footer | Publish confirmed phones, address, hours, WhatsApp, Facebook, and map; no public email (`D-088`) | UI content | DONE - contact page + footer + structured data |
| UI-28 | Dep | PLP/PDP | Replace placeholder photography with client photos/references when supplied (`D-088`); placeholders stay meanwhile | client + UI | PARTIAL - client hero supplied; product photography pending |
| UI-29 | Dep | Checkout/copy | Copy states Assam + Northeast; final serviceable pincode list/restriction still pending (`D-086`/C-14) | feature data | DONE - pan-India shipping (`D-110`); checkout paused for Razorpay (`D-109`) |
| UI-30 | Dep | Brand copy | Full page copy deck and Assamese sample catalogue (`D-089`); final SKU data/legal approval pending | client + content | PARTIAL - site copy live; C-08/legal review pending |
| UI-31 | P2 | Buttons | Secondary (white) hover used a brass tint (`brass-soft/20`) that read green; primary darkens within its own family | `button.tsx`, `globals.css` | DONE - `surface-hover` token; secondary darkens white → warm ivory; error-page link uses the primitive |
| UI-32 | P2 | Home | Added a single-line hero highlight ribbon (free shipping, delivery, returns, brand line) | `app/(storefront)/page.tsx` | DONE - live settings values; olive band with brass-soft icons; seamless slow marquee, pauses on hover/focus; reduced motion static + scrollable; no invented copy |
| UI-33 | P2 | Header | Nav text (14px, mixed weights) felt undersized; 20px icon glyphs felt light; `justify-between` left the nav off-centre with uneven optical gaps; icon hover used the brass tint | `site-header.tsx`, `shop-menu.tsx`, `header-search.tsx`, `mobile-menu.tsx` | DONE - 16px medium nav, 24px glyphs in 44px targets, true-centre 3-column grid at `lg+`, `surface-hover` icon cells |
| UI-34 | P2 | Footer | Footer was plain: no newsletter, legal links stacked in a column, contact/social links text-only, and the red focus ring was low-contrast on olive | `site-footer.tsx` | DONE - compact email newsletter form, 5-column layout with a Contact column, legal + copyright bottom bar, brass-soft focus rings; link rows 44px coarse / 36px fine; hover uses accent-soft |
| UI-35 | Dep | Newsletter | Campaign sending and double opt-in need ZeptoMail plus a sender/campaign flow; the current backend stores consent and exports active subscribers | `features/newsletter/*`, `/admin/newsletter` | DEPENDENCY - admin can export CSV meanwhile; no automatic sends until email is connected |
| UI-36 | P2 | Typography | Product names used the display serif (Cinzel) on cards/PDP/cart, which read too fancy and slowed scanning | `product-card.tsx`, `product/[slug]/page.tsx`, `cart-line.tsx` | DONE - product names use Inter medium; Cinzel reserved for page/section headings and collections |
| UI-37 | P2 | Product card | Cards only linked to the PDP; no wishlist, quick add, or quick view in the grid | `product-card.tsx`, `product-grid-client.tsx`, `product-quick-view.tsx`, `product-grid.tsx` | DONE - quiet action rail + floating wishlist heart + shared native-dialog quick view; single-variant adds directly, multi-variant chooses in the modal |
| UI-38 | P2 | Interaction | Enabled buttons (quick view, wishlist, search, Shop nav) kept the default arrow cursor; Tailwind v4 preflight no longer sets pointer on buttons | `globals.css` | DONE - global base rule: pointer on enabled `button`, `[role="button"]`, `a[href]`, submit/reset/button inputs; disabled excluded |
| UI-39 | P2 | Header | Logo was the wordmark alone; the brand descriptor was missing from the lockup | `site-header.tsx` | DONE - small muted `Axomiya gohona` subtitle, centred under the wordmark, width matched to the logo, left-aligned lockup |
| UI-40 | P2 | Home hero | Desktop hero text kept the old wide `max-w-4xl` block after the H1 copy was shortened, leaving the text sparse | `app/(storefront)/page.tsx` | DONE - desktop text capped at `max-w-2xl` (~half the container), subline `max-w-xl` |
| UI-41 | P2 | Home hero | New wide client hero image was not used; the desktop hero did not fill the screen through the ribbon | `app/(storefront)/page.tsx`, `public/images/lookbook/hero-assamese-bridal-v2.webp` | DONE - WebP hero, `bg-brand text-on-brand` section, desktop hero + ribbon fill `100svh - 6rem`; mobile keeps 68vh |
| UI-42 | P2 | Storefront | A+ editorial system existed only in a preview; density rule not yet applied site-wide | storefront pages + `components/common/chapter-label.tsx` | DONE - preview removed; numbered Home chapters, shared labels, density pass, footer monogram; live Home updated |
| UI-43 | P2 | Product card | Card needed a premium pass: image ratio, badge/price hierarchy, smaller wishlist visual, tighter alignment | `product-card.tsx`, `badge.tsx`, `wishlist-button.tsx`, `catalog/queries.ts` | DONE - 1:1 image, 36px wishlist visual in 44px target, refined sale/new/made badges, price + `-N%`, 16px title reserve, aligned 44px actions |
| UI-44 | P2 | Product card | Primary CTA read as a plain outline; title/price gap too large and alignment depended on title length | `product-card.tsx`, `button.tsx` | DONE - solid olive `brand` CTA, one-line truncated title, price immediately under title, tighter `pt-2.5` action row; Quick View outlined square |
| UI-45 | P2 | Home collections | “Shop the house” cards needed equal heights, a refined overlay/CTA and consistent text alignment | `app/(storefront)/page.tsx` | DONE - equal `min-h` cards, 1.03 zoom, bottom gradient, serif title, 10px label, arrow CTA, one accessible card link; mobile stacks |
| UI-46 | P2 | Home lookbook | Lookbook was a static three-image grid with no exploration, lightbox or touch/keyboard navigation | `components/common/lookbook-carousel.tsx`, `app/(storefront)/page.tsx` | DONE - 6-image snap carousel (3/2/1), arrows + progress, lazy images, lightbox with keyboard/focus/scroll handling; no autoplay |
| UI-47 | P2 | Catalogs | Large category info headers wasted height; filters were an inline bar rather than a persistent left rail | `shop/[category]`, `collections/[slug]`, `search`, `catalog-filters.tsx` | DONE - compact headers, sticky left filter sidebar, mobile Filters button/sheet; price/sort/availability wired; categories/collections navigation; colour/tags deferred |
| UI-48 | P2 | Catalogs | No all-products landing; the Shop nav exposed category and collection links only, so shoppers could not browse the full range in one place | `shop/page.tsx`, `shop-menu.tsx`, `mobile-menu.tsx`, `site-footer.tsx`, `catalog-filters.tsx` | DONE - `/shop` lists every published product with the same filters; Shop all jewellery in header/mobile/footer; Categories facet includes active All jewellery; sitemap and Shop breadcrumb updated |
| UI-49 | P2 | Shop filters | Link-based single-select sidebar with price buckets, no chips, no dynamic counts, limited sort options, and a basic mobile sheet | `shop/page.tsx`, `shop/*`, `lib/shop-filter.ts` | DONE - client-side multi-select facets with counts, price slider + inputs, full sort set, active chips, URL/back-forward state, empty state and full-height mobile drawer with live count/Clear/Apply |
| UI-50 | P2 | Catalog filters | The redesigned filter UI existed only on `/shop`; category, collection, search and wishlist still used the old rail or no filters | `shop/[category]`, `collections/[slug]`, `search`, `account/wishlist`, `shop/*` | DONE - shared `ShopCatalog` on every product listing; context titles/paths, q preservation on search, locked facets hidden, wishlist filters; same chips/counts/mobile drawer everywhere |
| UI-39 | P1 | Admin | Collections had no management screen; owner changes required code (`FR-ADM-05`) | `src/app/admin/collections/**`, `src/features/admin/collections-*`; hero/schedule wired to storefront | DONE - list/create/edit, archive/restore, IST schedule, storefront enforcement and hero image (`D-105`) |
| UI-40 | P1 | Admin | Size guides had no management screen and no data; the owner could not publish measurements (`FR-ADM-05`/`FR-CAT-08`) | `src/app/admin/size-guides/**`, `src/features/admin/size-guides-*`; PDP size-guide accordion | DONE - list/create/edit, grid editor, delete, active-category options (`D-106`) |
| UI-41 | P1 | Admin/Nav | Categories had no management screen; shop/mobile/footer/search category links were hardcoded (`FR-ADM-05`) | `src/app/admin/categories/**`; `shop-menu`, `mobile-menu`, `site-footer`, search page; PLP metadata | DONE - CRUD + archive guard, DB-driven category/collection nav, category SEO metadata (`D-107`) |
| UI-42 | P1 | Admin | Settings had code defaults and DB overrides but no admin screen or audit trail (`FR-ADM-10`/`FR-ADM-11`) | `/admin/settings`, `/admin/settings/audit`; `SettingAudit` | DONE - live settings hub, rupee inputs, RBAC, append-only audit + restore, announcement expiry (`D-108`); COD keys removed (`D-109`) |
| UI-43 | P1 | Checkout | COD had to be removed completely and checkout paused until Razorpay (`D-109`) | checkout files, settings, admin orders, policy/FAQ copy | DONE - COD UI/code/data removed; checkout shows a paused state; pan-India copy (`D-110`) |

## 4. Execution waves

| Wave | Contents | Status |
|---|---|---|
| A — Foundation | `UI-01`…`UI-05`, `UI-08`…`UI-10`, `UI-20` (tokens, primitives, skip link, system pages) | DONE |
| B — Navigation & home | `UI-06`, `UI-07`, `UI-17`, `UI-19` | DONE |
| C — Commerce screens | `UI-11`…`UI-13`, `UI-15`, `UI-16` | DONE (partials noted above) |
| D — Account & admin | `UI-14`, `UI-18` | DONE |

Dependencies (`UI-21`, `UI-22`, `UI-25`–`UI-28`, plus the availability filter) are handed to the
feature-building session; the UI session only prepares layout space where nothing needs inventing.

## 5. Verification (2026-11-22)

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 47/47 pass.
- `npm run build` — pass (33 routes).
- Runtime smoke: `/`, `/shop/necklaces`, `/product/dhulbiri-gold-necklace`,
  `/collections/dhulbiri`, `/cart`, `/search?q=dhulbiri`, `/login` → 200; unknown URL → 404.
- Menu bugfix re-verified via CDP at 320/360/390/768/1024/1280: mobile menu is full-viewport,
  closes and restores scroll/focus, Shop opens and outside-click closes, no horizontal overflow.
- Browser sign-off by the bridge person still required for visual feel.

### 2026-11-23 — Admin collections (`D-105`)

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 52/52 pass.
- `npm run build` — pass (35 routes, including `/admin/collections`,
  `/admin/collections/new`, `/admin/collections/[id]`).
- Smoke: `/collections` and `/collections/bridal` → 200; `/admin/collections` and
  `/admin/collections/new` → 307 to `/login` when signed out (auth guard).

### 2026-11-23 — Admin size guides (`D-106`)

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 58/58 pass.
- `npm run build` — pass (37 routes, including `/admin/size-guides`,
  `/admin/size-guides/new`, `/admin/size-guides/[id]`).
- Runtime query check: `getAdminSizeGuides` returned 0 (no guides yet); `saveSizeGuide` returned
  `EMPTY_ROW` and `DUPLICATE_COLUMN` before any write.
- Smoke: `/admin/size-guides` and `/admin/size-guides/new` → 307 to `/login` when signed out
  (auth guard).

### 2026-11-23 — Admin categories + DB-driven nav (`D-107`)

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 65/65 pass.
- `npm run build` — pass (39 routes, including `/admin/categories`,
  `/admin/categories/new`, `/admin/categories/[id]`).
- Runtime check: 9 categories read (5 live, 4 inactive); archive guard returned
  `CATEGORY_HAS_PRODUCTS` for Necklaces; invalid sort order returned `INVALID_SORT_ORDER` before a
  write; nav resolved 5 active categories and Festive / New Arrivals / Bridal.
- Smoke: `/` and `/shop/necklaces` → 200 (PLP title "Necklaces & Golpota | ONUSRI"); `/search` →
  200 with DB category chips; `/admin/categories` and `/admin/categories/new` → 307 to `/login`
  when signed out (auth guard).

### 2026-11-23 — Admin settings (`D-108`)

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 73/73 pass.
- `npm run build` — pass (41 routes, including `/admin/settings` and `/admin/settings/audit`).
- Runtime check: no-change save returned `changed: []`; a STAFF change to the GST rate returned
  `FORBIDDEN`; invalid paise and an invalid calendar date returned `INVALID_SETTING`; the audit log
  was empty; the existing `system.announcement` override is present.
- Smoke: `/` and `/cart` → 200 (announcement visible with no end date); `/admin/settings` and
  `/admin/settings/audit` → 307 to `/login` when signed out (auth guard).

### 2026-11-23 — COD removal + pan-India (`D-109`/`D-110`)

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 67/67 pass.
- `npm run build` — pass (41 routes).
- Smoke: `/`, `/cart`, `/faq`, `/shipping-returns`, `/terms`, `/privacy`, `/shop/necklaces` → 200
  with no COD copy and "Delivery across India"; `/checkout` → 307 to `/cart` when the bag is empty;
  `/admin/orders` and `/admin/settings` → 307 to `/login` when signed out.
- DB check: 0 COD orders; `CodRule`/`CodOtp` absent; no COD setting overrides; migration
  `20261123150000_remove_cod` applied.
- Historical COD decisions/meeting notes and the `CodRule`/`CodOtp` tables in old migrations are
  intentionally retained; `D-109`/`D-110` supersede them.

## 6. Definition of done (per fix)

- Uses semantic tokens; all states (hover/focus/active/disabled/loading/error).
- Responsive at 360 / 768 / 1280; touch targets ≥ 44px.
- WCAG 2.1 AA contrast; keyboard-operable; reduced-motion respected.
- Docs updated in the same session; typecheck + lint green.


