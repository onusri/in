# Meeting Notes — 2026-11-24 — Customer Support Centre

- **Date:** 2026-11-24
- **Type:** UI redesign (later reverted — see below)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-156`; parallel session `D-154`/`D-155` (support backend — untouched)

---

## Direction (superseded)

Rebuild `/support` as a Customer Care Centre: FAQ search over the real FAQ index,
4 topic cards deep-linking answers and preselecting the form topic, signed-in
request history, guest explainer, WhatsApp/call cards, and a guided form.

## Revert (same session, per explicit bridge instruction: "revert my UI only")

All UI changes were rolled back to the pre-session state:

- `support/page.tsx` — original intro + form + sidebar restored verbatim.
- `support-request-form.tsx` — original fields, validation, and success flow restored.
- `faq/page.tsx` — local FAQ array restored; shared-module import removed.
- `support/t/[token]/page.tsx`, `account/support/[id]/page.tsx` — confirmation banner additions removed.
- Deleted new files: `features/faq/faqs.ts`, `support-topic-grid.tsx`, `support-faq-search.tsx`.
- No dangling imports; `typecheck`, `lint`, `tests` (120), `build` all green; `/support` serves the original design.

Untouched throughout: the parallel session's uncommitted support backend (service, actions, queries, tests, migration, auth flows), all docs except this note, and `D-156` itself (kept as the record of the explored direction).

## Open questions

- Whether the support-centre redesign should return in a later session, coordinated with the parallel backend track to avoid overlapping the same untracked files.
