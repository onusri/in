# UI Audit — Storefront & Admin

**Status:** CONFIRMED — Waves A–D executed 2026-11-22; remaining items and dependencies tracked below.
**Last updated:** 2026-12-01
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
| UI-51 | P2 | Catalogs | Listing headers used a separate section `ChapterLabel` + `text-h2` title + isolated count instead of the compact single-line editorial strip | `shop-catalog.tsx`, `search/page.tsx`, `account/wishlist/page.tsx` | DONE - shared `CatalogTitleBar` on every listing; `label` prop dropped (`D-125`); revised same-day to the quiet grammar — transparent on bone, ink serif sentence-case title, muted count, `brass-soft` hairline, 64px — after the olive band read as a third dark band stealing focus (`D-126`) |
| UI-52 | P1 | PDP | PDP buried the purchase below an oversized `text-h1` title, cover-cropped gallery with no lightbox, a single unlabeled variant badge, and a lone related card in a 4-column void | `product/[slug]/page.tsx`, `product-gallery.tsx`, `product-lightbox.tsx`, `variant-selector.tsx`, `wishlist-button.tsx`, `product-grid.tsx` | DONE - first-viewport 52/48 buy interface (`D-127`): sticky contain gallery + lightbox, grouped variant selectors with disabled combos, price/compare/discount/GST, availability line, `text-h3` title, trust grid, compact specs, chevron accordions, balanced related layout |
| UI-53 | P2 | Lookbook | Lookbook page was a static hero + 4 thumbnails underselling the house | `lookbook/page.tsx`, `lookbook/lookbook-gallery.tsx` | DONE - editorial spread flow (cover, 4 chapters, craft band, shop-the-edit CTA); all 9 jewellery-fit local photos, outfit files excluded (`D-132`); figures open the shared lightbox |
| UI-54 | P1 | Auth & profile | OTP-only sign-in with no password, no name capture, read-only profile, and no checkout profile gate | `login/page.tsx`, `forgot-password/page.tsx`, `account/profile/page.tsx`, account layout/overview, `checkout/page.tsx`, profile/password/checkout forms | DONE - password + OTP tabs, reset via one-time code, post-create name prompt, editable name, add/change password, account prompts, checkout name step (`D-145`) |
| UI-55 | P1 | Auth | `/signup` redirected to `/login`, which showed a Password tab but no way to create a password; no dedicated register page | `register/page.tsx`, `register/layout.tsx`, `login/page.tsx`, `signup/page.tsx`, `top-bar.tsx` | DONE - dedicated OTP-only `/register`, header + legacy links point to it, login is for returning users with a create-account link, registration lands on the profile prompt (`D-146`) |
| UI-56 | P1 | Auth | All three auth pages offered a direct Continue/Verify button with no code-request step; no resend or change-identifier controls | `login/page.tsx`, `register/page.tsx`, `forgot-password/page.tsx`, `use-otp-request.ts`, `otp-actions.ts`, `otp-service.ts` | DONE - send → verify steps, 30s resend countdown, change identifier, 5-minute expiry copy, dev-code hint, challenge-backed single-use verification (`D-147`) |
| UI-57 | P1 | Auth | Registering with an existing email/phone silently signed into the existing account, looking like a new account was created | `register/page.tsx`, `account/page.tsx`, `lib/auth.ts` | DONE - one-session `isNewUser` claim; new accounts go to the profile prompt, existing accounts land on the account notice "already have an account" with no duplicate and unchanged details (`D-148`) |
| UI-58 | P1 | Account | Old tab-bar account was a generic dashboard, not a boutique room | `account/layout.tsx`, `account-nav.tsx`, `account/page.tsx`, `account/profile`, `account/security`, `account/orders`, `account/returns`, `account/notifications` | DONE - two-column shell with grouped rail + mobile list, personalised overview, real-name profile, security page, status-filtered cards, honest returns desk + notifications register; no mocks (`D-149`) |
| UI-59 | P1 | Auth | Wrong credentials/OTP appeared to reload with no message because Auth.js returns HTTP 200 + `error`; malformed phone/email was only rejected server-side | `login/page.tsx`, `register/page.tsx`, `forgot-password/page.tsx`, `auth-result.ts`, `identifier.ts` | DONE - `isSignInFailure` handles missing/error/session results; inline credential + code errors; shared identifier validation before send/sign-in with `aria-invalid` (`D-150`) |
| UI-60 | P1 | Support | No dedicated support entry; contact page mixed store visits with order-support copy; no customer/guest ticket UI | `support/page.tsx`, `support/t/[token]/page.tsx`, `account/support/*`, `support-request-form.tsx`, support nav/footer links, `contact/page.tsx` | DONE - dedicated `/support` hub clearly split from `/contact`; signed-in/guest intake, order link, guest private link + copy, account history/thread/reply, nav/footer/sitemap links (`D-155`) |
| UI-61 | P1 | Resilience | DB outage produced a Suspense-boundary 500 and console overlay; no degraded state in the shell | `(storefront)/layout.tsx`, `support/page.tsx`, `db-resilience.ts`, `/api/health` | DONE - 30s circuit breaker, visible degraded banner, support WhatsApp/call outage notice, sanitized transition logs, 503 health probe (`D-158`) |
| UI-62 | P1 | Admin | Support tickets had no admin inbox; staff could not view, note, reply, assign or change status without developer help (`FR-SUP-04`) | `admin/support/**`, `features/support/support-admin-*`, `admin-nav.tsx`, `features/admin/auth.ts` | DONE - filtered list, thread with marked internal notes, public/internal replies, status/priority/assignee controls, active `AdminUser` actor bridge, ticket-timeline audit (`D-175`); email/SLA/attachments/canned replies deferred (`D-131`) |
| UI-63 | P2 | Header/mobile menu | Mobile menu was a plain full-screen link list: cramped two-column category/collection grids, small uppercase groups, and no brand hierarchy or editorial moment | `components/layout/mobile-menu.tsx` | DONE - editorial index (`D-173`): wordmark lockup + round close, brass-ruled Shop lead with circular arrow, numbered category rows, 2×2 serif collection tiles, balanced Discover/Help/Account grid, quiet location/delivery footer, 200ms fade-rise; all URLs and focus/ESC/scroll behaviour preserved |
| UI-64 | P2 | Interaction | Hover affordances had no touch counterpart: tapping buttons, links and product cards produced no visible response; iOS Safari also suppresses `:active` without a touch listener | `src/app/globals.css`, `src/components/common/touch-feedback.tsx`, `src/app/layout.tsx` | DONE - universal touch press (`D-174`): 75% opacity on controls, 90% image brightness inside controls, 98% scale when motion is allowed, `data-no-press` opt-out, one passive `touchstart` unlock; desktop hover unchanged |
| UI-65 | P1 | Admin | Only the seed created admins; the owner could not onboard or remove support staff, and stale JWT roles kept access after deactivation (`Q-025`, `FR-ADM-08`) | `admin/staff/**`, `features/admin/staff-*`, `features/admin/auth.ts`, admin action/export guards | DONE - owner-only list/create/role/activate-deactivate, OTP-only (no passwords), unique immutable email, self + last-owner guards; admin authority now resolves the active `AdminUser` per request so deactivation/demotion revokes access immediately (`D-176`) |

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

