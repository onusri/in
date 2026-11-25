# Meeting Notes — 2026-11-24 — Customer Account Portal

- **Date:** 2026-11-24
- **Type:** UI redesign + build (existing data only; authorized by bridge)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-149`; `D-074` (workstream boundary); `FR-ACC-*`

---

## Direction

Retire the old tab-bar `/account` CSS and ship a boutique customer portal: luxury,
minimal, responsive, fully functional on real data. No mock records, no fake
submissions, no invented fields.

## IA decision (researched, not guessed)

| Nav item | Verdict | Basis |
|---|---|---|
| Overview | Build (greeting, 3 real stats, recent 3 with covers, quick links) | Real queries exist |
| Personal Information | Build (name edit; email/phone read-only identifiers) | Schema has name only; no DOB/split |
| Address Book | Keep manager, new shell | Full CRUD + single default exists; no billing default in model |
| My Orders | Real-status filter chips + cards with covers | 8 real `OrderStatus` values; grouped honestly |
| Order detail | Restyle + WhatsApp-initiated returns CTA on DELIVERED | Events/shipment/payment real; no invoice endpoint |
| My Wishlist | Keep shared product cards, new shell | Real |
| Returns & Exchanges | Honest desk: policy + eligible DELIVERED + WhatsApp/call start + history | No RMA backend — nothing filed silently |
| Notifications | Honest register: always-on transactional + newsletter path | No prefs backend — no fake toggles |
| Login & Security | Real password set/change + sign-out + OTP explainer | Password backend real; no session list backend |
| Auth pages | Left as the existing OTP/password flow | Out of scope; parallel session active |

Deliberately absent: DOB, first/last split, billing default, RMA submission,
notification toggles, session-device list, invoice download, review submission.

## Implemented

- Shell: `account/layout.tsx` (240px sticky rail + identity; mobile stacked identity +
  vertical list; all routes behind `requireCustomer`), grouped `AccountNav` (icons,
  active states, bottom sign-out), `account/loading.tsx` skeleton.
- Pages: overview rewrite, profile rewrite (info only), new `security/`,
  `returns/`, `notifications/` routes; orders filter via `?status=` with covers
  (`getCustomerOrders` extended with optional status filter + cover items);
  order-detail returns CTA.
- No schema change, no new packages, no auth/cart/pricing logic touched.

## Verification

- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — pass.
- `npm run build` — pass. All 8 account routes resolve; signed-out requests
  correctly redirect to `/login` (route protection intact).
- Full visual + interaction pass needs a signed-in browser session (bridge QA).

## Parallel-session note

Another delivery session is active in auth/profile territory (`D-145`–`D-148`,
login/signup/register/forgot-password, password + OTP service files). Overlapping
files were verified intact at handover; converge explicitly before either session
touches shared account files again.

## Docs updated (same session)

- Decision log: `D-149` (CONFIRMED).
- `03-design/ui-inventory.md`: Account section rewritten (checkout name-step line preserved).
- `03-design/ui-guardrails.md`: Account nav canonical row.
- `03-design/ui-audit.md`: `UI-58` DONE + verification entry.

## Action items

| Action | Owner | Due |
|---|---|---|
| Signed-in visual/interaction QA (all pages + mobile nav + filters) | Bridge person | Next review |
| Converge with parallel auth session on shared files | Bridge person / agent | Before next account/auth change |

## Open questions

None (honest-state assumptions documented above, not silent guesses).

---

## Refinement — Personal Information (same day)

- Welcome banner stays only for `?welcome=1` arrivals and its CTA is now "Add your
  name", focusing the Full Name input (`FocusNameButton`; reduced-motion aware) —
  no redundant "you are here" messaging, Skip kept as a quiet ghost action.
- Sidebar identity verified: nameless customers see "My account" + contact, never an
  email as the display name.
- Form split into an "Editable" name section and a tinted read-only identifiers
  block; email shows a Verified badge only from the backend `emailVerified` flag;
  no phone add/verify flow exists in the backend, so none is implied.
- Save enables only on unsaved changes (dirty tracking, baseline resets on save);
  inline field errors, loading/success/error states kept; `isLoading` disables the
  button against double submits.
- Support line condensed to one muted line with real WhatsApp + call links
  (`brand` constants, no hardcoded numbers).
- Page rhythm `space-y-6` → `space-y-5`. Verified: typecheck ✓, lint ✓, tests ✓, build ✓.

---

## Refinement — final dashboard pass (same day)

- Identity never shows an email as the name: nameless customers see "My account"
  with their contact below, and a neutral person mark instead of email initials.
- Profile-completion prompt rebuilt as the same quiet icon row as the security
  prompt (tinted bg retained as the priority cue, primary action kept).
- Stat + quick-link cards gain explicit `active:` states alongside hover/focus;
  stat padding tightened on mobile (`p-3`) so tracked labels can't overflow 360px.
- Sidebar gets `lg:self-start` so the sticky rail actually sticks instead of
  stretching; quick-link copy corrected to "Name and contact".
- Verified: typecheck ✓, lint ✓. Counts re-confirmed live from the same
  queries as the header badges (no new data paths).

---

## Fix — wishlist grid to 2 columns (same day)

- Bridge review with screenshot: 4 product columns squeezed beside the account rail
  and the filter rail rendered cramped, truncated cards with overflowing actions.
- `ShopCatalog` (and the shared loading shell) accept a `gridClassName` override;
  the wishlist passes a 2-column grid. Shared grids elsewhere untouched.

---

## Refinement — dashboard polish (same day)

- Bridge brief: keep layout/identity; tighten hierarchy and rhythm.
- Security prompt rebuilt as a quiet icon row (Lock in brass-soft circle, `text-lg`
  title, secondary action) instead of a second heavy card.
- Stat cards gain hover-nudging arrows (`group-hover:translate-x`, motion-safe);
  quick-link copy corrected to "Name and contact".
- Empty orders: muted Package icon, balanced padding, primary + secondary actions.
- Page rhythm `space-y-8` → `space-y-6`, list margins `mt-4` → `mt-3`.
- Verified: typecheck ✓, lint ✓.

---

## Fix — skeleton covers content only (same day)

- Bridge review: the sidebar never reloads during account navigation (the layout
  persists), so a rail skeleton is wrong — it would flash a duplicate sidebar.
- `account/loading.tsx` now renders the content-area skeleton only.
