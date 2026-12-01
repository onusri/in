# UI Inventory (Screen-by-Screen)

**Status:** PROPOSED — implemented screens audited 2026-11-22 (`ui-audit.md`);
remaining screens build as features land.
**Last updated:** 2026-12-01

Each screen lists its purpose, key components, states, and acceptance notes. Component behaviour
is specified in `theme-instructions.md`. Journey references point to `02-product/user-journeys.md`.
Current gaps and priorities: [`ui-audit.md`](ui-audit.md). Build rules: [`ui-guardrails.md`](ui-guardrails.md).

---

## Global chrome

### Header (utility bar + main nav + search) — `D-077`/`D-078`/`D-079`/`D-095`/`D-173`
- **Logo lockup (`D-112`):** ONUSRI wordmark with a small `Axomiya gohona` subtitle centred
  beneath it; muted uppercase, width matched to the wordmark; left-aligned in the header.
- **Utility bar:** 32px tall; Home/About/Blog (left) · shipping note (center, `md+`) ·
  Login/Register/Contact (right). Signed-in: My account + Contact. Full-height square hover cells
  (`brand-hover`) sitting adjacent with no added gap; no radius, no vertical padding/margin
  (`D-078`, 44px exception).
- **Main nav:** Shop dropdown, Collections, Custom Design, Lookbook; `text-base` (16px) medium,
  20px gaps. At `lg+` the row is a 3-column grid (logo  nav  icons) so the nav is exactly
  centred; below `lg` it flexes logo left / icons right (`D-095`). The Shop dropdown starts with
  **Shop all jewellery** (`/shop`, `D-122`), then live categories and collections from the DB
  (`D-107`).
- **Search:** click the header search icon → the **main row becomes one contained search field**
  (`D-080`/`D-083`): leading icon submits, in-field `X` clears, outside back-arrow closes; no text
  button. Autofocus, ESC/outside/back-arrow close, `GET /search`, prefilled from `q` on results.
  No separate search row, no search icon link, no page/menu search form.
- **Icons:** search trigger, account, wishlist (`sm+`), cart; mobile menu trigger (`<lg`). 24px
  lucide glyphs inside 44px targets; `surface-hover` icon cells (no brass tint).
- **Mobile menu (`D-173`):** full-screen editorial index — wordmark lockup + round close; a
  brass-ruled **Shop all jewellery** lead with a circular arrow; numbered category rows from the
  live DB; 2×2 Cinzel collection tiles; a balanced Discover/Help/Account grid; and a quiet
  Duliajan/Pan-India footer line. All existing URLs; focus trap, ESC + focus return, scroll lock,
  safe-area insets and 44px targets preserved. Desktop header unchanged.
- **Mobile:** About/Blog/Register and the center note collapse; the mobile menu carries the full
  navigation. Register uses the shared OTP flow (`D-066`).

### Editorial system (storefront, `D-116`)
- Chapter labels use `components/common/chapter-label.tsx`: a trailing brass rule + tracked
  uppercase label on the same line. Home numbers its chapters `01–07`; other pages use the label
  without a number.
- Section rhythm is 48–64px (`D-115`); no dead bands. The footer carries the monogram watermark at
  low opacity, and the full-bleed hero remains the one large brand moment.

### Global touch feedback (`D-174`)
- Touch/hybrid controls get a site-wide pressed state from `globals.css`: links, buttons, input
  buttons, `[role="button"]`, summaries and checkbox/radio labels dim to 75% opacity; images inside
  controls dim to 90% brightness; controls scale to 98% only when reduced motion is not requested.
- `components/common/touch-feedback.tsx` mounts once in the root layout and adds a passive
  `touchstart` listener so iOS Safari applies `:active`. `data-no-press` is the opt-out for a
  component that supplies its own feedback. Desktop hover states are unchanged.

### Footer
- **Layout (`D-099`/`D-143`):** six columns at `lg+` — brand + newsletter · Shop · Help · Policies · About · Contact.
  Contact moved out of the brand column so the right side is used; padding/gaps tightened.
- **Newsletter block:** compact email form inside the brand column (`Newsletter` label, “New pieces,
  quietly shared. No noise.”, email field + Subscribe, privacy consent note). Posts to the real
  subscriber backend (`D-097`/`D-098`); no WhatsApp substitute and no fake success.
- **Columns:** brand blurb; icon-led Contact column (address, hours, phones, WhatsApp, Facebook,
  map); Shop / Help / Policies / About link columns. The Shop column starts with **Shop all** (`/shop`,
  `D-122`) and reads active categories + Collections from the DB (`D-107`). Help is Contact / FAQ /
  Size Guide. Policies lists Disclaimer, Shipping, Privacy, Terms, Returns & Refunds, Cancellation,
  and Exchange — each linked to the real page covering it (`/terms`, `/shipping-returns`, `/privacy`);
  Buyback joins the column only if the business confirms such a policy. Link rows are 44px on
  coarse pointers and 36px on fine pointers; hover uses `accent-soft` (accessible red on olive).
