# Meeting Notes — 2026-11-22 — SEO Foundations

- **Date:** 2026-11-22
- **Type:** Launch-critical SEO build
- **Attendees:** Developer (agent)
- **Related:** `D-073`; `NFR-SEO-01`

---

## What was built

- Dynamic **`/sitemap.xml`**: home, collections, about, contact, lookbook, legal pages,
  published products, active categories, and active collections.
- **`/robots.txt`**: storefront allowed; `/admin`, `/account`, `/checkout`, `/cart`, `/order/`,
  `/search`, and `/api/` disallowed; sitemap declared.
- **Canonicals** on home, PDP, PLP, collection, and static pages.
- Sorted/filtered PLP URLs canonicalise to the base category URL to avoid duplicate content.
- **Noindex** on auth, account, cart, checkout, order confirmation, search, and coming-soon
  placeholder pages (journal, custom design, FAQ).
- Placeholder pages and private routes are excluded from the sitemap.
- Site origin resolves from `NEXT_PUBLIC_SITE_URL`, then `VERCEL_URL` (previews), then localhost.
- Product publishes revalidate the sitemap.

## Verification

- `/sitemap.xml` **200**, **27 URLs**: 8 products, 8 categories, 3 collections, 8 static pages;
  no admin/FAQ/blog/custom-design entries.
- `/robots.txt` **200** with `/admin` disallowed and sitemap declared.
- PDP canonical `http://localhost:3000/product/kundan-choker-set`.
- Sorted PLP URL canonicalises to `/shop/lehengas` (no query).
- Home canonical/title/OG URL present; `/faq` and `/login` emit `noindex`.
- `typecheck`, lint, **tests 37/37**, build pass.

## Before launch

- Set **`NEXT_PUBLIC_SITE_URL`** to the live domain (`D-022` still pending).
- Submit the sitemap in Google Search Console + Bing after DNS is live.
- Add blog/article routes to the sitemap when the journal ships.
