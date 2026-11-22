# Meeting Notes — 2026-11-22 — UI/UX Workstream

- **Date:** 2026-11-22
- **Type:** Working agreement — parallel workstream
- **Attendees:** Bridge person (client liaison), Developer (agent)
- **Related:** `D-074`; `D-012`; `D-058`; `03-design/ui-audit.md`

---

## Context

The project has multiple parallel sessions. Feature building continues in a separate
session. This session is dedicated to **UI/UX work** so visual and interaction quality
progresses at the same time as the functional build.

## Agreement

- This session owns **design documentation + UI polish of existing code**.
- Feature building (new routes, domain logic, data model, commerce behaviour) stays in
  the feature-building session.
- UI polish may edit components, styling, layout, copy within the content style guide,
  and accessibility — **without** changing prices, tax, shipping, auth, or order logic.
- If a UI change needs new data or a new feature, it is documented here as a dependency
  and handed to the feature session instead of being built here.
- Every change follows the docs-first rule: audit and plan first, then code, then update
  this note / the decision log in the same session.

## In scope

- Design-system gap closure (tokens, type scale, shadows, primitives, states).
- Storefront polish: header/nav, home, PLP, PDP, cart, checkout, account.
- Admin UI consistency and usability.
- Accessibility pass (WCAG 2.1 AA) and mobile touch targets.
- Design docs kept in sync with implemented UI.

## Out of scope

- New features or routes; schema/migrations; payment/shipping/tax logic.
- Brand-kit replacement (final assets still pending, `D-019`).
- Photography/content production.

## Decisions

- `D-074` — UI/UX workstream separated from feature building; docs + code polish allowed
  here, no new features or commerce logic.

## Action items

| Action | Owner | Due |
|---|---|---|
| Produce UI audit (`03-design/ui-audit.md`) and prioritised backlog | Developer | This session |
| Close design-system token/primitives gaps | Developer | This session |
| Storefront polish wave 1 (header, nav, a11y, touch targets) | Developer | This session |
| Storefront polish wave 2 (PLP, PDP, cart/checkout controls) | Developer | This session |
| Admin polish (active nav, tables, dashboard) | Developer | This session |
| Review polished UI in browser and sign off | Bridge person | After each wave |

## Open questions

- None blocking. Brand-kit arrival (`D-019`) will trigger a token value swap only.

---

## Work completed (same session)

- **Design system:** fluid `text-display/h1/h2/h3/price` tokens, warm shadows, `on-brand`/
  `on-accent`, `danger-hover`; canonical `ink`/`muted` naming (`D-075`).
- **Primitives:** `Select`, `EmptyState`, `Skeleton`, `SkipLink`, `Breadcrumbs`; Button active/
  danger states and 44px small size; Input hover/invalid states.
- **Navigation:** keyboard/outside-close Shop menu; full-screen mobile menu with focus trap,
  ESC, scroll lock; 44px header targets; skip link; footer token colours.
- **Storefront:** home link fix and type tokens; PLP mobile filter/sort sheet + skeleton +
  breadcrumbs; PDP sticky mobile add-to-cart, size-guide link, screen-colour note, hover zoom;
  cart/checkout touch targets, `Select`, error summary, tabular prices; sold-out card state.
- **Admin:** active nav, linked dashboard stats, scoped table headers, `Select` filters.
- **System:** `not-found`, `error`, and route `loading` states.

## Verification

`typecheck`, `lint`, `tests 38/38`, `build` all pass; smoke-tested key routes (200) and 404.
Browser review/sign-off by the bridge person remains the open action.

---

## Follow-up (same session) — UI rulebook & skill

**Request:** document what was fixed so current/future feature sessions follow the latest UI rules
and old issues cannot return; update the skill accordingly.

**Done:**
- Created `03-design/ui-guardrails.md`: required reading, workstream boundaries, non-negotiables,
  canonical pattern register, regression ledger, new-UI checklist, feature-dependency handoff,
  enforcement.
- Linked guardrails from `theme-instructions.md`, `ui-inventory.md`, and `ui-audit.md`.
- Logged `D-076` (standing UI rule for all sessions).
- Updated the `onusri-project` skill: session-scoped build permission, UI consistency gate,
  UI DoD, UI anti-patterns, current snapshot, new §11 workstream rules; updated `AGENTS.md`.

**Action:** restart opencode so the updated skill is loaded (config-time file).

---

## Bugfix (same session) — header menus

**Report:** Shop dropdown and mobile menu “not responding”.

**Diagnosis:** the mobile menu panel is `position: fixed` inside the sticky `<header>`, and the
header uses `backdrop-blur`. `backdrop-filter` makes the header the containing block for fixed
descendants, so the “full-screen” panel rendered as a ~96px strip at the top. The Shop dropdown
itself was verified working with real CDP clicks at desktop widths.

**Fix:** render the mobile menu panel through `createPortal(..., document.body)` so it escapes the
header’s containing block/stacking context. Verified 320/360/390/768/1024/1280: full viewport,
close restores scroll + focus, Shop opens and closes correctly, no horizontal overflow.
Codified in `ui-guardrails.md` (overlay portal rule + regression ledger) so future sessions cannot
reintroduce it.


