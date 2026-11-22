# Meeting Notes — 2026-11-22 — Frontend Design Skill

- **Date:** 2026-11-22
- **Type:** Tooling / skill installation
- **Attendees:** Bridge person (request), Developer (agent)
- **Related:** `D-081`; `D-074`/`D-076` (UI workstream + guardrails)

---

## Request

Install the `frontend-design` skill from
`https://github.com/Ilm-Alan/frontend-design` so UI work has stronger craft direction.

## Source & review

- Repo: `Ilm-Alan/frontend-design` at commit `f8966e6cc9b90247aa102d71f7e675ec3462b419`.
- Contents: `SKILL.md`, `README.md`, `LICENSE.txt` (MIT, © 2025 Alan). No scripts, hooks,
  network calls, or executable code — markdown guidance only; reviewed before install.
- Installed project-scoped at `.opencode/skills/frontend-design/` (`SKILL.md` + `LICENSE.txt`).

## Decision

`D-081` — adopt the skill as **UI craft/content tooling**, but keep Onusri’s established brand
(“Heirloom Modern”, olive/red/brass + bone, Cinzel Decorative + Inter) as the source of truth. The
skill’s eight aesthetic anchors must not override the Onusri design docs or guardrails; an anchor
may only be used for a genuinely new, unbranded surface after a decision.

A project note was added at the top of the installed `SKILL.md` stating this precedence.

## Wiring

- `onusri-project` skill: UI section says to load `frontend-design` for craft; anchors are
  subordinate.
- `AGENTS.md` UI non-negotiable references the skill and the precedence rule.
- `ui-guardrails.md` enforcement section records the tooling rule.

## Verification

- Frontmatter `name: frontend-design` matches the folder; description present; skill path follows
  `.opencode/skills/<name>/SKILL.md`.
- No executable files installed.

## Follow-ups

- **Restart opencode** to register the new skill — config-time files are loaded at startup.
- Optional: install globally under `~/.config/opencode/skills/frontend-design` if it should be
  available outside this repo; currently it is project-scoped.
