import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { getCollections } from "@/features/catalog/queries";
import { ChapterLabel } from "@/components/common/chapter-label";

const collectionImages: Record<string, string> = {
  bridal: "/images/lookbook/hero-assamese-bridal.jpg",
  kesaxun: "/images/lookbook/hero-assamese-bridal.jpg",
  festive: "/images/products/bangles-polki-set.jpg",
  "new-arrivals": "/images/products/earrings-kundan-jhumka.jpg",
  dhulbiri: "/images/lookbook/hero-assamese-bridal.jpg",
  golpota: "/images/products/bridal-red-detail.jpg",
  "silver-earcuffs": "/images/products/earrings-kundan-jhumka.jpg",
  "copper-bridal-sets": "/images/products/bridal-red-detail.jpg",
};

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore ONUSRI Axomiya Gohona: Assamese jewellery and bridal pieces, including Kesaxun, Dhulbiri, Golpota, silver earcuffs, and copper bridal sets.",
  alternates: { canonical: "/collections" },
};

export const revalidate = 60;

export default async function CollectionsPage() {
  const collections = await getCollections();
  const order = [
    "festive",
    "dhulbiri",
    "golpota",
    "silver-earcuffs",
    "new-arrivals",
    "bridal",
    "kesaxun",
    "copper-bridal-sets",
  ];
  const rank = (slug: string) => {
    const index = order.indexOf(slug);
    return index === -1 ? order.length : index;
  };
  const sorted = [...collections].sort(
    (a, b) => rank(a.slug) - rank(b.slug) || a.name.localeCompare(b.name),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-3">
        <ChapterLabel label="Collections" />
        <h1 className="font-display text-h1 text-ink">The Onusri edit</h1>
        <p className="text-muted">Assamese jewellery and the bridal edit — the house, arranged.</p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {sorted.map((collection) => (
          <Link
            key={collection.id}
            href={`/collections/${collection.slug}`}
            className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-brass-soft/20"
          >
            <Image
              src={
                collection.heroImage ||
                collectionImages[collection.slug] ||
                "/images/lookbook/hero-assamese-bridal.jpg"
              }
              alt={collection.name}
              fill
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand/80 via-brand/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-on-brand">
              <h2 className="font-display text-h3">{collection.name}</h2>
              {collection.description ? (
                <p className="mt-1 line-clamp-2 text-sm text-on-brand/80">
                  {collection.description}
                </p>
              ) : null}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
