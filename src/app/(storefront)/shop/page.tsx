import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { ShopCatalogPage } from "@/features/catalog/components/shop/shop-catalog-page";
import type { ShopFilterQuery } from "@/features/catalog/lib/shop-filter";
import { getAllProducts } from "@/features/catalog/queries";

type SearchParams = {
  sort?: string | string[];
  category?: string | string[];
  collection?: string | string[];
  availability?: string | string[];
  occasion?: string | string[];
  minPrice?: string | string[];
  maxPrice?: string | string[];
};

export const metadata: Metadata = {
  title: "Shop all Assamese jewellery",
  description:
    "Browse every ONUSRI piece — Dhulbiri, Golpota, bridal sets and silver earcuffs. Traditional Assamese jewellery, designed in Duliajan, Assam.",
  alternates: { canonical: "/shop" },
  openGraph: {
    title: "Shop all Assamese jewellery",
    description:
      "Browse every ONUSRI piece — Dhulbiri, Golpota, bridal sets and silver earcuffs, designed in Duliajan, Assam.",
    url: "/shop",
  },
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const query = await searchParams;
  const products = await getAllProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
      <ShopCatalogPage products={products} initialQuery={query as ShopFilterQuery} />
    </div>
  );
}
