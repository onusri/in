# API Conventions

**Status:** PROPOSED
**Last updated:** 2026-11-20

Most mutations use **Server Actions**; **Route Handlers** are reserved for webhooks and external
callbacks. Both follow the conventions below.

---

## Principles

- Validate every input with a **shared Zod schema** (client + server).
- Re-check **authorization server-side** on every action (never trust the client).
- Recompute money/prices server-side; accept only product ids, variant ids, quantities.
- Return typed results; never leak internal error details.
- Idempotency for payment/order operations.

## Server Actions

```ts
// shape
export async function addToCart(input: AddToCartInput): Promise<ActionResult<CartDto>> {
  const parsed = addToCartSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: 'INVALID_INPUT', fieldErrors: ... };
  const user = await requireUser();            // or allow guest
  // ... domain logic ...
  return { ok: true, data: cart };
}
```

- Named by verb+noun: `createOrder`, `updateProduct`, `submitDesignRequest`.
- Co-located in `features/<domain>/actions.ts` with `'use server'`.
- Admin actions call `requireAdmin()` first.
- Revalidate relevant tags after mutation (`revalidateTag('product:'+id)`).

## Route Handlers (webhooks / callbacks)

- `/api/webhooks/razorpay` — verify signature using raw body; respond `200` fast; process idempotently.
- Always verify provider signature; reject unsigned.
- Store processed event ids to dedupe retries.

## Result envelope

```ts
type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; message?: string; fieldErrors?: Record<string, string[]> };
```

HTTP status (for route handlers): `200` ok, `400` validation, `401` unauthenticated,
`403` forbidden, `404` not found, `409` conflict (e.g. out of stock), `422` business rule,
`429` rate limited, `500` unexpected.

## Money & quantities

- Prices in **paise** (integers) in all payloads; format only at the UI edge.
- Quantities positive integers; enforce stock at the server within a transaction.

## Pagination

- Cursor or page+limit, `limit` default 24, max 100. Responses include `nextCursor`/`total`.

## Rate limiting

Apply to: OTP request/verify, login, design-request submit, checkout submit, coupon apply.
Return `429` with `Retry-After`.

## Idempotency

- Checkout submit carries an idempotency key; duplicate submits return the same order.
- Payment webhooks deduped on provider event id.
- Stock decrement inside the order transaction.

## Versioning / stability

- Internal API only; no public versioning in v1. Third-party integrations isolated in `features/payments|shipping` adapters.

## Logging

- Log domain events (order created, payment captured, status changed) as structured JSON with ids.
- Never log secrets, full card data, or OTPs.
