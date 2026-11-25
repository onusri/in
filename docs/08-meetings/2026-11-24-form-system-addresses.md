# Meeting Notes — 2026-11-24 — Form System + Address Book

- **Date:** 2026-11-24
- **Type:** UI system build + feature UX (authorized by bridge)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-151`; `FR-ACC-*`; `04-engineering/security.md` (input validation)

---

## Audit findings

- Primitives `Input`/`Select`/`Textarea`/`Button` exist and are token-clean, but
  every form hand-rolls labels, required markers, hints, and errors; checkboxes
  are raw browser defaults; no shared drawer shell exists (each overlay would
  reinvent focus/ESC/scroll handling).
- Address form lived inline in the list page, had no unsaved-changes protection,
  used `window.confirm` for deletes, no disabled-when-pristine Save, and mixed
  autocomplete coverage.
- Backend is complete and stays untouched: `addressSchema` (Zod), full CRUD +
  default + 10-address cap enforced server-side.

## Implemented

- `components/ui/field.tsx`: label above, red-asterisk required marker (native
  `required` mirrors it for AT), optional hint, inline error slot with
  `name-hint`/`name-error` id convention.
- `components/ui/checkbox.tsx`: native input, 44px row, brand accent, visible focus.
- `components/ui/drawer.tsx`: native-dialog right rail (full-screen mobile),
  sticky footer slot, header with eyebrow/title/close; Escape/backdrop fire the
  caller's guard instead of closing blindly.
- Address book rebuilt on the three primitives: list + Add (disabled at cap),
  edit drawer prefilled per address, dirty-tracked Save (disabled while pristine),
  discard confirmation, inline delete confirmation, proper autocomplete/input types,
  read-only India row, server inline errors preserved.
- Deliberate deviations, documented not silent: inputs stay `h-11` (44px system
  beats the brief's 48–52px); no new Radio primitive (no current usage — add with
  its first use); login/auth forms untouched (parallel session active there).

## Verification

- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — pass.
- `npm run build` — pass. `/account/addresses` resolves behind auth.
- Visual/interaction pass (drawer feel, guard flows, mobile sheet) belongs with
  the bridge person's signed-in browser review.

## Docs updated (same session)

- Decision log: `D-151` (CONFIRMED).
- `03-design/theme-instructions.md`: component inventory (Field/Checkbox/Drawer).
- `03-design/ui-guardrails.md`: form-field + drawer canonical rows.
- `03-design/ui-audit.md`: verification entry.

## Open questions

None.

---

## Refinement — address drawer polish (same day, `D-152`)

- Hints render below inputs (Field default); name/phone align in the 2-col row.
- Phone: integrated +91 prefix affix, `tel` + numeric keyboard, pasted numbers
  normalised (+91/91/0 prefixes and separators stripped) before the unchanged
  Zod check; backend regex untouched.
- State: native datalist with the 28 states + 8 UTs (suggestion only; the free-text
  schema is unchanged). Country: read-only Field, fixed India.
- Disabled buttons sitewide now read solid (`bg-border`/`text-muted`, AA) instead
  of 50% opacity — applies to the drawer Save and everywhere else.
- Drawer header/footer already fixed with independent body scroll; background scroll
  already locked; native dialog already traps focus, handles Escape, and returns
  focus; unsaved-changes and delete confirmations already inline.
- Verified: typecheck ✓, lint ✓, tests ✓, build ✓.
- Docs: `D-152` logged; audit entry above.
