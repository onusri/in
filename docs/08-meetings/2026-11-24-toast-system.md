# Meeting Notes — 2026-11-24 — Toast System

- **Date:** 2026-11-24
- **Type:** Reusable system build (no integrations; authorized by bridge)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-140`; `03-design/theme-instructions.md` (Toast/Alert spec); frontend-design skill (brand-locked)

---

## Direction

Design a sitewide toast notification system as a reusable primitive. Do NOT integrate
it into any action now — wiring points come next on instruction. Best-fit first uses
(bridge + developer aligned): post-add-to-bag prompt navigating to the bag page,
wishlist add confirmations, then other small actions. Positioning must never prevent
exploring.

## Design (skill sequence)

- **Context:** confirm-then-continue feedback without page or focus theft.
- **Anchor:** inherited Heirloom Modern — bone surface, ink text, brass progress,
  semantic status colours; no new anchor per `D-081`.
- **Differentiator:** a quiet lifetime hairline — the toast shows its own remaining
  time and pauses (bar included) while hovered or focused.
- **System:** tokens only; 44px close; `status`/`alert` roles; reduced-motion aware.
- **Implementation:** `lib/toast.ts` (pure queue reducer) + `components/ui/toast.tsx`
  (provider, viewport, card); mounted once in the root layout.

## Non-blocking rules (the "don't prevent exploring" contract)

- Bottom-center, `bottom-24` on mobile (clears the sticky buy bar) / `bottom-8`
  desktop; `max-w-sm`; viewport is pointer-transparent, cards take pointer events.
- Never auto-focuses, never traps; auto-dismiss 4.5s (configurable, `0` = sticky);
  hover/focus pauses both timer and progress bar; max 3, extras dropped.
- Errors use assertive `role="alert"`; success/info use polite `role="status"`.

## Verification

- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 92/92 pass
  (7 new queue unit tests). `npm run build` — pass.
- Home renders 200; viewport mounts empty (no visual change until first `toast()`).
- Live behaviour (timing feel, pause, action navigation) needs a browser pass once
  the first integration lands.

## Docs updated (same session)

- Decision log: `D-140` (CONFIRMED).
- `03-design/ui-guardrails.md`: Toasts canonical row.
- `03-design/ui-audit.md`: verification entry.

## Open questions

- Where to integrate next, if anywhere beyond these two? Awaiting bridge instruction.

---

## Revision — best-fit integrations (same day, `D-141`)

- Wishlist toggle (both button variants): save → toast + View-wishlist action;
  remove → plain toast; `announce={false}` inside the quick-view dialog.
- PDP add-to-bag: toast replaces the inline success (errors stay inline, danger).
- Deliberately untouched: product cards (button Added state suffices), quick-view
  add (inline message; toast would hide behind the modal), newsletter (inline
  status already correct).
- Verification: typecheck ✓, lint ✓, tests 92/92 ✓, build ✓, PDP + home → 200.
- Docs: `D-141` logged; audit entry above.

---

## Revision — audit closed, primitive recorded (same day, `D-142`)

- Bridge: integrate only best-fit actions; if none, record the toast for future reuse.
- Full audit outcome: wishlist + PDP add are the only toast points. Everything else
  already confirms in context — cards (button state), quick-view add + newsletter
  (inline; toast would hide behind the modal or double-announce), address/cart
  stepper/remove (visible list changes), auth (inline + redirect), profile/custom/
  contact (no in-app actions), admin (internal conventions, out of scope).
- onusri-project skill §11 now names `components/ui/toast.tsx` + `lib/toast.ts` as
  the canonical notification primitive — no second notice system, ever.
- No code changed in this revision; D-142 logged; audit entry above.