### 2026-11-24 — Catalog title strip (`D-125`)

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 76/76 pass.
- Smoke on the running dev server: `/shop` → 200 (strip with 6 pieces); `/shop/necklaces`,
  `/collections/bridal`, `/search?q=dhulbiri`, `/search` → 200 with the strip;
  `/account/wishlist` → 307 to `/login` when signed out (auth guard).
- Rendered `/shop` HTML verified: breadcrumb → single-line olive strip (h1 + live count) →
  filter grid inside the same container. No filter, card, or header changes.

### 2026-11-24 — Catalog title strip quiet revision (`D-126`)

- Bridge review: the shipped olive band photographed as a third dark band competing with
  the header and pulling focus off the products; all-caps Cinzel Decorative contradicted
  the sentence-case heading rule (`03-design/design-language.md` §3).
- Fix reuses existing tokens only — no new colour plate (`D-049`/`D-051`, `D-081`).
- `npm run typecheck` — pass. `npm run lint` — pass.
- Smoke: `/shop`, `/shop/necklaces`, `/collections/bridal`, `/search?q=dhulbiri` → 200 with
  the quiet strip; old olive-strip markup confirmed absent from rendered `/shop` HTML.

### 2026-11-24 — PDP redesign (`D-127`)

- Scope: `/product/[slug]` route + PDP-owned components only (`product-gallery`,
  `product-lightbox`, `variant-selector`); additive optional props on `WishlistButton`
  (`className`) and `ProductGrid`/`ProductGridClient` (`className`); data-only additive
  exposure of option groups + `optionValueIds` (no schema change). No header/home/listing
  changes; cart/wishlist/pricing logic untouched.
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 85/85 pass (9 new
  `variant-combinations` unit tests).
