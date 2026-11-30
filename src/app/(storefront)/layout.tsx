import type { ReactNode } from "react";

import { SkipLink } from "@/components/common/skip-link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { settingDefinitions } from "@/config/settings";
import { CustomerProvider } from "@/features/accounts/components/customer-provider";
import { pickCollectionNavLinks, toCategoryNavLinks } from "@/features/catalog/lib/nav";
import { getCategoriesWithCounts, getCollections } from "@/features/catalog/queries";
import { CartDrawer, CartDrawerProvider } from "@/features/cart/components/cart-drawer";
import { brand, brandSeo } from "@/lib/brand";
import { isDatabaseDegraded, withDbRead } from "@/lib/db-resilience";
import { getSetting } from "@/lib/settings";
import { getSiteUrl } from "@/lib/site";

export default async function StorefrontLayout({ children }: { children: ReactNode }) {
  const siteUrl = getSiteUrl();
  const [categories, collections, freeShippingThresholdPaise] = await Promise.all([
    withDbRead("categories", getCategoriesWithCounts, []),
    withDbRead("collections", getCollections, []),
    withDbRead(
      "free-shipping threshold",
      () => getSetting("commerce.freeShippingThresholdPaise"),
      settingDefinitions["commerce.freeShippingThresholdPaise"].defaultValue,
    ),
  ]);
  const degraded = isDatabaseDegraded();
  const categoryLinks = toCategoryNavLinks(
    categories.filter((category) => category._count.products > 0),
  );
  const collectionLinks = pickCollectionNavLinks(collections);

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: "Onusri",
    description: brandSeo.description,
    url: siteUrl,
    telephone: brand.phones.map((phone) => phone.href.replace("tel:+91", "+91")),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Gogoi Market",
      addressLocality: "Duliajan",
      addressRegion: "Assam",
      addressCountry: "IN",
    },
    openingHours: ["Mo-Sa 10:00-19:00"],
  };

  return (
    <CustomerProvider>
      <CartDrawerProvider freeShippingThresholdPaise={freeShippingThresholdPaise}>
        <div className="flex min-h-dvh flex-col">
          <SkipLink />
          {degraded ? (
            <p
              role="status"
              className="border-b border-border bg-brass-soft/20 px-4 py-2 text-center text-xs text-ink"
            >
              Some store data is temporarily unavailable. Cart, account and support actions may be
              limited. Please try again shortly.
            </p>
          ) : null}
          <SiteHeader categories={categoryLinks} collections={collectionLinks} />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter categories={categoryLinks} />
          <CartDrawer />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
            }}
          />
        </div>
      </CartDrawerProvider>
    </CustomerProvider>
  );
}
