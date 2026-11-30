import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { brandSeo } from "@/lib/brand";
import { bodyFont, displayFont } from "@/lib/fonts";
import { getSiteUrl } from "@/lib/site";
import { TouchFeedback } from "@/components/common/touch-feedback";
import { ToastProvider } from "@/components/ui/toast";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: brandSeo.title,
    template: "%s | ONUSRI",
  },
  description: brandSeo.description,
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "ONUSRI",
    title: brandSeo.title,
    description: brandSeo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: brandSeo.title,
    description: brandSeo.description,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="min-h-dvh bg-bg font-body text-ink antialiased">
        <TouchFeedback />
        <ToastProvider>{children}</ToastProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
