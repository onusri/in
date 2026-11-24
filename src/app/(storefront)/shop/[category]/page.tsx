import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { ShopCatalogPage } from "@/features/catalog/components/shop/shop-catalog-page";
import type { ShopFilterQuery } from "@/features/catalog/lib/shop-filter";
import { getShopProductsByCategory } from "@/features/catalog/queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const data = await getShopProductsByCategory(category);
  if (!data || data.category._count.products === 0) notFound();
  const title = data.category.seoTitle || data.category.name;
  const description =
    data.category.seoDescription ||
    data.category.description ||
    `Shop ${data.category.name} at Onusri.`;
  return {
    title,
    description,
    alternates: { canonical: `/shop/${data.category.slug}` },
    openGraph: {
      title,
      description,
      url: `/shop/${data.category.slug}`,
    },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<ShopFilterQuery>;
}) {
  const { category: slug } = await params;
  const query = await searchParams;
  const data = await getShopProductsByCategory(slug);
  if (!data || data.category._count.products === 0) notFound();

  const { category, products } = data;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: category.name },
        ]}
      />
      <ShopCatalogPage
        key={category.slug}
        products={products}
        initialQuery={query}
        basePath={`/shop/${category.slug}`}
        title={category.name}
        label="Shop"
        hiddenGroups={["categories"]}
      />
    </div>
  );
}
