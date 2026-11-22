# Meeting Notes — 2026-11-20 — Architecture Stack Review

- **Date:** 2026-11-20
- **Type:** Pre-code architecture discussion (internal)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-001`, `D-030`, `ADR-0001`, `docs/04-engineering/tech-stack.md`

---

## Purpose

Before writing any code, revisit the stack and settle whether to build fully custom vs. a
raw-PHP-frontend + Laravel-backend split, with an eye to future-proofing and growth.

## Question raised

> "Do we write the complete project from scratch and custom, or frontend custom PHP and backend
> Laravel? What is your best suggestion for future-proof and growing tech?"

## Discussion

- Clarified that "raw PHP frontend + Laravel backend" is an anti-pattern: Laravel already includes
  the frontend (Blade / Livewire / Inertia) and admin (Filament). Splitting adds duplicated
  routing/auth, a larger security surface, and two mental models.
- "Custom" means custom **business logic** on proven frameworks — not re-implementing auth,
  payments, or security.
- Compared: Next.js full-stack, Laravel full-stack, Laravel API + Next.js, and raw PHP.
- Key insight: the deciding factor is **who maintains the site long-term**, not language hype.
  Scalability at this scale is driven by DB design, caching, and ops — not PHP vs Node.

## Decision

**Stay with Next.js full-stack (TypeScript)** (`D-030`). Long-term maintainers are a **JS/TS team**.
Rejected: raw-PHP frontend + Laravel split, Laravel full-stack, from-scratch PHP.

## Consequences

- One language and one deployable (monolith, modular by domain) — simpler to build, run, and hand over.
- SEO/SSR and performance stay first-class.
- Admin panel is custom-built (already scoped in the estimate), not Filament.
- Revisit only if the maintainer profile changes (e.g. a PHP/Laravel team takes over).

## Open for next discussion

Project structure/folders, design language, exact technologies/versions and services, rendering
and data approaches, admin/content approach, testing, deployment, and handover.
