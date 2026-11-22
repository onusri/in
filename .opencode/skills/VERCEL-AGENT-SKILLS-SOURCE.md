# Vercel Agent Skills — Source & License

- **Source:** https://github.com/vercel-labs/agent-skills
- **Commit:** `5a37a6329fbad3666c3207392a6a7c0110e92efb`
- **Installed:** 2026-11-22, project-scoped under `.opencode/skills/`.
- **License:** MIT (declared in the upstream `README.md`; the upstream repo does not include a
  standalone LICENSE file). Copyright belongs to Vercel Labs / Vercel Inc.
- **Install method:** manual copy of the skill directories; nested upstream `AGENTS.md` files were
  removed so they are not auto-loaded as project instructions. `SKILL.md`, rules, references, and
  scripts are preserved.

## Installed

| Upstream folder | Installed skill |
|---|---|
| `react-best-practices` | `vercel-react-best-practices` |
| `composition-patterns` | `vercel-composition-patterns` |
| `react-view-transitions` | `vercel-react-view-transitions` |
| `web-design-guidelines` | `web-design-guidelines` |
| `writing-guidelines` | `writing-guidelines` |
| `deploy-to-vercel` | `deploy-to-vercel` |
| `vercel-cli-with-tokens` | `vercel-cli-with-tokens` |
| `vercel-optimize` | `vercel-optimize` |

Folder names match each skill’s frontmatter `name` (opencode requirement).

**Skipped:** `react-native-skills` — not applicable to this Next.js project.

## Onusri precedence (`D-082`)

- Onusri brand/design docs and `docs/03-design/ui-guardrails.md` override design guidance.
- `docs/03-design/content-style-guide.md` overrides writing guidance.
- `AGENTS.md`, the decision log, and `docs/04-engineering/security.md` override all operations.
- Never deploy, push, change Vercel env/domains/plans, or run mutating CLI commands without
  explicit user approval.
- Never print, echo, or commit tokens. Use `.env.local` (gitignored); the client owns production
  accounts (`D-015`).
- `vercel-optimize` scripts are inert until explicitly run; review before executing.
- Windows/PowerShell workspace: adapt Unix shell snippets (`bash`, `mktemp`, `grep`) before running.
