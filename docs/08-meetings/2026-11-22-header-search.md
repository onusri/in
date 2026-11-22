# Meeting Notes — 2026-11-22 — Header Search

- **Date:** 2026-11-22
- **Type:** UI/UX change (search entry)
- **Attendees:** Bridge person (request), Developer (agent)
- **Related:** `D-079`; `D-069` (search build), `D-074`/`D-076` (UI rules)

---

## Request

- No separate search bar on `/search` and no search icon that navigates to an empty search page.
- The header itself becomes the search bar, full width.
- The header search is always available to collect input; on submit it navigates to
  `/search?q=…` with results.
- Mobile-first UI.

## Decision

`D-079` — one **full-width header search row** under the main header row, using a native
`GET /search` form. It replaces the header search-icon link, the page-level search form, and the
mobile-menu search form. On `/search` the input is prefilled from `q`.
**Revised by `D-080`:** the header row itself becomes the search form on icon click; no extra row.

## Implementation

> **Superseded by the revision below (`D-080`).** Kept as history of the first iteration.

- New `components/layout/header-search.tsx` (client): `type="search"`, search icon cue, 44px input,
  submit button, `role="search"`, prefilled from `useSearchParams()` inside a Suspense boundary.
- Header order: utility bar → logo/nav/icons row → full-width search row; the mobile-first row is
  `h-14` with 16px gutters.
- Removed the header search icon; removed the `/search` page form; removed the mobile-menu form.
- Header is now **152px** sticky; cart/checkout sticky asides move to `lg:top-40`; PDP anchor
  offset to `scroll-mt-40`.
- `/search` copy points to the header bar; results/count and suggestions remain.

## Verification

> First-iteration results (superseded by the revision below).

- `typecheck`, `lint`, `tests 38/38`, `build` pass.
- CDP: header **154px**; one search form; no search-icon link; submit `kundan` → `/search?q=kundan`
  with “2 piece(s) found”; header input prefilled on `/search`; no form in `main` or mobile menu;
  mobile input 233×44 at 360 with no overflow; screenshots reviewed at 1280 and 360.

## Notes

- Not autofocusing the input on load: on mobile that opens the keyboard and moves the viewport
  before the user asks to search. The bar is always visible and one tap/keystroke away.
- A `frontend-design` skill is not present in this workspace; project UI guardrails were applied.

---

## Revision (same session) — header morphs into search

**Direction:** not a separate search section; clicking the search icon turns the header itself into
the search bar.

- Restored the header **search icon**; it toggles an in-place search mode (`D-080`).
- When open, the 64px main row is replaced by a full-width form (input + submit + close); the
  underlying logo/nav/icons become `invisible` + `inert`, so focus and screen readers stay in the
  form.
- Input autofocuses; ESC / outside click / X close it and return focus to the trigger.
- Submit uses native `GET /search?q=…`; the header reloads closed. Reopening on `/search` reads
  `q` from the URL and prefills the input.
- Header height stays **97px** (no new row); cart/checkout sticky offsets return to `top-28` and
  the PDP anchor to `scroll-mt-28`.
- Removed `onSubmit`-close: unmounting the form in the submit handler blocked native navigation;
  the full reload now closes the mode.
- Mobile: input 224×44, submit 44×44, close 44×44 at 360; no overflow.

## Verification — revision

- CDP: header 97px; icon opens the form with input focused; `kundan` submit → `/search?q=kundan`
  (“Results for kundan”); reopening prefilled `kundan`; ESC closes and focuses the trigger;
  outside click closes; mobile has no overflow.
- `typecheck`, `lint`, `tests 38/38`, `build` pass.

---

## Polish (same session) — single contained field

**Direction:** one container, fewer buttons, icon-only, and clearly distinct “clear input” vs
“close search”.

- The field is one `h-11` bordered container with the focus ring on the container. Inside:
  leading **search icon = submit**, and an in-field **X = clear** that appears only when text
  exists. A separate **back-arrow outside** the field closes search mode.
- Removed the text “Search” button and the native WebKit search cancel so there is only one clear
  control.
- Clear keeps search mode open and refocuses the input; back-arrow/ESC/outside close and return
  focus to the search trigger.
- Header remains 97px; submit still navigates to `/search?q=…`; reopening on results prefills.
- Mobile at 360: field 276×44 (inset ring), input 232 wide when empty, in-field search/clear
  targets 44×44, outside back-arrow 44×44, no overflow.
- Logged `D-083`; guardrails/UI inventory updated.
