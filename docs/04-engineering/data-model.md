# Data Model

**Status:** CONFIRMED — variant model (`D-040`), inventory (`D-041`), returns (`D-042`), jewellery-only product type (`D-103`)
**Last updated:** 2026-11-25

Relational model (PostgreSQL + Prisma). IDs are `cuid`/`uuid`. All tables have `createdAt`/`updatedAt`.
Soft-delete (`deletedAt`) on catalog/content entities to protect order history references.

---

## Principles

- **Postgres + Prisma**, foreign keys enforced, migrations via Prisma Migrate.
- **Money as integer paise** — never floats.
- **Immutable snapshots** on orders/invoices (product, price, address, tax).
- **Server-authoritative totals** — recompute at order creation.
- **Transactions** for order creation + stock changes (no oversell).
- **Audit** order status changes and settings changes.
- **Soft delete** catalog/content; orders are archived via status, never hard-deleted.
- **Idempotency** for payment webhooks.

## Entity relationship (high level)

```
Category 1─* Product 1─* ProductImage
Product 1─* ProductOption 1─* ProductOptionValue
Product 1─* ProductVariant *─* ProductOptionValue   (via VariantOptionValue)
ProductVariant 1─1 Inventory
Product *─* Collection  (via ProductCollection)
Product 1─* Review
Category 1─* SizeGuide

Customer 1─* Address
Customer 1─* Cart 1─* CartItem *─1 ProductVariant
Customer 1─* Order 1─* OrderItem
Order 1─* OrderEvent
Order 1─1 Payment 1─* Refund
Order 1─1 Shipment
Order 1─1 Invoice
Order *─1 Coupon 1─* CouponRedemption
Payment 1─* PaymentWebhookEvent

Customer 1─* WishlistItem *─1 Product

BlogPost · LookbookItem · Page · DesignRequest
Setting · SettingAudit · TaxRate · ShippingZone/ShippingRate
PaymentMethodConfig · MenuItem · Banner/HomeSection · EmailTemplate · FeatureFlag
```

---

## Catalog

### Category / Collection
- `Category`: id, name, slug (unique), parentId (nullable; unused in v1), description, image
  (unused in v1), seoTitle/seoDescription, sortOrder, isActive, deletedAt. Admin blocks archive
  while any product references it (`D-107`).
- `Collection`: id, name, slug (unique), description, heroImage, isFeatured, startsAt/endsAt, isActive, deletedAt.
- `ProductCollection`: productId, collectionId (composite PK).

### Product
- id, title, slug (unique), description (rich), shortDescription
- `categoryId` (FK), status (`DRAFT|PUBLISHED|ARCHIVED`)
- `productType`: `JEWELLERY` (single value; outfit ranges are out of scope, `D-103`)
- brand/material/occasion (enum set or tags)
- seoTitle, seoDescription, ogImage
- `isFeatured`, `isMadeToOrder`, `leadTimeDays`
- deletedAt, timestamps
- Indexes: slug (unique), status, categoryId; trigram on title/description for search.

### ProductOption → ProductOptionValue → Variant (`D-040`)
Normalised options keep variants flexible across product types (Size/Length/Metal/Stone).

- `ProductOption`: id, productId, name (e.g. "Size", "Metal"), position.
- `ProductOptionValue`: id, optionId, value (e.g. "M", "Gold"), position.
- `ProductVariant`: id, productId, sku (unique), pricePaise, compareAtPricePaise, weightGrams, barcode, isActive.
- `VariantOptionValue`: variantId + optionValueId (composite unique) — defines the variant.
- Variant label is derived from its option values (e.g. "M / Gold / Kundan").
- Filtering queries option values directly; adding a new attribute = data, not schema.

### Inventory (`D-041`)
- `Inventory`: variantId (PK, 1–1), quantity, reserved, lowStockThreshold, updatedAt.
- Available = `quantity − reserved`. Decrement/reserve inside the order transaction.
- Low-stock alerts read `quantity ≤ lowStockThreshold`.

### ProductImage
- id, productId, `filePath` (ImageKit), url, alt, width, height, position, isPrimary.