- Smoke on the running dev server: `/product/dhulbiri-gold-necklace` → 200. Rendered HTML
  verified: single h1 (`text-h3`), `52fr/48fr` grid, sticky contain gallery, `Length` option
  group from live data, in-stock availability line, wishlist `h-12`, divided accordions,
  1-item related constrained to two columns, JSON-LD intact.
- Viewport note: title-to-Add-to-cart block fits at 768px height; full panel incl. specs fits
  at 900px and above; gallery height capped via `clamp()` so imagery stays large without
  pushing the panel. Honest limit, not a defect — recorded here.
- Remaining: visual sign-off at 1920×1080 / 1600×900 / 1366×768 / 360×800 by the bridge
  person; gallery lightbox fulfils the lightbox portion of `UI-24` (coupon/pagination/
  availability stay open).

### 2026-11-24 — Lightbox magnifier revision (`D-128`)

- Bridge feedback: zooming in the shipped lightbox produced scrollbars. Zoom is now a
  hover magnifier (cursor-following pan, `overflow-hidden` always, no click toggle, no
  zoom buttons); touch keeps drag-pan / swipe / tap-toggle.
- `npm run typecheck` — pass. `npm run lint` — pass. `/product/bridal-cocktail-ring` → 200
  with no zoom-button markup and no pre-applied scale in the server HTML.
- Pointer behaviour (hover pan smoothness, touch tap/swipe) needs a real browser pass by
  the bridge person — recorded here, not assumed.

### 2026-11-24 — Related cards back to standard size (`D-129`)

- Bridge review: card heights differed between the 3/4-column contexts. Cause: the
  `D-127` two-column constraint enlarged 1–2 related cards beyond shop size; the rest is
  inherent width-driven 1:1 scaling (locked `D-117`). Fix: constraint reverted — all grids
  share identical responsive columns. Literal fixed-px heights rejected (spec conflict +
  mobile proportionality).
- `npm run typecheck` — pass. `npm run lint` — pass. PDP renders 200 with the standard
  grid and no constraint classes.

### 2026-11-24 — Lookbook page rebuilt (`D-132`)

- Static hero + 4 thumbnails replaced with an editorial spread flow (cover, 4 chapters,
  craft band, shop-the-edit CTA). All 9 jewellery-fit local photos curated — 3 shown for
  the first time (`earrings-market`, `bangle-gold-single`, `necklace-kundan-set`); 5
  lehenga/outfit files excluded (`D-103`); no stock downloads; `C-09` recorded for more.
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 85/85 pass.
  `npm run build` — pass. `/lookbook` → 200 with cover, all chapters, craft band, CTAs,
  and lightbox triggers verified in HTML.

### 2026-11-24 — Listing skeleton audit (no new decision — conformance to `D-124`/`D-126`)

- Findings: `shop/[category]` and `collections/[slug]` skeletons still showed the old
  header (title + description + isolated count), a filter bar instead of the sidebar rail,
  and `aspect-[4/5]` card mats while product cards are 1:1; `/shop`, `/search`, and
  `/account/wishlist` had no `loading.tsx` at all; cart skeleton grid gaps and summary
  shape drifted from the page.
