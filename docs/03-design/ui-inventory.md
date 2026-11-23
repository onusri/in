# UI Inventory (Screen-by-Screen)

**Status:** PROPOSED — implemented screens audited 2026-11-22 (`ui-audit.md`);
remaining screens build as features land.
**Last updated:** 2026-11-23

Each screen lists its purpose, key components, states, and acceptance notes. Component behaviour
is specified in `theme-instructions.md`. Journey references point to `02-product/user-journeys.md`.
Current gaps and priorities: [`ui-audit.md`](ui-audit.md). Build rules: [`ui-guardrails.md`](ui-guardrails.md).

---

## Global chrome

### Header (utility bar + main nav + search) — `D-077`/`D-078`/`D-079`/`D-095`
- **Utility bar:** 32px tall; Home/About/Blog (left) · shipping/COD note (center, `md+`) ·
  Login/Register/Contact (right). Signed-in: My account + Contact. Full-height square hover cells
  (`brand-hover`) sitting adjacent with no added gap; no radius, no vertical padding/margin
  (`D-078`, 44px exception).
- **Main nav:** Shop dropdown, Collections, Custom Design, Lookbook; `text-base` (16px) medium,
  20px gaps. At `lg+` the row is a 3-column grid (logo → nav → icons) so the nav is exactly
  centred; below `lg` it flexes logo left / icons right (`D-095`). The Shop dropdown categories and
  the Collections column read active categories and live collections from the DB (`D-107`).
- **Search:** click the header search icon → the **main row becomes one contained search field**
  (`D-080`/`D-083`): leading icon submits, in-field `X` clears, outside back-arrow closes; no text
  button. Autofocus, ESC/outside/back-arrow close, `GET /search`, prefilled from `q` on results.
  No separate search row, no search icon link, no page/menu search form.
- **Icons:** search trigger, account, wishlist (`sm+`), cart; mobile menu trigger (`<lg`). 24px
  lucide glyphs inside 44px targets; `surface-hover` icon cells (no brass tint).
- **Mobile:** About/Blog/Register and the center note collapse; the mobile menu carries the full
  navigation. Register uses the shared OTP flow (`D-066`).

### Footer
- **Layout (`D-099`):** five columns at `lg+` — brand + newsletter · Shop · Help · About · Contact.
  Contact moved out of the brand column so the right side is used; padding/gaps tightened.
- **Newsletter block:** compact email form inside the brand column (`Newsletter` label, “New pieces,
  quietly shared. No noise.”, email field + Subscribe, privacy consent note). Posts to the real
  subscriber backend (`D-097`/`D-098`); no WhatsApp substitute and no fake success.
- **Columns:** brand blurb; icon-led Contact column (address, hours, phones, WhatsApp, Facebook,
  map); Shop / Help / About link columns. The Shop column reads active categories + Collections
  from the DB (`D-107`). Link rows are 44px on coarse pointers and 36px on fine pointers; hover
  uses `accent-soft` (accessible red on olive).
- **Bottom bar:** copyright + Privacy / Terms legal links. Dark-surface focus rings use
  `brass-soft` for contrast. No public email/Instagram (`D-088`).

---

## Storefront

### Home (composition approved — `D-039`)
- **Purpose:** Brand impression + route to collections + bespoke funnel.
- **Sections (in order):** announcement bar → hero (lookbook, with highlight ribbon) → featured collections → new arrivals → best sellers → brand story → custom-design CTA → lookbook teaser → newsletter/WhatsApp → footer.
- **Hero headline (`D-089`, copy `D-103`):** static “Assamese jewellery, for ” + one rotating
  phrase at a time — “the festival.” / “the wedding.” / “the everyday.” — 3s loop, 200ms fade.
  Inline grid reserves the longest phrase (no layout shift); reduced motion shows the full static
  sentence. Desktop text block is wider (`max-w-4xl` hero, `max-w-2xl` subline): H1 ≤4 lines.
