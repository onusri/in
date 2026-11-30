# Architecture

**Status:** PROPOSED
**Last updated:** 2026-11-20

A single deployable Next.js application (monolith, modular by domain) backed by Postgres and
third-party services. Goal: simple to operate, fast storefront, safe order handling.

---

## System context

```
                       ┌─────────────────────────────┐
   Shoppers (mobile)   │        Vercel Edge/Build     │
   Admins (browser) ──▶│      Next.js App (SSR/RSC)   │
                       │  Storefront  ·  /admin        │
                       └───────┬───────────────┬──────┘
                               │               │
              Prisma (TCP/pg)  │               │  HTTPS (signed)
                               ▼               ▼
                      ┌──────────────┐   ┌───────────────┐
                      │  PostgreSQL  │   │ Razorpay      │
                      │  (Neon)      │   │ (pay+webhook) │
                      └──────────────┘   └───────────────┘
                               ▲
             ┌─────────────────┼───────────────────────────────┐
             │                 │                               │
      ┌────────────┐   ┌──────────────┐   ┌──────────┐   ┌──────────┐
      │ ImageKit   │   │ ZeptoMail    │   │ SMS/OTP  │   │Shipping  │
      │  images    │   │              │   │ provider │   │ provider │
      └────────────┘   └──────────────┘   └──────────┘   └──────────┘
```

---

## Rendering strategy

**Implemented 2026-11-30 (`D-164`):** public shell is cookie-free; bag count, wishlist state and
sign-in links load client-side (`CustomerProvider`, cart provider mount fetch). Public pages use
ISR `revalidate = 60` with `generateStaticParams` for PDP/category/collection; settings reads are
deduped + 60s-cached and invalidated on save. Functions pinned to `bom1` (`vercel.json`).
Invalidation currently uses `revalidatePath` from admin mutations (tag-based revalidation is a
future refinement).

| Surface | Strategy | Why |
|---|---|---|
| Home | Static + ISR (`revalidate`) | Content changes rarely; fast |
| PLP | ISR per category, tag-revalidated on product change | Cacheable, fresh enough |
| PDP | ISR/SSR with `generateStaticParams` + tag revalidation | SEO + price/stock freshness |
| Cart / Checkout / Account / Admin | Dynamic (SSR, no cache) | Per-user, never cached publicly |
| Blog/Lookbook | Static + ISR | Content |
| API/webhooks | Route Handlers (Node runtime) | Trusted server logic |

Cache invalidation: mutations call `revalidateTag('product:<id>')` etc. Product writes also revalidate
their category tags.

---

## Module boundaries (by domain)

```
catalog     products, variants, categories, collections, size guides
cart        cart state (cookie/localStorage + server merge)
checkout    address, shipping rules, tax, order creation
payments    provider adapter (Razorpay v1), webhook, refunds
orders      lifecycle, status transitions, invoices
accounts    auth, profile, addresses, wishlist
content     blog, lookbook, design requests
admin       back-office UI + server actions (guarded)
config      settings registry, defaults, getSetting accessors (D-031)
shared      ui kit, lib utils, types
```

Each domain owns its components, server actions, and data-access functions. Cross-domain calls go
through exported service functions, not direct table peeks, to keep boundaries honest.

Configuration is centralised: code defaults in `config/settings.ts`, DB overrides in `Setting` and
structured config tables, cached and revalidated on save. All domains read config via typed accessors
— never hardcoded values (`D-031`).

---

## Key data flows

### Checkout + Razorpay
1. Client posts checkout → server **recomputes prices server-side** (never trust client totals).
2. Validate pincode/serviceability + stock; create `Order` in `PENDING`.
3. Create Razorpay order → return `order_id` to client → open hosted checkout.
4. Razorpay redirects back → server **verifies signature** → mark `PAID` → decrement stock → confirmation.
5. **Webhook** (`payment.captured`/`payment.failed`) is the authoritative fallback; idempotent by event/order id.

### Checkout status (paused)
Checkout is paused until Razorpay is integrated (`D-109`): the page shows an online-payment notice
and blocks order placement. There is no COD or offline payment path.

### Order status machine
`PENDING → CONFIRMED → PACKED → SHIPPED → DELIVERED` (+ `CANCELLED`, `RETURNED`, `REFUNDED`).
Only valid transitions allowed; each transition writes an `OrderEvent` audit row.

### Custom design
Form → validate (incl. image type/size) → upload to ImageKit → persist `DesignRequest` → notify admin (email) → visible in admin inbox.

---

## Security boundaries

- `/admin/*` guarded by middleware + server-side role check on every action (never client-only).
- Webhooks verify signatures; raw body preserved.
- All writes validated with Zod schemas shared client/server.
- Server Actions/Routes re-check authz; secrets only in server env.

---

## Non-functional architecture notes

- **Transactions:** order creation + stock changes in a DB transaction to prevent oversell.
- **Idempotency:** payment webhooks/retries keyed by `razorpay_event_id`; checkout submit guarded by idempotency key.
- **Rate limiting:** OTP endpoints, login, design-request, checkout submit.
- **Observability:** Sentry for errors; structured logs for payment/order events; alert on webhook failures.
- **Backups:** Neon automated PITR + scheduled logical backups; restore tested quarterly.

---

## Deliberately deferred (revisit at scale)

- Dedicated search service, Redis cache, queue/worker for emails (start inline/awaited), CDN-level
  personalisation. All noted in the decision log as future options.