### SizeGuide
- id, name, categoryId (nullable), unit (`IN|CM`), rows (JSON array of objects keyed by column label), notes. The admin requires a category and enforces one guide per category; the product page renders the first guide for its category (`D-106`).

### Review
- id, productId, customerId (nullable), rating (1–5), title, body, isApproved, createdAt.

---

## Cart

- `Cart`: id, customerId (nullable), token (unique, for guests), updatedAt.
- `CartItem`: id, cartId, variantId, quantity; unique(cartId, variantId).
- Guest cart keyed by cookie token; merged into the customer cart on login.

---

## Commerce

### Customer / AdminUser / Address
- `Customer`: id, phone (unique, nullable), email (unique, nullable), name, passwordHash (nullable, scrypt), failedLoginAttempts, lockedUntil, emailVerified.
- `OtpChallenge`: id, identifier, channel (`EMAIL|PHONE`), codeHash (HMAC-SHA256), attempts, expiresAt, consumedAt, createdAt; one active challenge per identifier (`D-147`).
- `RateLimitBucket` (`D-168`): id, key (HMAC-SHA256 of scope+IP — raw IPs never stored), scope, windowStart, count, createdAt; unique (key, scope, windowStart); aligned fixed windows; buckets older than 24h cleaned up opportunistically.
- Email and phone are separate unique identifiers. The same person may hold two `Customer` rows (one per identifier) until an identity-linking policy exists (`Q-022`).
- `AdminUser`: id, email (unique), name, role (`OWNER|STAFF`), isActive.
- `Address`: id, customerId, name, phone, line1, line2, city, state, pincode, country (IN), isDefault.

### Order
- id, `orderNumber` (unique), `checkoutKey` (nullable, unique — checkout idempotency), customerId (nullable = guest), status, paymentMethod
- amounts (paise): subtotal, discount, shipping, tax (included), total; currency (INR)
- couponId (nullable)
- **shipping/billing address snapshots** (JSON, immutable)
- `reservationExpiresAt` (nullable, stock hold), notes, placedAt, cancelledAt, deletedAt (admin archive)
- Indexes: orderNumber, customerId, status, createdAt, pincode.

### OrderItem
- id, orderId, variantId/productId (nullable), **snapshots**: title, variantLabel, sku, imageUrl,
  `unitPricePaise`, `taxRatePct`, `hsn`, quantity, `lineTotalPaise`.
- Snapshots keep historical invoices correct even after products change.

### OrderEvent (audit / tracking timeline)
- id, orderId, type (`PLACED|CONFIRMED|PACKED|SHIPPED|DELIVERED|CANCELLED|RETURNED|REFUNDED|NOTE`),
  message, actorId, createdAt.

### Payment / Refund
- `Payment`: id, orderId (1–1), provider (`razorpay`), providerOrderId, providerPaymentId, status
  (`CREATED|PAID|FAILED|REFUNDED`), amountPaise, method, createdAt.
- `Refund`: id, orderId, paymentId, amountPaise, reason, providerRefundId, status, createdAt.

### PaymentWebhookEvent (idempotency)
- id, provider, `providerEventId` (unique), type, payload (JSON), processedAt, createdAt.
- Dedupes retries; authoritative fallback for payment status.

### Shipment
- id, orderId (1–1), courier, awb, trackingUrl, status (`PENDING|IN_TRANSIT|DELIVERED|RTO`),
  shippedAt, deliveredAt.

### Invoice
- id, orderId (1–1), `invoiceNumber` (unique, sequential), gstin, taxSummary (JSON), pdfUrl, issuedAt.

### Coupon / CouponRedemption
- `Coupon`: id, code (unique, case-insensitive), type (`FLAT|PERCENT`), value, minOrderPaise,
  maxDiscountPaise, startsAt, endsAt, usageLimit, usedCount, isActive.
- `CouponRedemption`: id, couponId, orderId, customerId, amountPaise; unique(couponId, orderId).

### Returns (v1 — `D-042`)
- Admin-managed: mark order `RETURNED`/`REFUNDED`, record a `Refund`, and note the reason in
  `OrderEvent`. **No self-service return portal or Return entity in v1.**

---

## Accounts

