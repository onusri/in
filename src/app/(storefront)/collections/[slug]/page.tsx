import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { ChapterLabel } from "@/components/common/chapter-label";
import { ProductGrid } from "@/features/catalog/components/product-grid";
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

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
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

      <div className="mt-5 max-w-2xl space-y-3">
        <ChapterLabel label="Collection" />
        <h1 className="font-display text-h1 text-ink">{collection.name}</h1>
        {collection.description ? <p className="text-muted">{collection.description}</p> : null}
        <p className="text-xs tracking-wide text-muted uppercase">{products.length} pieces</p>
      </div>

      <div className="mt-6">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
