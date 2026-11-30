import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { ShopCatalogPage } from "@/features/catalog/components/shop/shop-catalog-page";
import { getCategoriesWithCounts, getShopProductsByCategory } from "@/features/catalog/queries";

export const revalidate = 60;

export async function generateStaticParams() {
  try {
    const categories = await getCategoriesWithCounts();
    return categories
      .filter((category) => category._count.products > 0)
      .map((category) => ({ category: category.slug }));
  } catch {
    return [];
  }
}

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
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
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
        basePath={`/shop/${category.slug}`}
        title={category.name}
        hiddenGroups={["categories"]}
      />
    </div>
  );
}
