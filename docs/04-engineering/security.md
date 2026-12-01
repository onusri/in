# Security

**Status:** PROPOSED
**Last updated:** 2026-11-30

Security posture for a store handling personal data, OTPs, and payments. Threat model: opportunistic
abuse, payment fraud, credential stuffing, payment tampering. This is a small-business store — controls
are proportionate but non-negotiable.

---

## Security-first operating rule (standing directive)

**Directive (2026-11-20, `D-013`):** Every task on this project follows security norms by default —
design, code, docs, integrations, deployment, and client deliverables. Security is a **gate on every
change**, not a phase.

- **Secure by default:** least privilege; admin is deny-by-default; validate every input; fail closed on payments.
- **No secrets in the repo:** keys/tokens live only in env vars or a secret manager; `.env.example` documents names only.
- **No sensitive data in logs/analytics:** mask phone/email; never log OTPs, tokens, or payment credentials. DB outage logs are sanitized to an event/label/error code only — never the full Prisma error or query values.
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

- Phone/email OTP via Auth.js; codes are requested first, HMAC-hashed at rest, expire in 5 minutes, single-use, max 5 attempts, 30-second resend cooldown, 5 sends per 15 minutes per identifier plus **10 per 15 minutes per IP** (`D-168`).
- **Challenge-based OTP (`D-147`):** an `OtpChallenge` row is created by the send step and consumed on verify; submitting a code without a request fails. Development delivery uses `DEV_OTP_CODE` (default `000000`) outside production; production delivery is not configured, so requests fail closed until MSG91/email ships.
- **Existing identifiers (`D-148`):** register/sign-in resolves to the existing `Customer` (unique email/phone; P2002 handled), so no duplicates are created. Existing-account status is shown only after OTP proof, and OTP sign-in never resets an existing password.
- Session cookies: `HttpOnly`, `Secure`, `SameSite=Lax`; reasonable expiry; rotate on privilege change.
- Admin uses the same auth with role `OWNER|STAFF`. **Every** admin page, server action and export
  route resolves the active `AdminUser` row from the database and re-checks the live role
  server-side; the JWT role is only a hint (`D-176`).
- **Admin accounts (`D-176`):** owner-only `/admin/staff` creates/deactivates `AdminUser` rows and
  changes roles. OTP-first — no password is set from the admin UI; the person signs in with that
  email. Emails are lowercased, unique and immutable after create. Guards: no self role change or
  self-deactivation; the last active owner cannot be demoted or deactivated. Because authority is
  database-backed per request, deactivation/demotion revokes admin access immediately rather than
  at JWT expiry. Staff changes are not yet in a global audit log (`FR-ADM-11` remains open).
- **Cart cookie (`D-064`):** opaque random token, httpOnly, SameSite=Lax, Secure on HTTPS, 30-day
  expiry; cart contents and prices are server-authoritative.
- **OTP-first + optional password (`D-145`):** sign-in and sign-up share the OTP flow; the first verified OTP creates a `Customer`. Customers may add a password; passwords are stored only as scrypt hashes (16-byte salt, N=16384/r=8/p=1, 64-byte key), verified in constant time (unknown identifiers run a dummy check), 8–72 chars. Password sign-in locks an account for 15 minutes after 5 failures; errors are generic. Forgot-password uses a one-time code (dev scaffold; production reset waits on real OTP) and clears the lockout.
- **Profile (`D-145`):** name is prompted after account creation and required at first checkout; name is editable. Verified email/phone are read-only in-app to prevent identifier takeover.
- **Reset hardening:** production password reset must not ship before real OTP send/verify, reset rate limiting and JWT-session revocation on reset (`Q-021`).
- Never reveal whether an email/phone exists (neutral responses).

## Authorization

- Admin/account layouts and pages guard `/admin` and `/account` (redirect on failure), **plus**
  in-action checks (defence in depth); there is no Next middleware layer.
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

## Checkout & order controls

- No COD/offline payment path; checkout is paused until Razorpay is live (`D-109`) and fails closed.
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
- **Preview isolation (`D-177`):** Neon branch-per-preview via the Neon-Managed Vercel integration;
  preview builds and runtime fail closed unless the integration injected `DATABASE_URL` +
  `DATABASE_URL_UNPOOLED`. No manual production DB URLs in the Preview scope. Use a Preview-only
  `AUTH_SECRET`; preview branches clone production data (PII), so restrict preview access (Vercel
  deployment protection) and never use live provider keys there.
