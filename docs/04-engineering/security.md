# Security

**Status:** PROPOSED
**Last updated:** 2026-11-22

Security posture for a store handling personal data, OTPs, and payments. Threat model: opportunistic
abuse, COD fraud, credential stuffing, payment tampering. This is a small-business store — controls
are proportionate but non-negotiable.

---

## Security-first operating rule (standing directive)

**Directive (2026-11-20, `D-013`):** Every task on this project follows security norms by default —
design, code, docs, integrations, deployment, and client deliverables. Security is a **gate on every
change**, not a phase.

- **Secure by default:** least privilege; admin is deny-by-default; validate every input; fail closed on payments.
- **No secrets in the repo:** keys/tokens live only in env vars or a secret manager; `.env.example` documents names only.
- **No sensitive data in logs/analytics:** mask phone/email; never log OTPs, tokens, or payment credentials.
- **Dependencies:** lockfile committed and audited; no unreviewed additions.
- **Review gate:** the pre-launch checklist below plus secret scanning applies to every change, not just release.
- **No security debt:** every security item is fixed immediately or raised as a blocking question. Nothing is carried as "pending later."

## Repository & secret hygiene

- `.gitignore` excludes `node_modules/` (including `.opencode/node_modules/`), `.env*` (except
  `.env.example`), build output, logs, local DBs, and key material.
- Never commit `*.pem`, `*.key`, `*.p12`, `.secrets/`, credentials, or real PII.
- If a secret is committed: **rotate it immediately**, then purge history — do not merely delete the file.
- Local dev uses `.env.local`; deployed envs use Vercel env vars. No secrets in chat/screenshots.
- Secret scanning is enforced **now**: a local pre-commit hook (`.githooks/pre-commit`, enabled via
  `git config core.hooksPath .githooks`) plus a CI workflow (`.github/workflows/secret-scan.yml`).
  Missing/failed security controls are treated as blockers, not follow-ups.
- `.gitattributes` forces LF for hook scripts so secret scanning behaves consistently across platforms.

## Secret custody & access (D-015)

- **Client owns** all production accounts and billing (Vercel, Neon, ImageKit, Razorpay, ZeptoMail, SMS).
- **Developer has delegated, least-privilege access** — only the roles needed to build and deploy.
- **MFA enforced** on every account; recovery codes held securely by the client, never by the developer.
- Credentials are project-scoped and never shared in chat/screenshots or committed; rotation on any doubt.
- **At handover/offboarding:** revoke developer access, rotate keys, confirm client retains ownership.

## Authentication & sessions

- Phone/email OTP via Auth.js; OTPs expire (≤5 min), single-use, rate-limited per number/IP.
- **Dev-only OTP scaffold (`D-061`):** a fixed code (`DEV_OTP_CODE`, default `000000`) is accepted
  **only when `NODE_ENV !== "production"`**. Production requires real MSG91/email OTP verification;
  the bypass is disabled in production by code and must never ship enabled.
- Session cookies: `HttpOnly`, `Secure`, `SameSite=Lax`; reasonable expiry; rotate on privilege change.
- Admin uses same auth with role `OWNER|STAFF`; **every** admin action re-checks role server-side.
- **Cart cookie (`D-064`):** opaque random token, httpOnly, SameSite=Lax, Secure on HTTPS, 30-day
  expiry; cart contents and prices are server-authoritative.
- **OTP-first:** sign-in and sign-up are the same flow; the first verified OTP creates a `Customer`
  (no passwords stored).
- Never reveal whether an email/phone exists (neutral responses).

## Authorization

- Middleware guards `/admin` and `/account`, **plus** in-action checks (defence in depth).
- Object-level checks: a customer can only read/modify their own orders/addresses (no IDOR).
- Server Actions are public endpoints — treat them as untrusted input.
- Admin order transitions are server-checked by role, validated by the status machine, audited in
  `OrderEvent`, and cancellation restocks only `CONFIRMED`/`PACKED` orders.
- Admin product saves are role-checked; stock updates lock the inventory row and can't drop below
  reserved units; removed variants are archived, not deleted; published products require an image +
  active variant. Product image URLs are limited to `/images` or ImageKit hosts.

## Payment security

- Use **Razorpay hosted checkout** → card data never touches our servers → PCI scope **SAQ-A**.
- Verify `razorpay_order_id` + `payment_id` **signature** on callback; webhooks verify `X-Razorpay-Signature` with raw body.
- Server recomputes totals; never trust client amounts.
- Store only provider ids/status — **no** card numbers, CVV, or full payment credentials.
- Idempotent webhook handling; reconcile payments vs orders nightly (alert on mismatch).
- Refunds only via provider API with admin role.

