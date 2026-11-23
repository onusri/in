# Onusri — Agent Instructions

This repository is the **Onusri** e-commerce project — **ONUSRI Axomiya Gohona** (short name
**ONUSRI**), an **Assamese jewellery (Axomiya gohona) only** store in Duliajan, Assam. No Mekhela
Sador or outfits. Use the short name for the wordmark/header/SEO; the full name for legal, auth,
footer, and documentation (`D-103`/`D-104`).

**Before doing any work, load and follow the `onusri-project` skill**
(`.opencode/skills/onusri-project/SKILL.md`). It defines the agent's role as the full delivery team,
the documentation discipline, decision-log rules, quality gates, and communication style.

Non-negotiables:

- **Docs-first** — no meaningful work without it being reflected in `docs/`.
- **Decision log is append-only** (`docs/07-decisions/decision-log.md`); log decisions the same session.
- **Every discussion is documented** in `docs/08-meetings/YYYY-MM-DD-topic.md`.
- **`client/` is client-safe only**; internal material stays in `docs/`.
- **Code only when asked in that session**; respect the workstream boundary — feature build vs UI/UX polish (`D-074`).
- **Never commit/push unless explicitly asked.**
- **Security-first (standing rule, `D-013`)** — no secrets/PII in the repo; least privilege; validate input; server-side authz; follow `docs/04-engineering/security.md`. **No security debt:** fix now or raise as a blocker, never defer.
- **UI consistency (`D-076`)** — any UI work follows `docs/03-design/ui-guardrails.md`: semantic tokens/primitives only, complete states, 44px targets, accessibility, canonical patterns; never reintroduce an audited regression. Use the `frontend-design` skill for craft; Onusri brand docs override its anchor selection (`D-081`).
- The decision log is the source of truth; if docs disagree, it wins.

Client-facing entry point: `client/README.md`. Documentation entry point: `docs/README.md`.