- **Hero highlight ribbon (`D-092`/`D-093`/`D-094`):** single-line olive strip attached to the hero's
  bottom edge with a lucide icon per highlight; shows the live free-shipping threshold
  (`commerce.freeShippingThresholdPaise`), COD availability (`cod.enabled`), the 7-day
  ready-to-ship return window, and “Designed in Duliajan, Assam”. Seamless 50s linear marquee,
  pauses on hover/focus; reduced motion shows a static, horizontally scrollable line. Never wraps.
- **States:** empty (pre-launch), loaded.
- **Perf:** hero image LCP-optimised; below-fold images lazy.

### Search — `/search?q=`
- **Purpose:** Find products by keyword across titles, descriptions, materials, occasions, and categories.
- **Entry:** click the **header search icon** to morph the header row into a single contained field
  (`D-080`/`D-083`); the page has no separate search form. Reopening on results prefills `q`.
- **Components:** result count, product grid, empty state with category suggestions (active
  categories from the DB, `D-107`).
- **SEO:** `noindex, follow`.

### Product Listing (PLP) — `/shop/[category]`, `/collections/[slug]`
- **Purpose:** Browse + filter + sort.
- **Components:** breadcrumb, title/description, filter drawer (price, occasion, metal, availability), sort, product grid, pagination/load-more, empty state.
- **Product card (`D-101`):** image with sale/made-to-order/sold-out badges and a floating wishlist heart; Inter-medium name; price; a quiet action rail with **Add to cart** (single variant) or **Choose options** (multi-variant), plus a **Quick view** icon opening one shared modal with variant choice, add to cart, wishlist, and full-details link. Actions are always visible (touch-safe), not hover-only.
- **States:** loading skeletons, empty results, filtered; card actions cover pending, added, sold out, and error.
- **Mobile:** filters in drawer; 2-col grid.

### Product Detail (PDP) — `/product/[slug]`
- **Purpose:** Convert.
- **Components:** gallery+zoom, title (Inter medium), price (+sale), rating summary, variant selector (size/length/metal), size-guide link/modal, stock status, quantity, add-to-cart, wishlist, delivery estimate, COD badge, trust strip (returns/authenticity), accordion (details/care/shipping), reviews, related products.
- **States:** default, variant selected, sold-out, low-stock, loading, error.
- **Mobile:** sticky add-to-cart bar.
- **SEO:** Product structured data, canonical, OG image.

### Cart (page + drawer)
- **Components:** line items (image, variant, qty stepper, remove), subtotal, GST note, shipping estimate, coupon field, checkout CTA, empty state (`Your bag is empty`), continue shopping.
- **States:** empty, populated, coupon applied/invalid, item out-of-stock.

### Checkout — `/checkout`
- **Steps:** Contact (guest/login OTP) → Shipping address (pincode validate) → Shipping method → Payment (Razorpay / COD).
- **Components:** order summary (sticky), stepper, form fields with validation, payment method selector, place-order button, error/retry.
- **States:** processing, payment failed (resume), COD unavailable, session expired.

### Order Confirmation — `/order/[id]/confirmation`
- Success message, order number, summary, delivery estimate, invoice link, tracking link, continue shopping.

### Account
- **`/account`** dashboard: recent orders, quick links.
- **`/account/orders`** list + **`/account/orders/[id]`** detail with status timeline + tracking + invoice.
- **`/account/wishlist`** grid of product cards (heart/add/quick view); removing the heart updates the saved state.
- **`/account/addresses`** CRUD.
- **`/account/profile`** contact details.

### Auth
- **`/login`, `/verify`** phone/email OTP; resend timer, error states.

### Custom Design — `/custom-design`
- Process explainer, lead times, form (occasion, budget, description, image upload, contact), consent, submit → confirmation.

### Content
- **`/blog`** list, **`/blog/[slug]`** article (rich text, share, related).
- **`/lookbook`** editorial gallery, `/lookbook/[slug]` (optional).

