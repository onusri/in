import type { Metadata } from "next";
import type { ReactNode } from "react";

import { bodyFont, displayFont } from "@/lib/fonts";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Onusri",
    template: "%s | Onusri",
  },
  description: "Jewellery and traditional outfits, crafted in India.",
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="min-h-dvh bg-bg font-body text-ink antialiased">{children}</body>
    </html>
  );
}
