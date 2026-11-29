# SEO Plan

**Status:** CONFIRMED — technical foundations built (`D-073`); content/GSC pending
**Last updated:** 2026-11-24

SEO is a primary acquisition channel. Next.js gives SSR/ISR; the plan below ensures products and
content are fully indexable.

---

## Technical SEO

- **Rendering:** PLP/PDP/blog server-rendered (ISR) — content in HTML, not client-only.
- **Metadata API:** unique `title`, `description`, `canonical`, Open Graph + Twitter cards per page.
  Category pages use `seoTitle`/`seoDescription` when set, falling back to the category
  name/description; the title template appends ` | ONUSRI` (`D-107`). `/shop` is the
  all-products catalog with its own title/description (`D-122`).
- **Sitemap:** generated `sitemap.xml` (products, categories, collections, static) via Next `sitemap.ts`; hourly revalidation and product-save invalidation (`D-073`).
- **robots.txt:** allow crawl of storefront; disallow `/admin`, `/account`, `/checkout`, `/cart`, `/order/`, `/search`, `/api/` (`D-073`).
- **Search pages** are `noindex, follow` to avoid thin/duplicate results.
- **Canonicals:** self-referencing; `/shop` is the all-products catalog canonical, while filtered/sorted catalog URLs canonicalise to their base page (category, collection or `/shop`) to avoid duplicate content.
- **Noindex:** auth, account, cart, checkout, order confirmation, search, guest support tickets
  (`/support/t/*`), and coming-soon placeholders; only indexable storefront pages enter the sitemap.
  `/support` itself is indexable and in the sitemap.
- **Pagination:** `rel` semantics handled; each page indexable but canonical to base for sorted/filtered variants.
- **Removed URLs:** the retired outfit routes (`/shop/mekhela-sador`, `/shop/bridal-outfits`, and
  the three outfit product URLs) permanently redirect to the closest jewellery page (`D-103`).
- **Slugs:** human-readable, stable (`/product/kundan-choker-pearl-drop`); redirect old→new on change (301).
- **Headings:** single H1 per page; logical hierarchy.
- **Images:** descriptive `alt`, meaningful filenames, responsive sizes, lazy below fold.
- **Performance:** Core Web Vitals in budget (see `performance.md`) — a ranking factor.

> **Site origin:** `NEXT_PUBLIC_SITE_URL` is required for production canonicals/sitemap. Vercel
> previews fall back to `VERCEL_URL`; local falls back to localhost. The final domain is fixed as
> **`onusri.in`** (`D-130`) but registration is still pending (`C-02`); until then previews use
> `VERCEL_URL`.

## Structured data (JSON-LD)

| Page | Schema |
|---|---|
| Product | `Product` (name, image, description, sku, brand, offers incl. price/availability/currency, aggregateRating) |
| Breadcrumbs | `BreadcrumbList` |
| Blog article | `Article` |
| Site | `Organization` + `WebSite` (with SearchAction if search) |
| Home/FAQ | `FAQPage` where relevant |

Validate with Google Rich Results Test before launch.

## Keyword & content strategy

- **Product/collection pages** target transactional intent ("Assamese bridal jewellery online",
  "Dhulbiri gold necklace", "Golpota necklace", "silver earcuffs").
- **Blog** targets informational intent (styling guides, "how to choose a bridal set", care guides) linking to collections.
- **Lookbook** targets brand/aspirational queries and social sharing.
- One page per intent; no cannibalisation.

## Local / brand SEO

- `Organization` with NAP (name, address, phone) consistent with Google Business Profile (if applicable).
  Use the confirmed details: ONUSRI, Gogoi Market, Duliajan, Assam; phones 6002169326 / 7896779889;
  hours Mon–Sat 10:00–19:00 (`D-088`).
- Set `areaServed` to **India** (`D-110`); the store ships pan-India.
- Brand name "Onusri" (short name, `D-104`) in title templates: `{Page} | Onusri`.

## Brand name in metadata (`D-104`)

- SEO titles, OG/social cards, and the title template use the **short name ONUSRI**.
- The full name **ONUSRI Axomiya Gohona** appears on legal pages, auth pages, the footer brand line,
  and documentation; it does not replace the short name in titles (length + recognition).
- Structured data brand name remains `Onusri`; legal-name fields, when added, use the full name.

## Off-page / launch

- Submit sitemap to Google Search Console + Bing.
- Set up GSC property, verify, monitor coverage + Core Web Vitals.
- Social OG images per product/collection for shareability (WhatsApp/Instagram).

## Measurement

- Search Console: impressions, clicks, CTR, indexing errors.
- GA4: organic sessions, landing-page conversion.
- Monthly SEO review in retainer; fix coverage errors within a week.

## Launch SEO checklist

- [x] Metadata + canonicals on indexable templates
- [ ] JSON-LD valid on PDP/blog
- [x] Sitemap + robots correct
- [x] No `noindex` on indexable pages; private/placeholder pages excluded
- [ ] Redirects for any migrated URLs
- [ ] GSC/Bing verified, sitemap submitted
- [ ] 404/500 pages helpful
