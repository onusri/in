// Fails Vercel preview builds before `prisma generate`/`migrate deploy` when the
// Neon-Managed Vercel integration has not injected a per-preview branch.
// Without this guard a preview would fall back to a manual DIRECT_URL, which is
// production today (D-177).
const isPreview = process.env.VERCEL_ENV === "preview";

if (isPreview) {
  const missing = ["DATABASE_URL", "DATABASE_URL_UNPOOLED"].filter((name) => !process.env[name]);

  if (missing.length > 0) {
    console.error(
      [
        "Preview database isolation is not configured.",
        `Missing: ${missing.join(", ")}.`,
        "Install the Neon-Managed Vercel integration and remove manual DATABASE_URL/DIRECT_URL from the Preview scope.",
        "The integration must inject DATABASE_URL and DATABASE_URL_UNPOOLED for each preview branch.",
        "See docs/04-engineering/deployment.md (Preview database isolation).",
      ].join(" "),
    );
    process.exit(1);
  }
}
