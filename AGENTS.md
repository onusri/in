# Onusri — Agent Instructions

This repository is the **Onusri** e-commerce project (jewellery + traditional outfits, India).

**Before doing any work, load and follow the `onusri-project` skill**
(`.opencode/skills/onusri-project/SKILL.md`). It defines the agent's role as the full delivery team,
the documentation discipline, decision-log rules, quality gates, and communication style.

Non-negotiables:

- **Docs-first** — no meaningful work without it being reflected in `docs/`.
- **Decision log is append-only** (`docs/07-decisions/decision-log.md`); log decisions the same session.
- **Every discussion is documented** in `docs/08-meetings/YYYY-MM-DD-topic.md`.
- **`client/` is client-safe only**; internal material stays in `docs/`.
- **No code until explicitly told**; the project is currently documentation-first.
- **Never commit/push unless explicitly asked.**
- **Security-first (standing rule, `D-013`)** — no secrets/PII in the repo; least privilege; validate input; server-side authz; follow `docs/04-engineering/security.md`. **No security debt:** fix now or raise as a blocker, never defer.
- The decision log is the source of truth; if docs disagree, it wins.

Client-facing entry point: `client/README.md`. Documentation entry point: `docs/README.md`.
