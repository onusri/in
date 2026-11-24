import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { ShopCatalogPage } from "@/features/catalog/components/shop/shop-catalog-page";
import type { ShopFilterQuery } from "@/features/catalog/lib/shop-filter";
import { getCollectionBySlug } from "@/features/catalog/queries";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getCollectionBySlug(slug);
  if (!data) return { title: "Collection" };
  return {
    title: data.collection.name,
    description: data.collection.description ?? `Shop the ${data.collection.name} collection.`,
    alternates: { canonical: `/collections/${data.collection.slug}` },
    openGraph: {
      title: data.collection.name,
      description: data.collection.description ?? undefined,
      url: `/collections/${data.collection.slug}`,
    },
  };
}

export default async function CollectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<ShopFilterQuery>;
}) {
  const { slug } = await params;
  const query = await searchParams;
  const data = await getCollectionBySlug(slug);
  if (!data) notFound();

  const { collection, products } = data;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Collections", href: "/collections" },
          { label: collection.name },
        ]}
      />
      <ShopCatalogPage
        key={collection.slug}
        products={products}
        initialQuery={query}
        basePath={`/collections/${collection.slug}`}
        title={collection.name}
        label="Collection"
        hiddenGroups={["collections"]}
      />
    </div>
  );
}