### Static/legal
- `/about`, `/contact` (confirmed details, WhatsApp/map/Facebook, no email), `/faq` (delivery, COD, returns, sizing, care), `/privacy`, `/terms`, `/shipping-returns` (draft policy copy, client/legal approval pending).

### System pages
- `404` (helpful nav/search), `500`, offline, maintenance.

---

## Admin (`/admin`, auth-protected)

### Dashboard
- Today's orders, revenue, low-stock alerts, new design requests, quick links.

### Products
- **List:** search/filter/status, bulk actions.
- **Create/Edit:** title, slug, description (rich text), category/collection, images (upload/reorder/alt), variants (size/length/metal + price + SKU + stock), status (draft/published), SEO fields.
- **States:** validation errors, unsaved-changes guard.

### Orders
- **List:** filter by status/date/payment, search by order/phone.
- **Detail:** customer, items, payment (Razorpay/COD), addresses, timeline, actions (confirm, mark packed, ship + tracking, cancel, refund), print invoice/packing slip.

### Newsletter
- Subscriber list (email, status, source, joined), subscribed/total counts, active-subscriber CSV
  export. Sending campaigns and double opt-in await ZeptoMail (`D-098`, `UI-35`).

### Inventory
- Per-variant stock adjust, low-stock view.

### Collections
- **List:** search, current/archived/all view, state badges (live, scheduled, ended, hidden,
  archived), linked product count. `D-105`.
- **Create/Edit:** name, slug, description, hero image URL (local/ImageKit), visibility, IST
  start/end dates, archive/restore. Hero image appears on `/collections`; the existing artwork map
  is the fallback.
- Products are assigned from the product editor. Manual ordering is not available yet: `/collections`
  keeps a curated order and sorts new collections after it.

### Size Guides
- **List:** search, category filter, guide/category/unit/row count.
- **Create/Edit:** name, category (active only), unit, notes, column/row grid editor; delete with
  confirmation. One guide per category (`D-106`); the product page renders the guide for its
  category.

### Categories
- **List:** search, current/archived/all, state badges (live, hidden, archived), sort order, product
  count. `D-107`.
- **Create/Edit:** name, slug, description, SEO title/description, sort order, visibility;
  archive/restore. Archiving is blocked while products reference the category.
- Shop dropdown, mobile menu, footer Shop column, and search chips read active categories from the
  DB; PLP metadata uses the SEO fields. Category image and parent stay unused (flat v1 taxonomy).

### Coupons
- CRUD: code, type (flat/percent), value, min order, date window, usage limit.

### Design Requests
- Inbox list + detail (images, contact, status: new/contacted/quoted/won/lost).

### Content
- Blog posts (rich text, categories, SEO, publish), lookbook items.

### Customers
- List, order history, contact.

### Settings (config-first — `D-031`/`D-032`)
- **Built (`D-108`):** grouped hub for live registry keys — Tax (default GST rate), Shipping &
  commerce (free/ flat), Cash on delivery (enabled, cap), Announcement (text, IST end date).
  Paise-backed values use rupee inputs.
- **Validation/UX:** registry Zod validation, inline errors + summary, Default/Custom badges,
  COD-disable confirmation; no-op saves report "No changes".
- **RBAC:** OWNER edits all; STAFF edits only `system.announcement` + end date (server-enforced).
- **Audit:** append-only `SettingAudit` at `/admin/settings/audit` (owner-only) with one-click
  restore; restores are audited too.
- **Hidden for now:** store name/currency/contact email, tax-inclusive flag, SEO defaults, and
  maintenance mode stay non-editable until wired. No secrets.

---

## Acceptance notes

- Every list has an **empty state** and **loading state**.
- Every destructive action confirms.
- Every form validates inline and on submit, with a clear error summary.
- Admin is usable on tablet; storefront is optimised for mobile first.
