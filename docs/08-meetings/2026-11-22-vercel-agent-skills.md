# Meeting Notes — 2026-11-22 — Vercel Agent Skills

- **Date:** 2026-11-22
- **Type:** Tooling / skill installation
- **Attendees:** Bridge person (request), Developer (agent)
- **Related:** `D-082`; `D-081` (frontend-design), `D-074`/`D-076` (UI rules)

---

## Request

Install the skill collection at `https://github.com/vercel-labs/agent-skills/`.

## Source & review

- Repo: `vercel-labs/agent-skills` at commit `5a37a6329fbad3666c3207392a6a7c0110e92efb`.
- License: **MIT** declared in the upstream README; the repo does not ship a standalone LICENSE
  file. Attribution/source recorded in `.opencode/skills/VERCEL-AGENT-SKILLS-SOURCE.md`.
- Security review: no auto-executing hooks/plugins; skills are instructions plus optional scripts
  that run only when invoked. `vercel-optimize` shells out to the Vercel CLI and redacts tokens;
  `vercel-cli-with-tokens` contains commands that would print token values (overridden by an
  Onusri security note); `deploy-to-vercel` can push/deploy (overridden: explicit approval only);
  `writing-guidelines` fetches its rules over the network at review time.
- Nested upstream `AGENTS.md` files were removed from the vendored copies so they are not
  auto-loaded as project instructions.

## Installed (8)

Project-scoped under `.opencode/skills/` (folder = frontmatter name):

- `vercel-react-best-practices`
- `vercel-composition-patterns`
- `vercel-react-view-transitions`
- `web-design-guidelines`
- `writing-guidelines`
- `deploy-to-vercel`
- `vercel-cli-with-tokens`
- `vercel-optimize`

**Skipped:** `react-native-skills` — not applicable to the Next.js project. Can be added later if
needed.

## Decision

`D-082` — installed the 8 skills as project tooling. Onusri brand/design/security docs override
them; operations require explicit approval; no secrets printed or committed.

## Guardrails added

- Onusri notes at the top of the deploy/token/optimize/UI-audit/writing skills.
- `onusri-project` skill §11 lists the installed helpers and precedence.
- `ui-guardrails.md` records the audit helpers and precedence.

## Verification

- Every installed folder has `SKILL.md`; folder names match frontmatter `name`.
- No nested `AGENTS.md`; no hooks/plugins installed.
- Deploy/optimize skills stay dormant until a Vercel project exists.
- **Restart opencode** to register the new skills.

## Follow-ups

- Refresh from upstream deliberately (record the new commit) rather than auto-updating.
- Keep the client-owned Vercel account policy (`D-015`) when deployment starts.