- `WishlistItem`: id, customerId, productId, createdAt; unique(customerId, productId).
  Guest wishlist is client-side and merged on login.
- `NewsletterSubscriber`: id, email (unique, lowercased), status (`SUBSCRIBED|UNSUBSCRIBED`),
  source, unsubscribeToken (unique, cuid), consentAt, unsubscribedAt, ipHash (HMAC of the client
  IP, never raw), createdAt, updatedAt. Single opt-in with a consent note; campaigns and double
  opt-in wait on ZeptoMail (`D-098`).
- Auth: OTP-first + optional password (`D-010`, `D-145`); the first verified OTP creates the `Customer`; JWT sessions (no session tables in v1).

---

## Support (`D-131`, `D-154`)

- `SupportTicket`: id, customerId (nullable), orderId (nullable), contactName/email/phone snapshot,
  category (`ORDER_DELIVERY|PRODUCT_SIZING|RETURNS_EXCHANGE|PAYMENT|BESPOKE|OTHER`), subject,
  status (`NEW|OPEN|AWAITING_CUSTOMER|RESOLVED|CLOSED`), priority (`NORMAL|HIGH|URGENT`),
  assignedToId (AdminUser), guestTokenHash (unique, SHA-256), lastMessageAt, timestamps.
- `SupportMessage`: id, ticketId, authorType (`CUSTOMER|STAFF|SYSTEM`), authorCustomerId/authorAdminId
  (nullable), body, isInternal, createdAt. Customers and guests never see internal messages.
- Guest access token is 32 random bytes; only its hash is stored (raw token returned once). Intake
  limits: 3 guest tickets/10 min per contact, 5 customer tickets/10 min.

---

## Content

- `BlogPost`: id, title, slug, excerpt, coverImage, body, category, seo*, status, publishedAt.
- `LookbookItem`: id, title, image, caption, productLinks[], position.
- `Page` / `LegalPage`: id, slug, title, body, seo*, status, updatedAt.
- `DesignRequest`: id, customerId (nullable), name, phone, email, occasion, budgetRange, description,
  imageUrls[], status (`NEW|CONTACTED|QUOTED|WON|LOST`), notes, createdAt.

---

## Configuration & settings (`D-031`)

Typed `Setting` (key/value JSONB) with code defaults, plus structured config: `TaxRate`,
`ShippingZone`/`ShippingRate`, `PaymentMethodConfig`, `MenuItem`, `Banner`/`HomeSection`,
`Page`, `EmailTemplate`, `FeatureFlag`, `SettingAudit`. See `configuration.md`. Secrets never stored here.

---

## Enums (canonical)

- `OrderStatus`: PENDING, CONFIRMED, PACKED, SHIPPED, DELIVERED, CANCELLED, RETURNED, REFUNDED
- `PaymentMethod`: RAZORPAY
- `PaymentStatus`: CREATED, PAID, FAILED, REFUNDED
- `ProductStatus`: DRAFT, PUBLISHED, ARCHIVED
- `ProductType`: JEWELLERY
- `AdminRole`: OWNER, STAFF
- `ShipmentStatus`: PENDING, IN_TRANSIT, DELIVERED, RTO
- `CouponType`: FLAT, PERCENT
- `NewsletterStatus`: SUBSCRIBED, UNSUBSCRIBED
- `DesignRequestStatus`: NEW, CONTACTED, QUOTED, WON, LOST

---

## Constraints & indexes

- **Unique:** slugs, SKUs, orderNumber, invoiceNumber, coupon code (ci), cart token, providerEventId,
  (cartId, variantId), (customerId, productId) wishlist, (couponId, orderId).
- **Index:** status, createdAt, customerId, categoryId, variantId, pincode, providerPaymentId.
- **FK behaviour:** restrict on referenced catalog rows; soft-delete instead of cascade for history.

## Rules

- Money in integer paise; format INR at the UI edge.
- Snapshots immutable after placement.
- Stock decrement/reservation inside the order transaction; Razorpay-only payments (`D-109`).
- Webhooks idempotent via `PaymentWebhookEvent`.
- Every order status change writes an `OrderEvent`.
- No secrets in any config table.
