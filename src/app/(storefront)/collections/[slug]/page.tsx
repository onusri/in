import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductGrid } from "@/features/catalog/components/product-grid";
import { getCollectionBySlug } from "@/features/catalog/queries";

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
      <nav className="text-xs text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-accent">
          Home
        </Link>
        <span className="px-2">/</span>
        <Link href="/collections" className="hover:text-accent">
          Collections
        </Link>
        <span className="px-2">/</span>
        <span className="text-ink">{collection.name}</span>
      </nav>

      <div className="mt-5 max-w-2xl space-y-2">
        <p className="text-xs tracking-[0.22em] text-muted uppercase">Collection</p>
        <h1 className="font-display text-3xl text-ink sm:text-4xl">{collection.name}</h1>
        {collection.description ? <p className="text-muted">{collection.description}</p> : null}
        <p className="text-xs tracking-wide text-muted uppercase">{products.length} pieces</p>
      </div>

      <div className="mt-8">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
