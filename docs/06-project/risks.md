# Risk Register

**Status:** LIVING
**Last updated:** 2026-11-22

L = likelihood, I = impact (High/Med/Low). Score = L×I (H/M/L). Owner is who acts on it.
Review weekly; update status.

| ID | Risk | L | I | Mitigation | Owner | Status |
|---|---|---|---|---|---|---|
| R-001 | Launch inputs (GST/HSN table, pincodes, photography, SKU data) still pending | M | H | Client checklist (`C-08`–`C-14`); placeholders meanwhile; flag launch blockers early | Dev + Client | Reduced — brand/taxonomy/shipping answered (`D-084`–`D-088`) |
| R-002 | Product photography/brand assets delayed → design + launch slip | H | H | Agree deadline; design with placeholders; make launch conditional on assets | Client | Open |
| R-003 | Razorpay KYC/activation delay | M | H | Client starts KYC at M0; build on test keys; don't block dev | Client | Open |
| R-004 | COD fraud / high returns | M | M | Pincode allowlist, value cap, OTP confirmation, prepay high-value | Client + Dev | Open |
| R-005 | Price/tax bugs (GST, rounding) | M | H | Server-authoritative totals, unit tests, invoice review with client CA | Dev | Open |
| R-006 | Scope creep (Should/Could pulled into v1) | H | M | Signed scope; change-request process; log every change | Dev + Client | Open |
| R-007 | Payment webhook missed → order stuck | M | H | Reconciliation job + alerts; authoritative webhook + status machine | Dev | Open |
| R-008 | Overselling on stock | M | M | Transactional decrement; low-stock alerts; COD policy | Dev | Open |
| R-009 | Performance regressions (heavy images/3rd-party tags) | M | M | Perf budgets in CI; image pipeline; lazy third-parties | Dev | Open |
| R-010 | Legal/compliance gaps (privacy, returns, GST invoice) | M | M | Provide templates; client/CA approval; go-live checklist | Client | Open |
| R-011 | Single-developer bus factor | M | H | Documented decisions + runbook + handover docs; client owns accounts | Dev | Open |
| R-012 | Secret leak / key exposure | L | H | Secrets in Vercel only; rotation policy; no secrets in git; pre-commit checks | Dev | Open |
| R-013 | Client review delays | M | M | ≤3-day review SLA in comms plan; async approvals | Client | Open |
| R-014 | Third-party outage (Razorpay/ImageKit/Neon) | L | H | Status monitoring; graceful errors; retries; provider SLAs | Dev | Open |
| R-015 | SMS/OTP deliverability & DLT registration snags | M | M | Start DLT early; email-OTP fallback | Client + Dev | Open |

## Review cadence

- Weekly during build; monthly during retainer.
- Any risk moving to High/High is escalated in the weekly report with a decision request.
- Closed risks are marked with the resolving decision ID.