- Fix: shared `CatalogLoadingSkeleton` (breadcrumb + quiet strip + mobile filter button +
  desktop sidebar rail + 1:1 card skeletons with action rows) used by all five listing
  loading states; wishlist variant omits the breadcrumb and renders 4 cards; cart
  skeleton matches the page grid, header count, and bordered summary card.
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 85/85 pass.
  `npm run build` — pass, all routes intact.

### 2026-11-24 — Image + loading performance pass (`D-133`)

- Images: shared brand-toned blur placeholder on every `next/image` (cards, gallery,
  lookbooks, collections, story/about/custom, cart, order, quick-view); `priority` kept
  on LCP (home/lookbook heroes, PDP main); explicit `loading="lazy"` below the fold;
  `sizes` verified per grid; AVIF-first via `next.config`; home hero alt rewritten
  jewellery-only (`D-103`). Decorative monograms and print packing-slip left alone.
- Loading: new `loading.tsx` for home, collections index, and checkout; shared
  `ProductCardSkeleton` extracted for reuse. Account pages skipped (user-scoped, fast).
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 85/85 pass.
  `npm run build` — pass. Smoke: `/`, `/collections`, `/checkout`, `/shop`,
  `/lookbook` → 200; blur placeholder confirmed in rendered `/shop` HTML.

### 2026-11-24 — Home testimonials section (`D-134`)

- New chapter 05 "Happy customers / What customers say" between brand story (04) and
  bespoke (renumbered 06; lookbook 07); native snap-track quote carousel with photo
  avatars (downloaded Pexels portraits, credited), star ratings, arrows, progress, and
  counter; no autoplay; reduced motion respected.
- Demo quotes/names flagged in code and docs; genuine reviews + photo consent logged as
  `C-36`; stale "Kesaxun bride" home carousel caption corrected to "The bridal edit"
  (`D-121` compliance).
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 85/85 pass.
  `npm run build` — pass. `/` → 200 with section, all 3 photos, and 05 numbering
  verified in HTML.

### 2026-11-24 — Bag terminology unified (`D-135`)

- Buttons said "cart" while the page title and `site-copy.md` already said "bag".
  Customer-facing copy unified: Add to bag, Added to your bag, View bag, header
  `Bag (N items)`, cookie copy; living copy docs (`site-copy.md`,
  `content-style-guide.md`, `ui-inventory.md`, `theme-instructions.md`,
  `design-language.md`, guardrails register) aligned. Routes, code identifiers, DB,
  requirement IDs, and historical records keep `cart`.
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 85/85 pass.
  PDP + PLP render 200 with "Add to bag" and zero "Add to cart" leftovers.

### 2026-11-24 — Title strip rollout to Bag + Collections (`D-136`)

- Bag and collections index still used the old `ChapterLabel` + display-title headers.
  Both now use the shared quiet strip with breadcrumbs (bag: piece count; collections:
  collection count with the standfirst kept as a lede). Header ghost link moved into the
  order summary as Continue shopping; empty-bag message steps down to h2; skeletons
  updated. Editorial/split pages and checkout intentionally untouched.
- `npm run typecheck` — pass. `npm run lint` — pass. `/cart` and `/collections` → 200
  with strip, breadcrumb, and counts verified in HTML (populated-bag summary link
  verified statically — the dev bag is empty).

### 2026-11-24 — Bag quick-view drawer (`D-137`)

- Header bag icon opened the full `/cart` page; adding to bag left the customer
  staring at a button. Now: native-dialog sheet (full-screen mobile, 28rem rail),
  full line list with compact steppers + remove, live count + subtotal (incl. GST),
  View bag / Checkout, auto-open on every add-to-bag (quick view closes first).
  State in one provider; lazy `fetchCart` on open (no query until asked); dialog
  gives focus trap + Escape + focus return; slide-in is motion-safe.
- Build broke mid-task: unconditional `createPortal(..., document.body)` crashed
  prerendering (`document is not defined`). Fixed via `useSyncExternalStore`
  client-only mount (no lint-forbidden set-state-in-effect, no hydration mismatch).
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 85/85 pass.
  `npm run build` — pass. Home renders 200 with the drawer trigger in the header.
  Drawer open/fetch/select flows need a real browser pass — recorded here.