## COD fraud controls

- Pincode serviceability allowlist; **₹10,000 COD cap on the total payable**; **OTP confirmation**;
  prepay above cap; block repeat cancellers (`D-024`).
- **COD OTP (`D-071`):** 6-digit, 5-min expiry, single-use, max 5 attempts; salted scrypt hash;
  bound to phone + cart token hash; 3 sends/10 min per phone, 10 per cart, 60s cooldown; verified
  proof 10 min; claimed atomically with order creation. Dev `000000`; **production fails closed
  until MSG91 is connected**. No OTP or phone is logged.
- Flag repeat-cancellation customers; high-value COD may require prepayment.
- Order creation is server-authoritative, **idempotent** (`checkoutKey`), and decrements stock under a
  row lock; confirmation pages are `noindex`.
- Customer order pages are scoped by `customerId`; cross-customer access returns **404** (IDOR).
  Wishlist mutations require auth.
- Address CRUD is scoped by `customerId`; max **10** per customer; exactly one default is kept when
  addresses exist.

## Input & data protection

- Zod validation at every boundary; parameterised queries via Prisma (no raw SQL string interpolation).
- **Search** uses Prisma's parameterised query builder (never raw SQL); terms are length-capped and
  LIKE wildcard-stripped. The only raw SQL is the inventory `FOR UPDATE` lock, which uses
  parameterised template values. Never use `$queryRawUnsafe` with user input.
- Rich text (product/blog) sanitised on render (allowlist) to prevent stored XSS.
- File uploads (design request): validate MIME + size, scan/limit, store on ImageKit, never execute.
- Output encoding; React escapes by default — avoid `dangerouslySetInnerHTML` except sanitised content.
- PII minimisation: collect only what's needed; mask phone/email in logs.
- Cart/checkout re-checks that every line is an active variant of a `PUBLISHED`, non-deleted
  product; archived/deactivated items are rejected.

## Secrets & config

- Secrets in Vercel env vars (and `.env.local` locally); **never** in repo.
- `.env.example` documents names only.
- Rotate keys on staff change; separate keys per environment.
- Validate env at boot with Zod (`config/env.ts`) — fail fast if missing.

## Transport & headers

- HTTPS everywhere (HSTS). CSP (report-only first, then enforce), `X-Content-Type-Options: nosniff`,
  `Referrer-Policy`, `X-Frame-Options`/frame-ancestors, Permissions-Policy.
- Restrict image/script/frame sources to known providers (ImageKit, Razorpay, GA, Sentry).
- **Fonts are self-hosted**; CSP uses `font-src 'self'` — no external font CDN or third-party font tracking.

## Rate limiting & abuse

- OTP, login, coupon apply, checkout submit, design-request, contact form.
- Basic bot deterrence on public forms (honeypot + rate limit; captcha if abuse observed).

## Dependency & supply chain

- Lockfile committed; Dependabot/Renovate alerts; audit before releases.
- Pin major versions; review new dependencies for maintenance/security.

## Backups & recovery

- Neon automated backups + PITR; scheduled logical dumps to object storage (30-day retention).
- Quarterly restore drill; documented in `deployment.md`.

## Monitoring & incident response

- Sentry for exceptions; alert on webhook failures, 5xx spikes, auth anomalies.
- Incident runbook: contain → assess → communicate → fix → post-mortem (logged in decision log).
- Breach notification process defined with client (legal responsibility, `Q-015`).

## Settings & configuration security (`D-031`)

- Settings changes are **server-authorized by role** (OWNER vs STAFF) and validated before save.
- Every change is **audited** (who/what/when, before→after); the audit log is append-only.
- **No secrets** are stored in or editable from settings; provider keys remain in env only.
- Dangerous changes require confirmation and are guarded (no disabling all payments, no invalid tax).
- Settings are cached and revalidated; only `isPublic` values may reach the browser.

## Pre-launch security checklist

- [ ] Secrets rotated, none in git history
- [ ] Admin routes + actions guarded and tested
- [ ] Webhook signature verification tested (valid + invalid)
- [ ] Rate limits active on sensitive endpoints
- [ ] CSP/security headers set
- [ ] Dependencies audited; no criticals
- [ ] Backups configured and restore tested
- [ ] PII logging review complete
