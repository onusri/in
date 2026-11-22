# Meeting Notes — 2026-11-20 — VPS Portability, Image CDN (ImageKit)

- **Date:** 2026-11-20
- **Type:** Pre-code architecture discussion (internal)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-033`, `D-035`; `docs/04-engineering/deployment.md`; `docs/04-engineering/stack-and-services.md`

---

## Purpose

Confirm whether the project can later move to a VPS, and decide the image CDN (Cloudinary vs ImageKit).

## Discussion

### VPS portability
- Confirmed the app is standard **Next.js + PostgreSQL**, so it can move to a VPS later.
- "No code change" means **no business-logic rewrite**; some **infrastructure/config** changes are
  unavoidable: deploy method (Docker + reverse proxy/TLS), env/secrets, DB connection, image loader,
  cron, cache, CI.
- To keep migration near code-free, we will use standard Next.js APIs, env-driven config, and media
  behind an adapter; avoid Vercel-only functions.

### Image CDN
- Compared Cloudinary and ImageKit: both do responsive transforms, auto format/quality, CDN, signed
  uploads, video.
- Cloudinary: stronger advanced/AI transforms; more complex; can cost more at scale.
- ImageKit: simpler, often cheaper (especially bandwidth), good fit for an image-heavy catalogue.
- Neither is a lock-in: media is behind an adapter (`lib/imagekit.ts`), storing only file paths.

## Decisions

| ID | Decision |
|---|---|
| `D-033` (re-affirmed) | Hosting portable; VPS migration is an infra/config change, not a rewrite |
| `D-035` | Standardise on **ImageKit** (replacing Cloudinary); supersedes media portion of `D-007` |

## Consequences

- Docs updated from Cloudinary → ImageKit (tech stack, integrations, environments, data model,
  architecture, security, performance, estimates, client pack).
- Env vars: `IMAGEKIT_PUBLIC_KEY`, `IMAGEKIT_PRIVATE_KEY`, `IMAGEKIT_URL_ENDPOINT`.
- `ProductImage`/uploads store ImageKit `filePath`.
- VPS migration checklist added to `deployment.md`.

## Action items

| # | Action | Owner |
|---|---|---|
| 1 | Create ImageKit account (client-owned, `D-015`) when Phase 1 starts | Client/Developer |
| 2 | Implement media adapter (`lib/imagekit.ts`) behind a provider interface | Developer — Phase 1 |
| 3 | Add VPS migration notes/checklist | Developer — Done |