- **Bottom bar:** copyright + UPI/Visa/Mastercard/RuPay acceptance marks on white pills (`D-144`); legal links live in the Policies column. Dark-surface focus rings use
`brass-soft` for contrast. No public email/Instagram (`D-088`).

---

## Storefront

### Home (composition approved — `D-039`)
- **Purpose:** Brand impression + route to collections + bespoke funnel.
- **Sections (in order):** announcement bar → hero (lookbook, with highlight ribbon) → featured collections → new arrivals → best sellers → brand story → testimonials (`D-134`, demo content) → custom-design CTA → lookbook teaser → newsletter/WhatsApp → footer.
- **Hero headline (`D-089`, copy `D-103`):** static “Assamese jewellery, for ” + one rotating
  phrase at a time — “the festival.” / “the wedding.” / “the everyday.” — 3s loop, 200ms fade.
  Inline grid reserves the longest phrase (no layout shift); reduced motion shows the full static
  sentence. Desktop text block is capped at `max-w-2xl` (~half the 1280 container) with the
  subline at `max-w-xl` (`D-111`).
- **Hero media/cover (`D-113`):** the wide client-supplied WebP fills the hero; on desktop the
  hero + ribbon cover the viewport below the 6rem header (`lg:min-h-[calc(100svh-6rem)]`), with
  the section on `bg-brand text-on-brand`, the text block vertically centered and left-aligned,
  and the ribbon pinned at the bottom. Mobile keeps the 68vh hero with the same image.
- **Collection cards (`D-119`):** two editorial image cards at `lg`; equal heights, 1.03 hover
  zoom, bottom gradient, serif title, 10px tracked label, sans description with a 44px reserve,
  and a text CTA with a nudging arrow. The whole card is one link with a visible focus ring; mobile
  stacks the cards.
- **Lookbook carousel (`D-120`):** native snap track showing three images at `lg`, two at `sm` and
  one with a next-image preview on mobile; arrow paging, a thin progress bar and `01 / 02` counter;
  no autoplay. Images are lazy with a 1.03 hover zoom. Clicking opens a full-screen native-dialog
  lightbox with previous/next, close, arrow keys, body lock and focus return.
- **Hero highlight ribbon (`D-092`/`D-093`/`D-094`):** single-line olive strip attached to the hero's
  bottom edge with a lucide icon per highlight; shows the live free-shipping threshold
  (`commerce.freeShippingThresholdPaise`), pan-India delivery (`D-110`), the 7-day
  ready-to-ship return window, and “Designed in Duliajan, Assam”. Seamless 50s linear marquee,
  pauses on hover/focus; reduced motion shows a static, horizontally scrollable line. Never wraps.
- **States:** empty (pre-launch), loaded.
- **Perf:** hero image LCP-optimised; below-fold images lazy.

### Search — `/search?q=`
- **Purpose:** Find products by keyword across titles, descriptions, materials, occasions, and categories.
- **Entry:** click the **header search icon** to morph the header row into a single contained field
  (`D-080`/`D-083`); the page has no separate search form. Reopening on results prefills `q`.
- **Components:** compact label/title + result count, shared `ShopCatalog` filter rail
  (Sort, Price, Availability, Categories, Collections, Occasion; `D-123`/`D-124`), product grid,
  and category suggestions for no-query/zero-result searches. Filter changes preserve `q`. Mobile
  uses the full-height filter drawer.
- **SEO:** `noindex, follow`.

### Product Listing (PLP) — `/shop`, `/shop/[category]`, `/collections/[slug]`, `/search`
- **Purpose:** Browse + filter + sort. `/shop` lists the full published range; category/collection
  pages are focused subsets; search lists matching results (`D-122`/`D-124`).
- **Header (`D-121`/`D-125`/`D-126`/`D-136`):** shared `CatalogTitleBar` — a compact single-line
  strip directly below the breadcrumb: serif sentence-case title + live piece count
  (`aria-live`), transparent on bone with one `brass-soft` hairline, 64px (`min-h-16`).
  Titles are context-specific (Shop all, category, collection, search query). The
  collections index and the bag use the same strip (`The Onusri edit` + collection
  count with the standfirst kept as a lede; `Your bag` + piece count).
- **Layout (`D-121`/`D-122`/`D-124`):** every catalog route uses the shared client filter system
  (`ShopCatalog`) with a sticky left sidebar at `lg` and a **Filters** button on mobile. The
  category page hides the Categories group; the collection page hides Collections; search keeps
  both and preserves `q`. Only categories/collections with matching products are listed.
