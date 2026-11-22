# Tech Stack

**Status:** CONFIRMED (`D-030`; `ADR-0001`)
**Last updated:** 2026-11-20

> Consolidated inventory of all technologies, services, and APIs: [`stack-and-services.md`](stack-and-services.md).

**Pinned at scaffold (2026-11-21):** Next.js 16.4.6 · React 19.3 · TypeScript 5 · Tailwind CSS 4.3 ·
Prisma 6.19.3 (stable; 7 is RC) · Node 24 · npm. Fonts self-hosted (Cinzel Decorative + Inter, SIL OFL).

Versions are indicative at planning time; pin exact versions when scaffolding in Phase 1.
Every choice has a one-line rationale and the main alternative considered.

---

## Application

| Concern | Choice | Rationale | Alternatives considered |
|---|---|---|---|
| Framework | **Next.js (App Router, TypeScript)** | SSR/ISR for SEO-critical commerce, RSC reduces client JS, mature ecosystem | Remix, Astro + islands, Vite SPA |
| Language | **TypeScript (strict)** | Type safety across DB → API → UI | JavaScript |
| Styling | **Tailwind CSS + CSS variables** | Token-driven design system, fast iteration | CSS Modules, vanilla-extract |
| UI primitives | **Radix UI + custom components** | Accessible, unstyled primitives we theme | MUI, Chakra, shadcn (built on Radix) |
| Forms/validation | **React Hook Form + Zod** | Shared schemas on client & server | Formik, Yup |
| Icons | **lucide-react** | Tree-shakeable, consistent | Heroicons, icon fonts |
| Fonts | **Self-hosted .woff2** via `next/font/local` | No external CDN; privacy, reliability, performance | Google Fonts CDN, Fontshare |

## Data

| Concern | Choice | Rationale | Alternatives |
|---|---|---|---|
| Database | **PostgreSQL** (Neon serverless) | Relational integrity, transactions for orders, branching for preview | MySQL, MongoDB |
| ORM | **Prisma** | Type-safe client, migrations, good DX | Drizzle, Kysely |
| Search (v1) | Postgres `ILIKE` + trigram (`pg_trgm`) | Avoid extra infra at launch | Meilisearch, Algolia, Typesense |
| Caching | Next.js cache + `unstable_cache`/`revalidateTag` | Built-in; tag-based invalidation for products | Redis (add later if needed) |

## Auth & payments

| Concern | Choice | Rationale | Alternatives |
|---|---|---|---|
| Auth | **Auth.js (NextAuth) — credentials via phone/email OTP** | Flexible providers, session management | Custom JWT, Clerk, Supabase Auth |
| OTP delivery | **MSG91 or Twilio** (provider TBD `Q-012`) | India SMS deliverability | — |
| Payments | **Razorpay** (hosted checkout + webhooks) | UPI/cards/netbanking, India-native, keeps PCI scope low | Stripe (not India-first), PayU |
| COD | **In-house** (pincode serviceability rules) | Full control, no vendor | Courier COD services |

## Media, email, comms

| Concern | Choice | Rationale | Alternatives |
|---|---|---|---|
| Image CDN | **ImageKit** | Cost-effective transforms/bandwidth, zoom quality, simple DX | Cloudinary, S3+CloudFront, Vercel Blob |
| Transactional email | **Zoho ZeptoMail** (+ Zoho Mail inbox) | India-friendly billing, same vendor family as mailbox | Resend, SES, Postmark, SendGrid |
| Shipping | **TBD (`Q-011`)** — Shiprocket/Delhivery or manual | Depends on client's courier | — |
| Analytics | **GA4 + Vercel Analytics** | Standard ecommerce events | Plausible, PostHog |

## Quality & ops

| Concern | Choice | Rationale |
|---|---|---|
| Unit/component tests | **Vitest + Testing Library** | Fast, Vite-native |
| E2E | **Playwright** | Reliable cross-browser, mobile emulation |
| Lint/format | **ESLint + Prettier** | Consistency, CI gate |
| CI | **GitHub Actions** | Lint, typecheck, test on PR |
| Hosting | **Vercel** (default; portable) | First-class Next.js, preview deploys; any Node host works |
| Monitoring | **Sentry** (errors) + Vercel Analytics/Core Web Vitals | Error + perf visibility |
| Secrets | **Vercel env vars + local `.env.local`** (never committed) | Standard, simple |

---

## Explicit non-choices for v1

- **No separate backend service** — use Next.js Route Handlers / Server Actions. Revisit only if scale demands.
- **No Redis** until caching needs prove it.
- **No CMS** — a custom admin backed by Postgres (client wants direct control; avoids a second product).
- **No microservices** — monolith-first, modular by domain.

## Upgrade/version policy

- Pin dependencies; enable Dependabot/Renovate.
- Major framework upgrades handled as scheduled tasks with regression tests, not ad hoc.
