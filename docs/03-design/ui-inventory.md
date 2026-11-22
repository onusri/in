# UI Inventory (Screen-by-Screen)

**Status:** PROPOSED — implemented screens audited 2026-11-22 (`ui-audit.md`);
remaining screens build as features land.
**Last updated:** 2026-11-22

Each screen lists its purpose, key components, states, and acceptance notes. Component behaviour
is specified in `theme-instructions.md`. Journey references point to `02-product/user-journeys.md`.
Current gaps and priorities: [`ui-audit.md`](ui-audit.md). Build rules: [`ui-guardrails.md`](ui-guardrails.md).

---

## Global chrome

### Header (utility bar + main nav + search) — `D-077`/`D-078`/`D-079`
- **Utility bar:** 32px tall; Home/About/Blog (left) · shipping/COD note (center, `md+`) ·
  Login/Register/Contact (right). Signed-in: My account + Contact. Full-height square hover cells
  (`brand-hover`) sitting adjacent with no added gap; no radius, no vertical padding/margin
  (`D-078`, 44px exception).
- **Main nav:** Shop dropdown, Collections, Custom Design, Lookbook.
- **Search:** click the header search icon → the **main row becomes one contained search field**
  (`D-080`/`D-083`): leading icon submits, in-field `X` clears, outside back-arrow closes; no text
  button. Autofocus, ESC/outside/back-arrow close, `GET /search`, prefilled from `q` on results.
  No separate search row, no search icon link, no page/menu search form.
- **Icons:** search trigger, account, wishlist (`sm+`), cart; mobile menu trigger (`<lg`).
- **Mobile:** About/Blog/Register and the center note collapse; the mobile menu carries the full
  navigation. Register uses the shared OTP flow (`D-066`).

### Footer
- Brand blurb, confirmed contact block (phones, WhatsApp, address, hours, map, Facebook), and
  Shop / Help / About / Legal columns. No public email/Instagram (`D-088`).

---

## Storefront

### Home (composition approved — `D-039`)
- **Purpose:** Brand impression + route to collections + bespoke funnel.
- **Sections (in order):** announcement bar → hero (lookbook) → featured collections → new arrivals → best sellers → brand story → custom-design CTA → lookbook teaser → newsletter/WhatsApp → footer.
- **States:** empty (pre-launch), loaded.
- **Perf:** hero image LCP-optimised; below-fold images lazy.

### Search — `/search?q=`
- **Purpose:** Find products by keyword across titles, descriptions, materials, occasions, and categories.
- **Entry:** click the **header search icon** to morph the header row into a single contained field
  (`D-080`/`D-083`); the page has no separate search form. Reopening on results prefills `q`.
- **Components:** result count, product grid, empty state with category suggestions.
- **SEO:** `noindex, follow`.

### Product Listing (PLP) — `/shop/[category]`, `/collections/[slug]`
- **Purpose:** Browse + filter + sort.
- **Components:** breadcrumb, title/description, filter drawer (price, occasion, metal, availability), sort, product grid, pagination/load-more, empty state.
- **States:** loading skeletons, empty results, filtered.
- **Mobile:** filters in drawer; 2-col grid.

### Product Detail (PDP) — `/product/[slug]`
- **Purpose:** Convert.
- **Components:** gallery+zoom, title, price (+sale), rating summary, variant selector (size/length/metal), size-guide link/modal, stock status, quantity, add-to-cart, wishlist, delivery estimate, COD badge, trust strip (returns/authenticity), accordion (details/care/shipping), reviews, related products.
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
- **`/account/wishlist`** grid with move-to-cart/remove.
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

### Inventory
- Per-variant stock adjust, low-stock view.

### Categories & Collections
- CRUD, ordering, assign products.

### Size Guides
- CRUD, attach to categories.

### Coupons
- CRUD: code, type (flat/percent), value, min order, date window, usage limit.

### Design Requests
- Inbox list + detail (images, contact, status: new/contacted/quoted/won/lost).

### Content
- Blog posts (rich text, categories, SEO, publish), lookbook items.

### Customers
- List, order history, contact.

### Settings (config-first — `D-031`/`D-032`)
- Grouped hub: Store, Tax, Shipping, COD, Payments, Commerce, Content, SEO, Notifications, Access, System.
- Inline validation + help text, preview for content, confirmation for dangerous changes.
- **RBAC:** OWNER edits all; STAFF limited to catalogue/orders/content (enforced server-side).
- **Audit log** view (who/what/when, before→after) with one-click revert.
- Danger guards: cannot disable all payment methods, set invalid tax, or delete a non-empty category.
- No secrets ever shown or editable here.

---

## Acceptance notes

- Every list has an **empty state** and **loading state**.
- Every destructive action confirms.
- Every form validates inline and on submit, with a clear error summary.
- Admin is usable on tablet; storefront is optimised for mobile first.