- **Shared filter rail (`D-123`/`D-124`):** compact **Refine your selection** header, active count
  and Clear all; sort (Featured, Newest Arrivals, price low/high, Bestselling); dual-handle INR
  price slider with formatted min/max inputs and data-derived bounds; multi-select Availability,
  Categories, Collections and Occasion (OR within a group, AND across groups) with live counts;
  chevron accordions with selected-count badges; removable active chips above the grid. URL query
  state and browser history are preserved. Mobile is a full-height drawer with a sticky live count,
  Clear all and Apply. The no-query / zero-result search states keep their suggestions instead of
  an empty filter shell. Material/Style are not shown until structured data exists; Pre-order is
  unsupported; Made to Order remains a valid option.
- **Product card (`D-101`/`D-117`/`D-118`):** 1:1 image with refined sale/new/made-to-order/sold-out
  badges and a 36px visual wishlist circle in a 44px target; 10px tracked muted category; one-line
  16px Inter-medium name (full name in quick view/PDP); prominent price immediately under the title
  with small struck original and a subtle `-N%` badge; **solid olive Add to bag / Choose options**
  (full remaining width) + **outlined 44px Quick view** square, both `h-11 rounded-md`. Actions are
  always visible (touch-safe), not hover-only.
- **States:** loading skeletons, empty results, filtered; card actions cover pending, added, sold out, and error.
- **Mobile:** sidebar hidden behind the Filters button; every catalog route opens the full-height
  filter drawer; 2-col grid.

### Product Detail (PDP) — `/product/[slug]` (`D-127`)
- **Purpose:** Convert — the first viewport is a complete purchase interface (image, info, actions), not the start of a long page.
- **Layout:** `52fr/48fr` two-column grid at `lg` (stacked on mobile); compact breadcrumb; sticky gallery beside the purchase panel.
- **Gallery:** large `object-contain` primary image on a white mat (viewport-capped height on desktop, `aspect-[4/5]` on mobile), compact `h-16/20` thumbnails with active ring, click-to-expand hint; full-screen lightbox with prev/next, hover magnifier (zoom follows
the cursor, no scrollbars), tap/swipe on touch, arrow keys, Escape, and focus return.
- **Purchase panel (in order):** category link · `text-h3` Inter-medium title · short description · price (+ compare-at, `-N%`, incl. GST) · availability line (in stock / made-to-order lead time / sold out) · grouped variant selectors (real option names, disabled unavailable combos) · full-width primary Add to bag · outlined wishlist · trust grid (pan-India, Duliajan, secure payment, 7-day returns) · WhatsApp help line · compact Material/Occasion specs.
- **Accordions:** Details (description only), Care, Shipping & returns, size guide — chevron indicators in a divided stack; specs are not duplicated between panel and accordions.
- **Related:** shared product-card grid, 4 columns desktop / 2 mobile at standard card size
  (identical grid everywhere, `D-129`); hidden when empty.
- **States:** loading skeleton mirrors the layout; sold-out, made-to-order, unavailable-combination, bag success/error, wishlist saved/unsaved.
- **Mobile:** stacked gallery + panel; horizontal thumbnail strip; sticky bottom Add to Bag bar (page keeps bottom padding so it never covers content).
- **SEO:** Product structured data, canonical, OG image.

### Bag (page) (`D-136`/`D-137`)
- **Header:** breadcrumb + shared `CatalogTitleBar` (`Your bag` + live piece count); empty state keeps the centred message under the same header (message steps down to h2).
- **Quick view (`D-137`/`D-139`/`D-153`):** 480px native-dialog sheet (full-screen mobile) with linked 80px thumbs, right-aligned prices + struck compare-at totals, optimistic steppers with sold-out/low-stock states, live complimentary-shipping meter from the real commerce threshold, sticky footer (prominent subtotal + incl. GST, solid-olive checkout + outlined View bag), and a "Your bag is waiting" empty state.
- **Components:** line items, subtotal, GST note, shipping estimate, checkout CTA + Continue shopping, empty state (`Your bag is empty`).
- **States:** empty, populated, item out-of-stock.

### Checkout — `/checkout`
- **Steps:** Checkout is **paused until Razorpay** (`D-109`); the page shows the paused notice and bag summary instead of payment steps.
- **Components:** paused notice, bag/order summary, bag link, WhatsApp contact.
- **States:** paused, empty bag redirect, session expired.
- Signed-in customers without a name get a name step that saves to the profile.

### Order Confirmation — `/order/[id]/confirmation`
- Success message, order number, summary, delivery estimate, invoice link, tracking link, continue shopping.

