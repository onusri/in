# Meeting Notes — 2026-11-20 — Hosting & Database

- **Date:** 2026-11-20
- **Type:** Pre-code infrastructure discussion (internal)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-033`, `D-034`, `docs/04-engineering/deployment.md`, `docs/04-engineering/stack-and-services.md`

---

## Purpose

Clarify whether Vercel + Neon are required, and whether any managed host / database engine can be used.

## Discussion

- Confirmed Vercel + Neon are a **recommended default, not a requirement**. The stack only requires a
  **Node.js** runtime and a **PostgreSQL** database.
- Clarified that **PHP support is irrelevant** — the project is Next.js/Node (`D-030`); PHP would mean
  a different stack (Laravel), not a hosting option.
- Reviewed alternatives: managed PaaS (Render/Railway/Fly), cloud providers with India regions
  (AWS/GCP/Azure), self-hosted VPS with Docker, and existing client hosting.
- Database: **PostgreSQL** strongly preferred (Prisma, JSONB, trigram); MySQL/MariaDB possible but
  require trade-offs, so not chosen for v1.
- Confirmed portability: standard Next.js + standard Postgres means migration to another host/DB
  provider is feasible without a rewrite.

## Decisions

| ID | Decision |
|---|---|
| `D-033` | Hosting: Vercel + Neon as recommended default; portable to any Node.js host + managed Postgres |
| `D-034` | Database: PostgreSQL standard; MySQL/MariaDB not used in v1 |

## Consequences

- Docs updated to state portability explicitly (deployment, stack inventory, tech stack).
- No hosting action needed during the code-hold; accounts set up in Phase 1 per `D-015` (client owns).
- If cost/latency/residency becomes a constraint, re-evaluate with a logged decision; no code rewrite.

## Action items

| # | Action | Owner |
|---|---|---|
| 1 | Keep Vercel + Neon as default in docs | Developer — Done |
| 2 | Create Vercel/Neon accounts (client-owned) when Phase 1 starts | Client/Developer |
| 3 | Revisit region (Singapore vs Mumbai) at deployment | Developer |
