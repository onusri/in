# ADR-0001: Full-Stack Next.js Application

- **Status:** ACCEPTED (re-confirmed 2026-11-20, `D-030`)
- **Date:** 2026-11-20
- **Decision ID:** D-001, D-007, D-008, D-030
- **Deciders:** Developer; client selected the stack
- **Supersedes:** —
- **Partly superseded by:** `D-035` (media CDN: ImageKit replaces Cloudinary); `D-036` (email: Zoho ZeptoMail replaces Resend); `D-109` (payments: COD removed, Razorpay-only, checkout paused)

## Context

Onusri needs a custom e-commerce storefront (Assamese jewellery, India) with SEO-critical
product pages, Razorpay + COD checkout, customer accounts, and an admin back-office. Constraints:

- Solo developer, SMB budget, no dedicated DevOps.
- Mobile-first Indian audience; performance and SEO directly affect conversion.
- Product/collection pages must be crawlable and fast (not a client-rendered SPA).
- Must be operable and affordable to run (hosting + managed DB).

## Options considered

| Option | Pros | Cons |
|---|---|---|
| **Next.js full-stack (App Router) + Postgres** | SSR/ISR for SEO, RSC reduces JS, one deployable, huge ecosystem, Vercel integration | Framework lock-in; newer App Router ergonomics |
| Shopify / WooCommerce | Fast to launch, built-in commerce | Less custom control, theme constraints, ongoing fees/apps, bespoke funnel awkward |
| MERN SPA + Express API | Familiar, flexible | Two deployables; SEO weaker for an SPA; more ops |
| Medusa/Saleor headless | Robust commerce core | Extra infra/ops; overkill for v1 SMB |

## Decision

Build a **single full-stack Next.js (App Router, TypeScript)** application with **PostgreSQL + Prisma**,
deployed on **Vercel + Neon**, using **Auth.js, Razorpay, Cloudinary, Resend**. Monolith, modular by
domain. No separate backend service, no Redis/CMS in v1.

> **Update (2026-11-23):** COD was removed (`D-109`); payments are Razorpay-only and checkout is
> paused until Razorpay is integrated. Media/email substitutions are recorded above.

## Rationale

- SEO/SSR for product pages is a first-class requirement; Next.js handles it natively with ISR + Metadata + structured data.
- One codebase and one deploy pipeline suits a solo developer and keeps costs/ops low.
- Managed Postgres + Vercel + Cloudinary remove infrastructure burden.
- Modular-by-domain structure keeps the monolith maintainable and allows extraction later if needed.

## Consequences

**Positive:** fast iteration, strong SEO/performance primitives, low ops overhead, single language.

**Negative / trade-offs:** framework coupling; App Router mental model; serverless constraints
(no long-running jobs — use scheduled functions/webhooks). Admin is custom-built (more work than a CMS).

**Follow-ups / revisit triggers:**
- Add Redis/cache if DB read load or revalidation pressure grows.
- Extract a service or add a queue worker if background work (PDFs, bulk emails) becomes heavy.
- Reconsider headless commerce only if catalogue/sales scale outgrows the custom admin.

## References

- `docs/04-engineering/tech-stack.md`
- `docs/04-engineering/architecture.md`
- `docs/08-meetings/2026-11-20-kickoff-discovery.md`
