import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { getCollections } from "@/features/catalog/queries";

const collectionImages: Record<string, string> = {
  bridal: "/images/lookbook/bridal-hero.jpg",
  festive: "/images/lookbook/lehenga-blue.jpg",
  "new-arrivals": "/images/lookbook/earrings-market.jpg",
};

export const metadata: Metadata = {
  title: "Collections",
  description: "Shop Onusri collections - bridal, festive, and new arrivals.",
  alternates: { canonical: "/collections" },
};

export default async function CollectionsPage() {
  const collections = await getCollections();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-2">
        <p className="text-xs tracking-[0.22em] text-muted uppercase">Curated</p>
        <h1 className="font-display text-3xl text-ink sm:text-4xl">Collections</h1>
        <p className="text-muted">Edits for the wedding season, the festive calendar, and the new.</p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {collections.map((collection) => (
          <Link
            key={collection.id}
            href={`/collections/${collection.slug}`}
            className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-brass-soft/20"
          >
            <Image
              src={collectionImages[collection.slug] ?? "/images/lookbook/bridal-hero.jpg"}
              alt={collection.name}
              fill
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand/80 via-brand/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-bg">
              <h2 className="font-display text-2xl">{collection.name}</h2>
              <p className="mt-1 text-sm text-bg/80">{collection.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