### 2026-11-24 — Drawer auto-open removed (`D-138`)

- Issue: the drawer popped open after every add-to-bag, nagging on repeat adds.
- Fix: manual open only (header trigger); inline confirmation restored on all three
  add paths with error styling kept distinct from success.
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 85/85 pass.
  `npm run build` — pass.

### 2026-11-24 — Drawer data goes optimistic + cached (`D-139`)

- Issue: every drawer open and every stepper tap cost full server roundtrips plus a
  whole-page `router.refresh()`.
- Fix: cached bag in provider (instant reopen + silent refresh); `useOptimistic`
  steppers converging via one silent refetch; context-driven header count from
  mutation results; no `router.refresh()` in cart flows (bag page unaffected — it stays
  server-rendered and fresh per navigation).
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 85/85 pass.
  `npm run build` — pass. Home renders 200 with the trigger.

### 2026-11-24 — Sitewide toast system, unwired (`D-140`)

- Reusable `ToastProvider` in the root layout (all routes, incl. admin): queue-capped
  newest-first toasts with title/description/variant/action/duration, 4.5s auto-dismiss
  with hover/focus pause, progress hairline, 44px close, `status`/`alert` semantics.
- Positioned bottom-center clearing the mobile sticky buy bar; pointer-transparent
  viewport, never takes focus, never blocks exploration. Deliberately NOT integrated
  into any action — expected first uses: post-add-to-bag View-bag prompt, wishlist
  add, small-action confirmations.
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 92/92 pass
  (7 new queue unit tests). `npm run build` — pass. Home renders 200 (viewport mounts
  empty — zero visual change until first use).

### 2026-11-24 — Toast integrations, best-fit only (`D-141`)

- Wishlist toggle toasts (save + View-wishlist action; silent inside the quick-view
  dialog); PDP add-to-bag toasts (replaces inline success; errors stay inline).
  Cards, quick-view, and newsletter keep their existing inline feedback — no double
  announcements.
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 92/92 pass.
  `npm run build` — pass. PDP + home → 200. Toast timing/feel needs a browser pass.

### 2026-11-24 — Toast audit closed, primitive recorded (`D-142`)

- Full action audit: every other flow already has correct in-context feedback
  (cards button state, quick-view/newsletter inline, address/cart visible changes,
  auth inline + redirect, admin internal conventions) — toasts there would double
  or hide. No further integrations; onusri-project skill now names the toast
  primitive as canonical so future sessions reuse it instead of inventing anew.
- No code changed; verification is the `D-141` green run (typecheck/lint/tests
  92/92/build all passing).

### 2026-11-24 — Footer Policies column (`D-143`)

- Six columns at `lg+`: Policies lists Disclaimer, Shipping, Privacy, Terms,
  Returns & Refunds, Cancellation, Exchange — every link lands on a real page
  covering it; Buyback omitted until the business confirms such a policy.
  Help trimmed to Contact / FAQ / Size Guide. Bottom-bar Privacy/Terms stay.
- `npm run typecheck` — pass. `npm run lint` — pass. `/shop` → 200 with the new
  column and zero dead policy links in HTML.

### 2026-11-24 — Bottom bar payment marks (`D-144`)

- Bottom bar swaps duplicated Privacy/Terms links for UPI/Visa/Mastercard/RuPay
  acceptance marks (downloaded brand SVGs on white pills; licences recorded).
  No live-payment claim while checkout stays paused.
- `npm run typecheck` — pass. `npm run lint` — pass. `/shop` → 200 with marks
  rendered and no bottom-bar legal nav.

### 2026-11-24 — Customer account portal rebuilt (`D-149`)

