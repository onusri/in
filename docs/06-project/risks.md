# Risk Register

**Status:** LIVING
**Last updated:** 2026-11-30

L = likelihood, I = impact (High/Med/Low). Score = L×I (H/M/L). Owner is who acts on it.
Review weekly; update status.

| ID | Risk | L | I | Mitigation | Owner | Status |
|---|---|---|---|---|---|---|
| R-001 | Launch inputs (GST/HSN table, Shiprocket serviceability, photography, SKU data) still pending | M | H | Client checklist (`C-08`–`C-14`); placeholders meanwhile; flag launch blockers early | Dev + Client | Reduced — brand/taxonomy/shipping answered (`D-084`–`D-088`) |
| R-002 | Product photography/brand assets delayed → design + launch slip | H | H | Agree deadline; design with placeholders; make launch conditional on assets | Client | Open |
| R-003 | Razorpay KYC/activation delay | M | H | Client starts KYC at M0; build on test keys; don't block dev | Client | Open |
| R-004 | COD fraud / high returns | M | M | Retired — COD removed (`D-109`) | — | Closed |
| R-005 | Price/tax bugs (GST, rounding) | M | H | Server-authoritative totals, unit tests, invoice review with client CA | Dev | Open |
| R-006 | Scope creep (Should/Could pulled into v1) | H | M | Signed scope; change-request process; log every change | Dev + Client | Open |
| R-007 | Payment webhook missed → order stuck | M | H | Reconciliation job + alerts; authoritative webhook + status machine | Dev | Open |
| R-008 | Overselling on stock | M | M | Transactional decrement; low-stock alerts | Dev | Open |
| R-009 | Performance regressions (heavy images/3rd-party tags) | M | M | Perf budgets in CI; image pipeline; lazy third-parties | Dev | Open |
| R-010 | Legal/compliance gaps (privacy, returns, GST invoice) | M | M | Provide templates; client/CA approval; go-live checklist | Client | Open |
| R-011 | Single-developer bus factor | M | H | Documented decisions + runbook + handover docs; client owns accounts | Dev | Open |
| R-012 | Secret leak / key exposure | L | H | Secrets in Vercel only; rotation policy; no secrets in git; pre-commit checks | Dev | Open |
| R-013 | Client review delays | M | M | ≤3-day review SLA in comms plan; async approvals | Client | Open |
| R-014 | Third-party outage (Razorpay/ImageKit/Neon) | L | H | Status monitoring; graceful errors; retries; provider SLAs | Dev | Open |
| R-015 | SMS/OTP deliverability & DLT registration snags | M | M | Start DLT early; email-OTP fallback | Client + Dev | Open |
| R-016 | Support scope added after sign-off (`D-131`); build effort and staffing may slip launch | M | H | `CR-001` with impact; build inside admin/content phases; train client staff early; keep v1 support scope fixed (no live chat/AI) | Dev + Client | Open |
| R-017 | Notification fatigue or low opt-in after browser permission prompts | M | M | Value-first copy, soft prompt with cooldown, per-category preferences, quiet hours/frequency caps, easy opt-out; measure opt-in/opt-out | Dev + Client | Open |
| R-018 | Browser/platform constraints and FCM changes (iOS Home Screen only, permission requires a gesture, token expiry) | M | M | Consent UI only on gesture, honest iOS guidance, feature flag, stale-token cleanup, email/account remain authoritative | Dev | Open |
| R-019 | Password auth raises brute-force and reset-abuse risk; production reset is disabled until real OTP ships | M | H | scrypt hashes, constant-time verify, 5-failure/15-minute lockout, generic errors, dev-only reset gate; complete `Q-021` (rate limits + session revocation) before enabling reset | Dev | Open |
| R-020 | Festive 10× spike (NFR-SCALE-01) exhausts Neon connections/plan — every serverless instance holds a pg pool against the pooler; cold compute adds write latency | M | H | `Q-030`: launch-tier decision + pool sizing + load test before bridal season; ISR absorbs read traffic (`D-164`) | Dev + Client | Open |
| R-021 | Preview deploys run migrations against the production Neon branch — a bad migration in a preview hits live data | M | H | `D-177`: Neon-Managed integration branch-per-preview chosen; preview build/runtime fail closed without injected DB vars; installation pending (`C-28`), so previews are blocked (not unsafe) meanwhile; daily backup + drill (`D-169`) softens worst case | Bridge + Dev | Open |

## Review cadence

- Weekly during build; monthly during retainer.
- Any risk moving to High/High is escalated in the weekly report with a decision request.
- Closed risks are marked with the resolving decision ID.