### Account (`D-149` — boutique room, not dashboard)
- **Shell:** 240px rail (identity + grouped nav: My Account / Shopping / Preferences / Account sign-out) on desktop; stacked identity + vertical list on mobile. All routes behind `requireCustomer`.
- **`/account`** overview: personalised greeting, 3 real stat cards (orders, wishlist, addresses), recent 3 orders with covers, quick links, profile-completion prompt.
- **`/account/orders`** real-status filter chips (All, Processing, Shipped, Delivered, Cancelled, Returned) + order cards with covers; **`/account/orders/[id]`** detail with items, totals, tracking timeline, address, payment, and a WhatsApp-initiated returns CTA on delivered orders. No invoice download (no endpoint).
- **`/account/wishlist`** uses the shared `ShopCatalog` filter/sort UI for non-empty lists; removing a heart updates the saved state. Empty wishlist keeps the dedicated empty state.
- **`/account/addresses`** full CRUD + default flag (single default; no separate billing default in the model).
- **`/account/profile`** Personal Information: real name edit; email/phone read-only identifiers.
- **`/account/security`** Login & Security: real password set/change, sign-out, OTP explainer. No password lists, no session list (no backend).
- **`/account/returns`** honest desk: policy summary, eligible DELIVERED orders with WhatsApp/call initiation (no RMA backend — nothing is ever filed silently), past RETURNED/REFUNDED history.
- **`/account/notifications`** honest register: always-on transactional list, newsletter path via footer/email links. No toggles (no prefs backend — never fake a save).

### Support

- **`/support`** dedicated hub: signed-in/guest request form, optional order link for signed-in
  customers, quick help, and a clear "Support or Contact?" split. During a DB outage the form is
  replaced by a WhatsApp/call notice.
- **`/support/t/[token]`** guest private ticket (`noindex`): save-link notice + copy, thread, reply.
- **`/account/support`** signed-in request list; **`/account/support/[id]`** thread + reply.
- `/contact` keeps visits/calls/WhatsApp/bespoke and links to Support for order issues; Support links
  back to Contact.
- **Degraded shell:** a slim status banner appears above the header when storefront reads are
  circuit-broken; it uses existing tokens and does not fake catalogue data.

### Auth
- **`/register`** OTP-only account creation; **`/login`** password or one-time-code tabs for returning users; **`/forgot-password`** reset via code; all OTP flows use **send code → verify** with resend cooldown and change-identifier; existing identifiers sign in with a visible notice on `/account`; post-create profile prompt (name + optional password); inline credential/format errors; account banners.

### Custom Design — `/custom-design`
- Process explainer, lead times, form (occasion, budget, description, image upload, contact), consent, submit → confirmation.

### Content
- **`/blog`** list, **`/blog/[slug]`** article (rich text, share, related).
- **`/lookbook`** (`D-132`) editorial spread flow: full-bleed client-hero cover with overlaid serif title → Up close wide spread → Details 3-up → Worn-beyond-the-wedding duo → Quiet pieces duo → olive craft-notes band → shop-the-edit CTA (`/shop` + `/custom-design`). All 9 jewellery-fit local photos; figures open the shared lightbox. More chapters arrive with client photography (`C-09`).

### Static/legal
- `/about`, `/contact` (confirmed details, WhatsApp/map/Facebook, no email), `/faq` (delivery, payment, returns, sizing, care), `/privacy`, `/terms`, `/shipping-returns` (draft policy copy, client/legal approval pending).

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
- **Detail:** customer, items, payment (Razorpay), addresses, timeline, actions (confirm, mark packed, ship + tracking, cancel, refund), print invoice/packing slip.

### Support (`D-175`)
- **List:** status/priority/assignee filters (including unassigned), search by subject/contact/order,
  newest activity first, message count, empty state.
- **Detail:** conversation with internal notes marked and staff authors named; guest/registered
  contact block; linked order; public/internal reply composer; status (allowed transitions only),
  priority and assignee controls. Closed tickets take internal notes only until reopened.
- **Audit:** staff replies store the `AdminUser` author; status/priority/assignment changes appear on
  the ticket timeline. Email/SLA/attachments/canned replies not built (`D-131` later phases).

### Staff (`D-176`)
- **Owner-only list:** name, email, role, active status, added date; "You" marker for the signed-in
  owner; owner-only nav entry hidden from staff.
- **Add:** email, optional name, role (Staff/Owner). No password UI — the person signs in with an
  OTP to that email; email is unique and immutable after create.
- **Change:** role select and activate/deactivate per row with confirmation; self role/deactivation
  and last-active-owner demotion/deactivation are blocked with an explanation.
- **Access:** admin authorization is database-backed, so deactivation/demotion revokes admin access
  immediately (not at JWT expiry).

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
  commerce (free/ flat), Announcement (text, IST end date).
  Paise-backed values use rupee inputs.
- **Validation/UX:** registry Zod validation, inline errors + summary, Default/Custom badges,
  no-op saves report "No changes".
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
