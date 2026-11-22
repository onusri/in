# Website Concept, Modules & Design Considerations

**Status:** CONFIRMED — IA/navigation (`D-038`) and homepage composition (`D-039`) approved; brand profile `D-084`, taxonomy `D-085`, shipping `D-086`, launch details `D-087`/`D-088`
**Last updated:** 2026-11-22

Master overview of **what we are building and how it fits together**. This page is a map; detail
lives in the linked docs, which remain the source of truth.

---

## 1. Website concept

- **What:** a direct-to-consumer (D2C) **website + web application** for Onusri — Assamese
  jewellery (**Axomiya gohona**) and **Mekhela Sador** in Assam and the Northeast — built as one
  full-stack Next.js application.
- **Who:** bridal customers in Assam and the Northeast; see `personas.md`.
- **Promise:** heirloom-quality Assamese craft made personal — ready-to-ship and bespoke — with a
  storefront that feels trustworthy and considered.
- **Format:** responsive, **mobile-first** website. No native mobile app in v1. See `glossary.md`.
- **Core loop:** discover (collections/lookbook) → trust (detail, sizes, delivery) → buy
  (Razorpay/COD) → track → repeat; plus a **custom-design** bespoke funnel.
- **Success:** live store, ≥1.5% conversion, ≥20% repeat, owner-operable without a developer.
- Full detail: `vision.md`.

## 2. Information architecture (CONFIRMED — `D-038`)

**Header (primary nav):**

```
Shop ▾
  ├─ Jewellery  (Necklaces incl. Golpota, Earrings & earcuffs, Bridal sets, Bangles & bracelets, Rings)
  ├─ Outfits    (Mekhela Sador, Bridal outfits)
  └─ Collections (Bridal, Festive, New Arrivals, Kesaxun, Dhulbiri, Golpota, Silver/Earcuffs, Copper bridal sets)
Custom Design
Lookbook
Blog
About
Contact
[Search] [Account] [Wishlist] [Cart]
```

**Footer:**

- **Shop:** Jewellery, Mekhela Sador, Collections, New Arrivals
- **Help:** Shipping & Returns, FAQ, Size Guide, Contact
- **About:** Our Story, Craft, Custom Design
- **Legal:** Privacy, Terms, Shipping & Returns
- **Social** + **Newsletter/WhatsApp signup**

**Sitemap:**

```
/                         Home
/shop/[category]          Listing (filters/sort)
/collections/[slug]       Collection listing
/product/[slug]           Product detail
/cart                     Cart
/checkout                 Checkout
/order/[id]/confirmation  Order confirmation
/custom-design            Bespoke request
/lookbook                 Editorial gallery
/blog , /blog/[slug]      Content
/about /contact /faq /privacy /terms /shipping-returns
/login /verify            Auth (OTP)
/account/*                Orders, tracking, wishlist, addresses, profile
/admin/*                  Back-office (protected)
```

**Homepage composition (CONFIRMED — `D-039`; launch promo slot `D-087`):**

Announcement bar (launch offer) → hero (lookbook) → featured collections → new arrivals → best sellers →
brand story → custom-design CTA → lookbook teaser → newsletter/WhatsApp → footer.

## 3. Module map

