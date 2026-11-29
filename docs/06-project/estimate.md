# Estimation & Pricing

**Status:** PROPOSED — internal rationale; client-facing summary in `client/proposal.md`
**Last updated:** 2026-11-20

---

## Effort breakdown

| Phase | Deliverables | Hours |
|---|---|---|
| 1. Foundation | Repo, schema, auth, design system, seed, CI, preview deploy | 40 |
| 2. Catalogue | PLP + filters, PDP, variants, size guides, SEO | 50 |
| 3. Commerce core | Cart, coupons, address/shipping, Razorpay, GST invoice, emails | 50 |
| 4. Accounts & admin | Accounts, tracking, wishlist, admin CRUD, design inbox | 60 |
| 5. Content & bespoke | Blog, lookbook, custom-design form + notifications | 30 |
| 6. Launch | SEO/a11y/perf, legal pages, deploy, QA, training | 30 |
| **Subtotal** | | **290** |
| Buffer (PM, revisions, unknowns ~20%) | | **~60** |
| **Total** | | **~350 h** |

## Pricing options

| Package | Includes | Price (INR) |
|---|---|---|
| **Demo MVP** | Catalogue, PDP, cart, Razorpay (stubbed ok); no admin/accounts | ₹1.2L – 1.8L |
| **Full v1 (fixed)** | All v1 Must + Should (subject to timeline) | **₹3.0L – 4.5L** |
| Hourly fallback | If scope shifts materially | ₹1,000 – 1,500/hr |
| Post-launch retainer | Hosting mgmt, fixes, small features, SEO review | ₹15k – 25k/mo |

**Recommendation:** fixed **₹3.5L** for Full v1 with 40/30/30 billing:
- 40% on signing (M0),
- 30% at M3 (commerce core working),
- 30% at M6 (go-live).

## Included

- Design system implementation, responsive storefront, admin, integrations listed, deployment, training, 2–4 weeks hypercare.

## Excluded (separate quote)

- Copywriting, product photography, logo/brand design
- Content entry beyond seed/initial batch
- Paid ads, SEO off-page campaigns
- Third-party subscription costs (see below)
- Ongoing maintenance after hypercare (retainer)

## Third-party / recurring costs (client pays directly)

| Item | Indicative |
|---|---|
| Vercel Pro | ~₹1,700/mo |
| Neon Postgres | usage-based, ~₹0–2,000/mo |
| ImageKit | ~₹0–2,000/mo |
| ZeptoMail email | ~₹0–1,500/mo |
| Domain | ~₹1,100/yr (₹899 + 18% GST renewal) |
| Monitoring (Sentry Free) | $0; email-only; paid Team/phone upgrade optional |
| Firebase Cloud Messaging (browser push, v1.1) | free (Spark; client-owned project) |
| SMS/OTP | per-message |
| Razorpay | ~2% per transaction |

## Assumptions

- Scope as per `02-product/feature-scope.md` v1 Must/Should.
- Client supplies content/assets on schedule.
- One review round per milestone; extra rounds are change requests.
- Changes to Must scope require a logged change request with revised estimate.

## Payment & invoicing

- Invoices per milestone; GST as applicable.
- Work pauses if invoices are >14 days overdue (after one reminder).
