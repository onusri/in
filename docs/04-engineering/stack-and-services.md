# Technology, Services & Integrations Inventory

**Status:** LIVING (index)
**Last updated:** 2026-11-25

One at-a-glance list of every technology, approach, resource, external software, and API used on
Onusri. This page is the **index** — deep detail lives in the linked docs, which remain the source of
truth. Do not duplicate detail here; add a row and link.

---

## 1. Languages & runtime

| Item | Choice | Notes |
|---|---|---|
| Language | **TypeScript** (strict) | App, server actions, tests |
| Runtime | **Node.js LTS** | Next.js server runtime |
| Query language | **SQL** (via Prisma) | Relational data |
| Styling | **CSS** via Tailwind | Token-driven design system |

## 2. Frameworks & core libraries

| Concern | Choice | Doc |
|---|---|---|
| App framework | **Next.js (App Router)** | `tech-stack.md` |
| UI | **React** (Server + Client Components) | `tech-stack.md` |
| Styling | **Tailwind CSS** + CSS variables | `03-design/theme-instructions.md` |
| UI primitives | **Radix UI** (custom-themed) | `tech-stack.md` |
| Forms & validation | **React Hook Form + Zod** | `coding-standards.md` |
| Icons | **lucide-react** | `theme-instructions.md` |
| ORM | **Prisma** | `data-model.md` |
| Auth | **Auth.js** (OTP + optional password) | `security.md` |
| Rich text editor | TBD at scaffold (e.g. TipTap) | `ui-inventory.md` |
| Invoice PDF | TBD at scaffold (e.g. pdf-lib / react-pdf) | `integrations.md` |
| Dates / money | date utilities + integer paise helpers | `coding-standards.md` |

## 3. Data & storage

| Concern | Choice | Notes |
|---|---|---|
| Database | **PostgreSQL (Neon)** | Serverless, branching for previews |
| Migrations | **Prisma Migrate** | Additive-first, `migrate deploy` in CI |
| Search (v1) | Postgres `ILIKE` + `pg_trgm` | No extra search infra at launch |
| Images | **ImageKit** | Signed uploads, responsive transforms |
| Cache | **Next.js ISR / `revalidateTag`** | No Redis in v1 |

## 4. External services & APIs

| Service | Purpose | Integration | Account owner |
|---|---|---|---|
| **Razorpay** | Online payments (UPI/cards/netbanking), refunds | Orders/Payments API + webhooks | Client (`D-015`) |
| **Shiprocket** | Shipping and tracking | REST API + webhooks | Client |
| **MSG91** | OTP login + transactional SMS | HTTP API + DLT registration | Client |
| **ZeptoMail** | Transactional email | API + delivery webhooks | Client |
| **ImageKit** | Media storage & delivery | Upload API + URL transforms | Client |
| **Google Analytics 4** | Traffic & funnel analytics | gtag / Measurement Protocol | Client |
| **Vercel Analytics** | Real-user Core Web Vitals | Built-in | Client |
| **Sentry** | Error & performance monitoring; single uptime monitor + DB event alerts (free tier) | SDK | Client |
| **Google Search Console** | SEO monitoring | Domain verification | Client |
| WhatsApp Business API | Order/status notifications (future) | Cloud API | Client |
| **Firebase Cloud Messaging** | Browser push notifications (v1.1, `D-143b`) | Firebase JS SDK + FCM HTTP v1 + service worker | Client |

> Integration behaviour, webhooks, and failure handling: `05-operations/integrations.md`.

## 5. Infrastructure & DevOps

| Concern | Service / tool | Doc |
|---|---|---|
| App hosting | **Vercel** (preview + production) | `deployment.md` |
| Database hosting | **Neon** (provisioned: PG 18, Singapore) | `deployment.md` |
| Source control | **GitHub** | `coding-standards.md` |
| CI/CD | **GitHub Actions** | `testing.md` |
| DNS / TLS | Registrar DNS + Vercel TLS | `deployment.md` |
| Package manager | npm or pnpm (TBD at scaffold) | — |

> **Hosting portability (`D-033`/`D-034`):** Vercel + Neon + PostgreSQL are the recommended default,
> not a lock-in. Any Node.js host + managed Postgres works; MySQL/MariaDB are not used in v1.

## 6. Security & compliance tooling

| Tool / control | Purpose |
|---|---|
| **gitleaks** (pre-commit + CI) | Secret scanning (`D-013`) |
| Secret scanning pre-commit hook | Block secrets at commit |
| Security headers + CSP | XSS/clickjacking mitigation |
| Razorpay hosted checkout | PCI scope SAQ-A |
| MFA + least-privilege accounts | Secret custody (`D-015`) |
| Sentry | Anomaly/error detection |

> Controls and checklists: `04-engineering/security.md`.

## 7. Development & quality tooling

| Tool | Purpose |
|---|---|
| **ESLint + Prettier** | Lint/format gate |
| **Vitest + Testing Library** | Unit/component tests |
| **Playwright** | E2E on critical journeys |
| **Lighthouse CI** | Performance/a11y budgets |
| **Prisma Studio** | DB inspection |
| **Dependabot/Renovate** | Dependency updates |

## 8. Key approaches (summary)

| Approach | Decision |
|---|---|
| Full-stack monolith, modular by domain | `D-008`, `ADR-0001` |
| RSC-first; ISR for catalogue, dynamic for cart/checkout/admin | `architecture.md` |
| Server-authoritative pricing; money in integer paise | `coding-standards.md` |
| Config-first: code defaults + DB overrides, admin-editable | `D-031`, `configuration.md` |
| Admin edits values, not logic/secrets; RBAC + audit | `D-032`, `configuration.md` |
| Webhooks are authoritative for payment status | `integrations.md` |
| Phone/email OTP + optional password auth | `D-010`, `D-145` |
| Security-first, **no security debt** | `D-013`, `D-014` |
| India/INR, English-only for v1 | `D-020`, `D-021` |

## 9. Accounts & ownership

- **Client owns** all production accounts and billing (`D-015`); developer has delegated access.
- Domain: **`onusri.in`**, purchased at WordPress.com (client-owned, `D-162`); DNS/TLS configured on Vercel at launch.
- Secrets live in env/Vercel only — never in the repo or admin.

## 10. Resources & assets

| Resource | Where / format |
|---|---|
| Brand kit (logo SVG, palette, fonts) | Client → ImageKit/repo `public/` |
| Product photography | Client → ImageKit |
| Fonts | Self-hosted `.woff2` via `next/font/local`, subset, licences included |
| Icons | `lucide-react` (tree-shaken) |
| Email templates | HTML templates in `lib/email` (ZeptoMail) |
| Documentation | `docs/` (internal) and `client/` (client-safe) |

## 11. Recurring costs

See `06-project/estimate.md` §Third-party costs (Vercel, Neon, ImageKit, ZeptoMail, SMS, domain,
Razorpay %).

## 12. Source-of-truth index

- Stack detail & alternatives: `04-engineering/tech-stack.md`
- Architecture & rendering: `04-engineering/architecture.md`
- Integrations & webhooks: `05-operations/integrations.md`
- Configuration model: `04-engineering/configuration.md`
- Security: `04-engineering/security.md`
- Environments: `04-engineering/environments.md`
- Testing: `04-engineering/testing.md`
- Deployment: `04-engineering/deployment.md`
