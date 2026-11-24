# Coding Standards

**Status:** PROPOSED
**Last updated:** 2026-11-20

Non-negotiables for code quality. Enforced by ESLint/Prettier/TypeScript in CI.

---

## TypeScript

- `strict: true`, `noUncheckedIndexedAccess`, `noImplicitOverride`.
- **No `any`.** Use `unknown` + narrowing, or precise types. `@ts-expect-error` only with a comment explaining why.
- Validate all external input (forms, webhooks, params) with **Zod**; derive types from schemas (`z.infer`).
- Prefer `type` for data shapes, `interface` for extendable contracts (be consistent per file).

## React / Next.js

- **Server Components by default.** Add `'use client'` only when interactivity requires it, and as deep in the tree as possible.
- Data fetching in server components/server actions; no `useEffect` fetch waterfalls for page data.
- Server Actions for mutations; route handlers for webhooks and third-party callbacks.
- Never trust client-supplied prices/quantities — recompute server-side.
- Suspense + skeletons for streamed sections; error boundaries at route segments.
- Keys stable (ids), not array indices for reorderable lists.

## Naming

| Kind | Rule | Example |
|---|---|---|
| Components | PascalCase | `ProductCard.tsx` |
| Hooks | `use` prefix | `useCart` |
| Functions/vars | camelCase | `calculateTotals` |
| Types/interfaces | PascalCase | `OrderStatus` |
| Constants | SCREAMING_SNAKE | `MAX_CART_ITEMS` |
| DB (Prisma) | camelCase fields, PascalCase models | `ProductVariant` |
| Env vars | SCREAMING_SNAKE | `RAZORPAY_KEY_ID` |
| Routes | kebab-case URLs | `/custom-design` |

## Structure

- One component per file; co-locate tests.
- Pure logic (money, tax, shipping, status transitions) lives in `lib/`/`features/*/lib` and is unit-tested.
- No business logic inside components that can instead be a tested function.
- Keep files focused (< ~250 lines); split when it grows.

## Styling

- Tailwind utility classes + semantic tokens only (see `03-design/theme-instructions.md`).
- No raw hex/arbitrary px in components. Use `cn()` helper for conditional classes.
- Responsive mobile-first (`sm:` upward).

## Money & dates

- Money as integer **paise** end-to-end; format via `lib/money.ts` (Indian grouping, `₹`).
- Dates: store UTC, render in `Asia/Kolkata`; never rely on server locale.

## Error handling

- Expected failures return typed results (`{ ok: false, error }`), not thrown strings.
- Unexpected errors → Sentry; user sees a friendly message, never a stack trace.
- Validate at boundaries; fail closed for payments/admin.

## Git workflow

- **Branching:** `main` (deployable) ← short-lived branches `feat/…`, `fix/…`, `chore/…`.
- **Commits:** Conventional Commits (`feat: add variant selector`, `fix: search empty state`).
- **PRs:** small, linked to a requirement/decision ID; require green CI + 1 review (self-review checklist if solo).
- **Never commit** secrets, `.env.local`, or build artefacts (`.gitignore` from Phase 1).

## CI gates (must pass to merge)

1. `eslint` (no errors)
2. `tsc --noEmit`
3. `vitest run` (unit)
4. Playwright smoke on critical paths (nightly + pre-release)
5. Prisma schema valid + migration check

## Definition of done (per task)

- [ ] Requirement ID satisfied
- [ ] Types strict, no `any`
- [ ] Unit tests for logic; e2e for critical flows
- [ ] Loading/empty/error states handled
- [ ] Accessible (keyboard, labels, contrast)
- [ ] Docs updated if behaviour/decision changes (decision log)