| Module | Responsibility | Key features | Routes | Core data | Phase |
|---|---|---|---|---|---|
| **Catalog** | Browse & understand products | Categories, collections, filters, PDP, variants, size guides, search | `/shop`, `/collections`, `/product` | Product, Variant, Category, Collection, SizeGuide | 2 |
| **Cart** | Hold selections | Persistent cart, quantities, coupons | `/cart`, drawer | Cart | 3 |
| **Checkout** | Convert to an order | Address, pincode, shipping, GST, payment method | `/checkout` | Order, Address, TaxRate, ShippingZone | 3 |
| **Payments** | Take money safely | Razorpay, COD, webhooks, refunds | server/internal | Payment | 3 |
| **Orders** | Fulfil & track | Status machine, tracking, invoices, returns | account + admin | Order, OrderEvent, Shipment, Invoice | 3–4 |
| **Accounts** | Customer self-service | OTP auth, profile, addresses, history, wishlist | `/login`, `/account/*` | Customer, Address, WishlistItem | 4 |
| **Content** | Brand & marketing | Blog, lookbook, pages/legal | `/blog`, `/lookbook`, legal | BlogPost, LookbookItem, Page | 5 |
| **Design requests** | Bespoke funnel | Form + upload, admin inbox + notification | `/custom-design`, admin | DesignRequest | 5 |
| **Admin** | Run the business | Products, inventory, orders, content, settings, roles | `/admin/*` | all | 4 |
| **Config** | No hardcoded settings | Registry + DB overrides, audit | admin settings | Setting, TaxRate, ShippingZone, CodRule, etc. | 1/4 |
| **Shared/UI** | Consistency | Design system, layout, SEO, money/date helpers | — | — | 1 |

> Boundaries and cross-module calls: `04-engineering/architecture.md`. Data model:
> `04-engineering/data-model.md`. Config model: `04-engineering/configuration.md`.

## 4. Feature summary (v1)

- **Must (launch):** catalogue with variants + size guides; cart; GST/shipping-aware checkout;
  Razorpay + COD (OTP, ₹10k cap); order confirmation + invoice; accounts, tracking, wishlist;
  admin products/inventory/orders; design-request inbox; blog; settings hub + audit; OTP auth.
- **Should:** filters/sort, search, reviews, coupons, guest checkout, saved addresses, invoice
  download, lookbook.
- **Could (v1.1):** related products, abandoned-cart email, sales dashboard, WhatsApp updates,
  product video.
- **Out of scope:** iOS/Android apps, marketplace/multi-vendor, ERP/accounting, multi-language,
  visual page builder.

Full list with requirement IDs: `feature-scope.md` and `01-discovery/requirements.md`.

## 5. Design considerations

| Consideration | Position | Detail |
|---|---|---|
| **Principles** | Trust first, mobile-first, clarity over decoration, product as hero, every state designed | `design-principles.md` |
| **Brand** | Colours + logo received (`D-049`/`D-050`); profile/voice confirmed (`D-084`); fonts/photography/SVG variants pending (`D-019`) | `brand-guidelines.md` |
| **Design system** | Token-based (colour/type/spacing/radius/elevation), documented component states | `theme-instructions.md` |
| **Accessibility** | WCAG 2.1 AA, keyboard operability, focus visibility, reduced motion | `theme-instructions.md` |
| **Performance** | LCP < 2.5s, CLS < 0.1, INP < 200ms; image/JS budgets | `05-operations/performance.md` |
| **Trust & clarity** | Show GST, delivery estimate, COD availability, returns, authenticity near the buy CTA | `content-style-guide.md` |
| **Imagery** | High-res, colour-accurate, zoom; consistent backgrounds; alt text required | `brand-guidelines.md` |
| **Content voice** | Elegant & refined, warm and precise on facts; Indian English; ₹ Indian grouping | `content-style-guide.md` |
| **Editability** | Config-first: admin edits values/content, not logic; no page builder | `configuration.md` |
| **SEO** | SSR/ISR, metadata, canonical, structured data, sitemap | `05-operations/seo.md` |
| **Screens/states** | Every list has empty/loading/error; destructive actions confirm | `ui-inventory.md` |

## 6. Non-goals (v1)

Marketplace, native apps, loyalty engine, ERP integration, multi-language, visual page builder,
international shipping/currency.

## 7. Confirmations

- **IA / navigation** — approved (`D-038`); submenu updated for the Assamese range (`D-085`).
- **Homepage composition** — approved (`D-039`); launch offer slot added (`D-087`).
- **Brand profile/voice** — confirmed (`D-084`).
- **Shipping** — Assam + Northeast at launch (`D-086`).
- **Contact & media** — confirmed (`D-088`).
