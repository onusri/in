import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { ShopCatalogPage } from "@/features/catalog/components/shop/shop-catalog-page";
import { getAllProducts } from "@/features/catalog/queries";

export const revalidate = 60;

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

export default async function ShopPage() {
  const products = await getAllProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
      <ShopCatalogPage products={products} />
    </div>
  );
}