- Old tab-bar account retired for a boutique room: 240px grouped rail with identity
  + bottom sign-out (desktop), stacked identity + vertical list (mobile). New
  overview (greeting, 3 real stats, recent 3 with covers, quick links), Personal
  Information (real name edit), Login & Security (real password set/change),
  status-filtered order cards, order-detail returns CTA, honest Returns desk
  (policy + eligible DELIVERED orders + WhatsApp/call initiation, no RMA backend)
  and Notifications register (always-on transactional + newsletter path, no
  toggles). No mock data, no fake submissions, no invented fields.
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 92/92 pass
  (parallel session may have added suites since). `npm run build` — pass.
  Signed-out requests correctly redirect to `/login`; full visual + interaction
  pass needs a signed-in browser session (bridge QA).
- Note: a parallel session is active in auth/profile territory (`D-145`–`D-148`);
  overlapping files verified intact at handover; coordinate before converging.

### 2026-11-24 — Universal form system + address drawer (`D-151`)

- Shared `Field` (label/required/hint/error), `Checkbox` (native, 44px, brand
  accent), and `Drawer` (native dialog rail + sticky footer + guard-routed close)
  primitives; address editor moved into the drawer with dirty-disabled Save,
  discard confirmation, inline delete confirmation, proper autocomplete/input
  types, and a read-only India row. Inputs stay at the established `h-11`
  (44px touch targets beat the brief's 48–52px suggestion — documented, not silent).
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — pass.
  `npm run build` — pass. `/account/addresses` resolves behind auth; no
  fabrication — all writes go through the existing address actions.

### 2026-11-24 — Address drawer refinement (`D-152`)

- Hints moved below inputs (Field default — no more hint-driven misalignment);
  phone gets an integrated +91 prefix with paste normalisation before Zod checks;
  state is a datalist of Indian states/UTs; country is a read-only Field; disabled
  buttons use solid `bg-border`/`text-muted` instead of 50% opacity.
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — pass.
  `npm run build` — pass. Signed-in browser pass still with the bridge person.

### 2026-11-24 — Premium mini-cart refinement (`D-153`)

- 480px rail, linked 80px thumbs, right-aligned prices + struck compare-at totals,
  sold-out/low-stock stepper states, live threshold-driven shipping meter with an
  unlocked success state, sticky footer with solid-olive checkout CTA, and the
  "Your bag is waiting" empty state. Threshold read live (DB override aware) —
  never hardcoded.
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — pass.
  `npm run build` — pass. Browser feel pass belongs with the bridge person.

### 2026-11-26 — Mobile menu refinement (`D-172`, UI/UX polish, drawer only)

- Two-column Jewellery/Collections (live data) + single-column Explore/Support/Account;
  all URLs preserved. `surface-hover` tap states, focus rings, `drawer-in` entrance,
  notch insets, `overscroll-contain`. Trigger/portal/trap/ESC/scroll-lock unchanged.
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 128/128 pass.
  `npm run build` — pass. Bridge device pass pending.

### 2026-11-26 — Support conversation section (`D-163`, UI/UX polish, detail scope only)

- Headers (account + guest): arrow back-link, wrapping balanced subject, last-activity
  date, honest per-status note; no invented reference/SLA/staff names. Timeline: avatar
  rows, brand monogram + `brass-soft/20` for Onusri, centered system dividers.
  Composer: heading, 5 rows, live count, empty-submit guard, `key`-remount clearing.
  Badge/list/sidebar/header/footer untouched; attachments deferred (no backend).
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 122/122 pass.
  `npm run build` — pass. Bridge thread/reply/responsive pass pending.

### 2026-11-26 — Support page polish (`D-162`, UI/UX polish, no palette/behaviour change)

- Hero rhythm + `max-w-2xl` readability; signed-in banner stacks on mobile; form grouped
  into `Your details` / `Request details`; topic full-width when unlinked; `lg` full-width-mobile
  submit; sidebar dividers + focus rings + 44px rows. No new colours/fonts/routes; attachments
  omitted (no backend — see `UI-24`).
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 122/122 pass.
  `npm run build` — pass. Bridge visual pass at 360/768/1280 pending.

### 2026-11-26 — Auth copy tightening (`D-161`, UI/UX polish, no behaviour change)

- Register/login/forgot descriptions shortened to one line each; register step-2 is now
  `Verify & continue`; existing-account notice keeps the explicit `D-148` sign-in notice with
  shorter wording; profile welcome is `Add your name` / `Save your name to continue.`;
  security page drops the `How sign-in works` mechanics block. No flow, schema, or validation
  change (`D-145`–`D-148`, `D-150` intact); living copy deck updated.
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 122/122 pass.
  `npm run build` — pass. Browser copy pass belongs with the bridge person.

### 2026-11-30 — Cached public shell, client-side personalisation (`D-164`, feature session)

- Public pages (home/shop/category/collections/PDP/content) are now ISR-cacheable
  (`revalidate = 60`, PDP/category/collection `generateStaticParams`); Vercel functions
  pinned to `bom1`. Personalisation moved off the server shell: bag count loads on mount
  through the existing drawer provider, wishlist hearts/badge and the utility-bar
  sign-in state load via one `fetchWishlistState` action in a new `CustomerProvider`.
- Visual system unchanged (same tokens/primitives/targets). Timing trade-off accepted in
  `D-164`: the bag/wishlist badges and "My account" appear after a ~100–300ms client fetch
  on full page loads; a boolean sessionStorage hint keeps the utility bar stable for
  returning signed-in visitors (no PII stored). Badges are absolutely positioned — no CLS.
  Filter deep-links apply URL state on mount (one-frame default-filter flash on filtered
  deep links only). Wishlist toggles no longer purge public page caches.
- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 123/123 pass.
  `npm run build` — pass; public routes prerender/ISR, personal routes stay dynamic.
  Prod smoke: home/shop/PDP/category served `x-nextjs-cache: HIT`, `/api/health` DB up.
  Signed-in browser feel pass (badge timing, utility-bar swap) belongs with the bridge person.

### 2026-12-01 - Mobile menu editorial index (`D-173`, UI/UX polish, drawer only)

- Rebuilt the panel as a boutique index: wordmark lockup + round close, brass-ruled
  "Shop all jewellery" lead with a circular arrow, numbered category rows, 2×2 Cinzel
  collection tiles, a balanced Discover/Help/Account grid, and a quiet
  "Designed in Duliajan, Assam · Pan-India delivery" footer line. Added a `menu-in`
  entrance token (200ms fade + 8px rise) to `globals.css`.
- Live `categories`/`collections` props and every URL preserved; trigger, portal, focus trap,
  ESC + focus return, body scroll lock, safe-area insets, `surface-hover` states and 44px
  targets unchanged. Desktop header/footer untouched; no new colours, fonts, routes or data.
- `npm run typecheck` - pass. `npm run lint` - pass. `npm test` - 128/128 pass.
  `npm run build` - pass. Prod screenshots at 360/390/768 verified the layout, empty-data
  fallback and no horizontal overflow.

### 2026-12-01 - Universal touch press feedback (`D-174`, UI/UX polish, global interaction)

- Added a touch/hybrid media block in `globals.css`: `:active` dims links, buttons, input buttons,
  `[role="button"]`, summaries and checkbox/radio labels to 75% opacity; images inside controls dim
  to 90% brightness; controls scale to 98% only under `prefers-reduced-motion: no-preference`.
  `data-no-press` opts a component out.
- `components/common/touch-feedback.tsx` (mounted once in the root layout) adds a passive
  `touchstart` listener so iOS Safari applies `:active`. No per-component tap handlers.
- Desktop hover behaviour and existing component active styles are unchanged. Playwright mobile
  emulation (390px) verified link 0.75 opacity, button 0.75 + 0.98 scale, summary/checkbox label
  0.75, image brightness 0.9; reduced motion keeps opacity/filter and drops scale; desktop stays
  opacity 1. `npm run typecheck` - pass. `npm run lint` - pass. `npm test` - 128/128 pass.
  `npm run build` - pass after a transient DB retry.

## 6. Definition of done (per fix)

- Uses semantic tokens; all states (hover/focus/active/disabled/loading/error).
- Responsive at 360 / 768 / 1280; touch targets ≥ 44px.
- WCAG 2.1 AA contrast verified; keyboard-operable; reduced-motion respected.
- Docs updated in the same session; typecheck + lint green.


