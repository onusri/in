# Project Structure

**Status:** CONFIRMED — feature-based + route groups (`D-043`); finalised at Phase 1 scaffold
**Last updated:** 2026-11-20

Next.js App Router with **route groups** for app areas, and **domain modules** under `src/features`.
Shared UI under `src/components`. Feature-based structure keeps boundaries clear and scales better
than a flat `app/components/lib` layout.

```
onusri/
├── docs/                        # internal documentation
├── client/                      # client-shareable documents
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts                  # seeds defaults from config registry
├── public/                      # static assets, favicons, og fallbacks
├── src/
│   ├── app/
│   │   ├── (storefront)/
│   │   │   ├── layout.tsx               # header/footer shell
│   │   │   ├── page.tsx                 # home
│   │   │   ├── shop/[category]/page.tsx
│   │   │   ├── collections/[slug]/page.tsx
│   │   │   ├── product/[slug]/page.tsx
│   │   │   ├── cart/page.tsx
│   │   │   ├── checkout/page.tsx
│   │   │   ├── order/[id]/confirmation/page.tsx
│   │   │   ├── custom-design/page.tsx
│   │   │   ├── lookbook/page.tsx
│   │   │   ├── blog/page.tsx
│   │   │   ├── blog/[slug]/page.tsx
│   │   │   └── (legal)/{about,contact,faq,privacy,terms,shipping-returns}/page.tsx
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx
│   │   │   └── verify/page.tsx
│   │   ├── (account)/
│   │   │   ├── layout.tsx               # guard + account nav
│   │   │   └── account/{page,orders,wishlist,addresses,profile}/...
│   │   ├── admin/
│   │   │   ├── layout.tsx               # admin guard + shell
│   │   │   ├── page.tsx                 # dashboard
│   │   │   ├── products/... orders/... inventory/...
│   │   │   ├── categories/... collections/... size-guides/...
│   │   │   ├── coupons/... design-requests/... content/...
│   │   │   ├── customers/... settings/... audit/
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/route.ts
│   │   │   └── webhooks/razorpay/route.ts
│   │   ├── layout.tsx                   # fonts, providers, toaster
│   │   ├── not-found.tsx
│   │   └── error.tsx
│   ├── features/
│   │   ├── catalog/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── payments/
│   │   ├── orders/
│   │   ├── accounts/
│   │   ├── content/
│   │   ├── design-requests/
│   │   ├── admin/
│   │   └── config/
│   ├── components/
│   │   ├── ui/                          # design-system primitives
│   │   ├── layout/                      # header, footer, nav, containers
│   │   └── common/                      # empty-state, pagination, etc.
│   ├── lib/
│   │   ├── db.ts                        # Prisma singleton (server-only)
│   │   ├── auth.ts                      # Auth.js config
│   │   ├── razorpay.ts
│   │   ├── imagekit.ts                  # media adapter
│   │   ├── email.tsx                    # ZeptoMail + templates
│   │   ├── money.ts                     # INR formatting (paise)
│   │   ├── seo.ts                       # metadata + JSON-LD
│   │   ├── settings.ts                  # typed config accessors
│   │   ├── fonts.ts                     # next/font/local definitions
│   │   ├── rate-limit.ts
│   │   └── logger.ts
│   ├── config/
│   │   ├── site.ts                      # brand/contact constants
│   │   ├── settings.ts                  # registry: defaults + zod schemas
│   │   └── env.ts                       # zod-validated env access
│   ├── fonts/                           # local .woff2 + licence files
│   ├── styles/
│   │   └── globals.css                  # tokens + base
│   └── types/
├── tests/
│   ├── unit/
│   └── e2e/
├── .env.example                         # names only, no secrets
├── .github/workflows/{ci,secret-scan}.yml
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── package.json
```

## Feature module layout

```
features/catalog/
  components/        # feature-specific UI (ProductCard, VariantSelector…)
  actions.ts         # 'use server' mutations (createProduct, updateVariant…)
  queries.ts         # server reads (getProductBySlug, listProducts…)
  service.ts         # domain logic, transactions, invariants
  schema.ts          # Zod schemas (input/output, shared client/server)
  lib/               # helpers (price mapping, filters)
```

## Rules & conventions

- **Server Components by default.** `'use client'` only on interactive leaves.
- **Server Actions** for mutations; **Route Handlers** only for webhooks/auth/callbacks.
- **No cross-feature DB access.** A feature exposes service functions; others call those.
- **`server-only`** on `lib/db`, payments, settings; never import into client components.
- **Zod at boundaries**; infer types with `z.infer`; no `any`.
- **Naming:** components `PascalCase.tsx`, utilities `kebab-case.ts`, route files fixed by Next,
  Prisma models `PascalCase`, env vars `SCREAMING_SNAKE`.
- **No barrel files** — import directly to keep bundles lean.
- **Config** only via `lib/settings.ts` — no hardcoded business values (`D-031`).
- **Tests:** unit for money/tax/status, integration for actions, e2e per critical journey.

## Boundaries enforcement (optional)

- Add `eslint-plugin-boundaries` (or import/no-restricted-paths) so `features/*` cannot import
  another feature's internals — only its public service exports.
- CI gate: lint + typecheck + unit tests must pass; e2e on release.

## Phase 1 scaffold order

1. `create-next-app` (TS, Tailwind, App Router) → `src/`.
2. Add Prisma + schema + seed; `lib/db.ts`.
3. Add design tokens (`styles/globals.css`, Tailwind config) + `components/ui`.
4. Add Auth.js scaffold + `config/env.ts` (Zod).
5. Add `config/settings.ts` registry + `lib/settings.ts`.
6. Add CI (`ci.yml`, secret scan) + `.env.example`.
7. Deploy preview; verify home + auth + a seeded product.
