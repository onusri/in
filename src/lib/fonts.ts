import localFont from "next/font/local";

/** Brand display font — self-hosted Cinzel Decorative (SIL OFL), D-047/D-056. */
export const displayFont = localFont({
  src: [
    { path: "../fonts/cinzel-decorative-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/cinzel-decorative-700.woff2", weight: "700", style: "normal" },
    { path: "../fonts/cinzel-decorative-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-cinzel",
  display: "swap",
  preload: true,
  fallback: ["Georgia", "Times New Roman", "serif"],
});

/** Body/UI font — self-hosted Inter variable (SIL OFL), D-047. */
export const bodyFont = localFont({
  src: [{ path: "../fonts/inter-var.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});