- Validate env at boot with Zod (`config/env.ts`) — fail fast if missing.

## Browser push notifications (`D-143b`, v1.1)

- FCM **service-account credentials are server-only** (Vercel env); never expose them with
  `NEXT_PUBLIC_`. The VAPID public key is public by design.
- Token registration endpoints are rate-limited and validated; link a token to a customer only after
  authentication. No token enumeration or token values in logs.
- Consent is explicit, versioned and revocable; store version/time and category choices. Honour
  browser-level revocation and delete tokens on unsubscribe/account deletion.
- No PII, order details or payment data in notification payloads — deep links only.
- Service worker scope is minimal; CSP/Permissions-Policy allow only required FCM endpoints.
- Campaign sends are admin-authorized and confirmed; quiet hours and frequency caps are enforced
  server-side.

## Support tickets (`D-131`, `D-154`)

- Guest access tokens are 32-byte random values; only the SHA-256 hash is stored and the raw token is
  returned once. Guest read/reply is scoped by the token hash.
- Customer access is scoped by `customerId`; staff access requires an active `AdminUser` and role
  checks in the admin actions. Internal notes are filtered server-side for customer/guest reads.
- Intake is rate-limited per contact/customer **and per IP (5/10 min, `D-168`)**. Bodies are plain
  text rendered escaped; tickets must never ask for payment credentials or OTPs.
- Guest links are shown once on screen until email delivery exists; they are `noindex`, never logged,
  and only the token hash is stored. Status, assignment and priority changes create system messages;
  the ticket thread is the audit trail.

## Transport & headers

- HTTPS everywhere (HSTS). CSP (report-only first, then enforce), `X-Content-Type-Options: nosniff`,
  `Referrer-Policy`, `X-Frame-Options`/frame-ancestors, Permissions-Policy.
- **Implemented (`D-167`, production builds):** HSTS (2y, preload), nosniff, strict-origin-when-cross-origin,
  `X-Frame-Options: DENY`, `Permissions-Policy: camera/microphone/geolocation=()`, and CSP
  **report-only**. CSP keeps `script-src 'unsafe-inline'` deliberately — a per-request nonce forces
  dynamic rendering and would break ISR (`D-164`); enforcement/nonce is a documented future trade-off.
- Restrict image/script/frame sources to known providers (ImageKit, Razorpay, GA, Sentry).
  Current report-only policy: `img-src` self/data/blob/ImageKit; `connect-src 'self'`.
- **Fonts are self-hosted**; CSP uses `font-src 'self'` — no external font CDN or third-party font tracking.

## Rate limiting & abuse

- OTP, login, coupon apply, checkout submit, design-request, contact form.
- **Implemented (`D-168`):** shared fixed-window per-IP limiter (`RateLimitBucket`, HMAC IP keys,
  never raw IPs) — OTP send 10/15 min, password sign-in 20/15 min, support intake 5/10 min; fails
  closed on DB errors. Per-identifier/per-account limits unchanged (`D-147`/`D-145`). Coupon/checkout
  limits land with their features.
- Basic bot deterrence on public forms (honeypot + rate limit; captcha if abuse observed).

## Dependency & supply chain

- Lockfile committed; Dependabot/Renovate alerts; audit before releases.
- **Status (`D-166`):** Prisma 7 + `effect` override; `npm audit` = 0 vulnerabilities (2026-11-30).
- Pin major versions; review new dependencies for maintenance/security.

## Backups & recovery

- Neon automated backups + PITR; scheduled logical dumps to object storage (30-day retention).
- **Implemented (`D-169`):** daily `pg_dump` via GitHub Actions into 30-day artifacts (object storage
  pending); restore drill executed 2026-11-30 with matching row counts. Neon PITR window to verify in
  the console. Quarterly restore drill documented in `deployment.md`.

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
- [x] Rate limits active on sensitive endpoints (`D-168`: OTP, password sign-in, support intake; coupon/checkout pending their features)
- [x] CSP/security headers set (`D-167`)
- [x] Dependencies audited; no criticals (`D-166`: `npm audit` 0)
- [x] Backups configured and restore tested (`D-169`: daily dump + drill; secret `C-27` pending)
- [ ] PII logging review complete
