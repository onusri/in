# Configuration & Admin Settings

**Status:** CONFIRMED (`D-031`, `D-032`, `D-108`)
**Last updated:** 2026-11-23

**Principle — config-first:** no hardcoded business values. Defaults live in **code**; overrides live
in the **database** and are editable in the **admin**. Secrets and infrastructure stay in **env**.
The store must work fully on defaults from an empty database.

---

## 1. What "no hardcoded settings" means

- No magic numbers or strings for business rules — read from configuration.
- Content (copy, pages, banners, menus, SEO) is stored in the DB, not in components.
- Rates, thresholds, toggles, contact details, and policies are configuration, not constants.
- Defaults exist in code so a fresh install works immediately; the client then overrides in admin.

## 2. What stays in code (NOT admin-editable)

Admin edits **values, not algorithms**. These remain in code/env for safety:

| Stays in code | Why |
|---|---|
| Auth/security rules, roles | Tampering is a breach risk |
| Order status machine, enums | State integrity |
| Money/tax **algorithm** | Correctness (rates are editable) |
| Validation schemas, DB schema/migrations | Data integrity |
| API keys, webhook secrets | Security — env only |
| Business invariants (e.g., refund ≤ paid) | Cannot be "configured" away |
| Layout/design logic | Excluded by `D-032` (no page builder) |

## 3. Resolution order (precedence)

1. **Secrets / infrastructure:** environment variables only (never in the DB, never in admin).
2. **User-facing config:** DB override → code default.
3. **Structured config:** database rows, seeded with defaults.

Settings are read per request through typed accessors, never raw tables. Admin saves revalidate the
storefront layout and affected pages (`D-108`); no deploy is required.

## 4. Config model

### 4.1 Typed key/value settings
- `Setting` table (`key`, `value` JSONB, `group`, `type`, `isPublic`, `schemaVersion`, `updatedBy`, `updatedAt`).
- Code **registry** (`config/settings.ts`): each key declares `default`, `zodSchema`, `label`,
  `description`, `group`, `permission` (owner/staff), `isPublic`, and optional `adminEditable`
  / `input` UI hints. Only wired keys are `adminEditable` (`D-108`).
- `getSetting()` / `getSettings()` server accessors; admin forms generated and validated from the registry.
- Adding a setting = one registry entry + default; it becomes editable with no new UI code.

### 4.2 Structured config entities (admin CRUD)
`TaxRate` · `ShippingZone` + `ShippingRate` · `CodRule` · `PaymentMethodConfig` · `MenuItem` ·
`Banner`/`HomeSection` · `Page`/`LegalPage` · `EmailTemplate` · `FeatureFlag` · `SizeGuide` · `Coupon`.

Each supports ordering, activation/deactivation, validation, and audit.

### 4.3 Seeding defaults
`prisma/seed.ts` seeds defaults from the code registry and sensible structured rows, so the store is
functional out of the box. Changing a default is a code change; the client's overrides are preserved.

## 5. Settings catalog

| Group | Editable items | Default role |
|---|---|---|
| Store | Name, logo, contact, address, hours, socials, currency | Owner |
| Tax | GSTIN, per-category rate + HSN, tax-inclusive flag | Owner |
| Shipping | Zones, pincodes, rates, free-shipping threshold, SLA | Owner |
| COD | Enabled, pincodes, fee, ₹10,000 cap, OTP on/off | Owner |
| Payments | Razorpay on/off, COD on/off, method labels | Owner |
| Catalogue | Categories, collections, size guides, variant defaults, lead times | Owner/Staff |
| Commerce | Returns window, cancellation policy, low-stock threshold, invoice prefix/numbering | Owner |
| Content | Homepage sections, banners, menus, pages/legal, blog, lookbook | Owner/Staff |
| SEO | Default title/description, OG defaults, sitemap/robots toggles | Owner |
| Notifications | Admin recipients, email templates, WhatsApp numbers | Owner |
| Access | Staff users, roles | Owner |
| System | Feature flags, maintenance mode, announcement bar | Owner |

## 6. Admin UX & RBAC

- **Settings hub (`D-108`):** grouped, registry-driven, inline help text; only live settings are
  shown. Paise-backed values use rupee inputs.
- **Roles:** `OWNER` edits every visible setting; `STAFF` edits only `system.announcement` and its
  end date; owner-only changes are rejected **server-side**.
- **Validation:** registry Zod schemas; inline errors + summary; COD-disable confirmation; no-op
  saves report "No changes".
- **Danger guards:** cannot disable all payment methods, set an invalid tax rate, or delete a
  category that has products.
- **Audit log:** `/admin/settings/audit` (owner-only) records who, what, when, and before→after in
  an append-only `SettingAudit`; one-click restore is also audited.
- **Draft/publish** for content; **optimistic concurrency** (`updatedAt`) to avoid overwrites.

## 7. Safety & audit

- Invalid configuration is rejected, never persisted.
- Audit log is **append-only**; support one-click revert of recent changes.
- No secrets in settings — provider keys live only in env.
- Settings changes take effect immediately (cache invalidated); no deploy required.

## 8. What is explicitly NOT a setting (`D-032`)

- Visual page layout / drag-and-drop page builder.
- Security policies, invariants, and schema.
- Algorithms for tax, refunds, or order transitions.

## 9. Acceptance criteria

- [ ] Fresh DB + seed → store works entirely on defaults.
- [ ] Client can change every item in the catalog without a deploy.
- [ ] Every change is validated and audited (who/when/before→after).
- [ ] Staff cannot access owner-only settings (verified server-side).
- [ ] No secret is ever readable from admin or the client bundle.
