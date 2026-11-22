# Meeting Notes — 2026-11-20 — Email Setup & Error Monitoring

- **Date:** 2026-11-20
- **Type:** Pre-code tooling discussion (internal)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-036`, `D-037`; `docs/05-operations/integrations.md`

---

## Purpose

Clarify the role of transactional email and error monitoring, and finalise the providers.

## Discussion

- Explained the difference:
  - **Transactional email API** (automated sends: order confirmations, OTP fallback) vs
    **business mailbox** (human inbox `support@` you read and reply to).
  - **Sentry** = error/performance monitoring, not a requirement to run the site.
- **Resend** is a transactional API, **not** a mailbox.
- **Zoho** offers both: **Zoho Mail** (mailbox) and **ZeptoMail** (transactional email CPaaS).
- Since the client prefers the Zoho family, **Resend is redundant** — ZeptoMail replaces it.
- Sentry has a generous free tier and provides early warning of checkout/errors; client chose to keep it.

## Decisions

| ID | Decision |
|---|---|
| `D-036` | Email = **Zoho Mail** (inbox) + **Zoho ZeptoMail** (transactional); drop Resend |
| `D-037` | **Sentry retained** for error/performance monitoring |

## Consequences

- One email vendor family; simpler billing and account management.
- Docs updated: tech stack, integrations, environments (`ZEPTOMAIL_API_URL`, `ZEPTOMAIL_SEND_TOKEN`),
  architecture, security, deployment, estimates, client pack.
- Email is implemented behind an adapter (`lib/email`), so the provider can change later.
- Domain email DNS (SPF/DKIM/DMARC) still required for both mailbox and ZeptoMail.

## Action items

| # | Action | Owner |
|---|---|---|
| 1 | Create Zoho Mail mailbox (support@/orders@) + ZeptoMail account | Client |
| 2 | Add domain email DNS records (SPF/DKIM/DMARC) | Client/Developer |
| 3 | Implement email adapter wiring to ZeptoMail | Developer — Phase 1 |
| 4 | Keep Sentry DSN in env; wire error reporting | Developer — Phase 1 |
