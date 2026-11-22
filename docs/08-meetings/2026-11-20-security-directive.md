# Meeting Notes — 2026-11-20 — Security Directive

- **Date:** 2026-11-20
- **Type:** Directive (bridge person → delivery team)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-013`; `docs/04-engineering/security.md`

---

## Purpose

Record the client-side directive that all project work must follow security norms, and fold it into
standing practice.

## Discussion

- Bridge person stated: **"our work must follow all security norms."**
- Agreed this is a **standing rule** across every discipline (design, code, docs, integrations,
  deployment, client deliverables), not a single task or a pre-launch phase.
- Confirmed the existing security posture in `04-engineering/security.md` is the reference; added an
  explicit security-first operating rule and repository/secret hygiene section.

## Decisions made

| ID | Decision |
|---|---|
| D-013 | Adopt security-first standing rule for all work; add `.gitignore` for dependencies/secrets/build output |
| D-014 | No security debt — security items fixed immediately or raised as blockers; secret scanning enforced now (local + CI) |
| D-015 | Account ownership (Q-007): client owns all production accounts/billing; developer has delegated least-privilege access with MFA |

## Actions taken

| # | Action | Owner | Status |
|---|---|---|---|
| 1 | Created `.gitignore` (node_modules incl. `.opencode/node_modules`, `.env*` except `.env.example`, keys, build/log/test artefacts) | Developer | Done |
| 2 | Added security-first directive to `docs/04-engineering/security.md` | Developer | Done |
| 3 | Added security-first prime directive to the `onusri-project` skill + `AGENTS.md` | Developer | Done |
| 4 | Installed local secret-scan pre-commit hook (`.githooks/pre-commit`, via `core.hooksPath`) + CI scan (`.github/workflows/secret-scan.yml`) | Developer | Done |
| 5 | Confirm client-side account ownership & key rotation policy (Q-007) | Client | Done — `D-015` |

## Open questions

- `Q-007` — who owns/creates hosting, DB, Cloudinary, Razorpay, email accounts (affects secret custody).
- `Q-015` — legal/privacy copy and breach-notification responsibilities.

## Next

Security gates apply to every change from now on; the pre-launch security checklist remains in
`04-engineering/security.md`. **No security debt:** items are fixed now or raised as a blocking
question — never deferred. This is a standing rule (`D-013`).
