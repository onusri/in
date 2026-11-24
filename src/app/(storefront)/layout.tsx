import type { ReactNode } from "react";

import { SkipLink } from "@/components/common/skip-link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { pickCollectionNavLinks, toCategoryNavLinks } from "@/features/catalog/lib/nav";
import { getCategoriesWithCounts, getCollections } from "@/features/catalog/queries";
import { brand, brandSeo } from "@/lib/brand";
import { getSiteUrl } from "@/lib/site";

export default async function StorefrontLayout({ children }: { children: ReactNode }) {
  const siteUrl = getSiteUrl();
  const [categories, collections] = await Promise.all([
    getCategoriesWithCounts(),
    getCollections(),
  ]);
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
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <SiteHeader categories={categoryLinks} collections={collectionLinks} />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <SiteFooter categories={categoryLinks} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
