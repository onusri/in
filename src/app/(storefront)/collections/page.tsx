import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { getCollections } from "@/features/catalog/queries";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { CatalogTitleBar } from "@/features/catalog/components/shop/catalog-title-bar";
import { IMAGE_BLUR_PLACEHOLDER } from "@/lib/image-placeholder";

const collectionImages: Record<string, string> = {
  bridal: "/images/lookbook/hero-assamese-bridal.jpg",
  festive: "/images/products/bangles-polki-set.jpg",
  "new-arrivals": "/images/products/earrings-kundan-jhumka.jpg",
  dhulbiri: "/images/lookbook/hero-assamese-bridal.jpg",
  golpota: "/images/products/bridal-red-detail.jpg",
  "silver-earcuffs": "/images/products/earrings-kundan-jhumka.jpg",
};

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore ONUSRI Axomiya Gohona: Assamese jewellery and bridal pieces, including Dhulbiri, Golpota, silver earcuffs, and the bridal edit.",
  alternates: { canonical: "/collections" },
};

export const revalidate = 60;

export default async function CollectionsPage() {
  const collections = await getCollections();
  const order = ["festive", "dhulbiri", "golpota", "silver-earcuffs", "new-arrivals", "bridal"];
  const rank = (slug: string) => {
    const index = order.indexOf(slug);
    return index === -1 ? order.length : index;
  };
  const sorted = [...collections].sort(
    (a, b) => rank(a.slug) - rank(b.slug) || a.name.localeCompare(b.name),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Collections" }]} />
      <CatalogTitleBar
        title="The Onusri edit"
        count={`${sorted.length} ${sorted.length === 1 ? "collection" : "collections"}`}
      />
      <p className="mt-4 max-w-2xl text-muted">
        Assamese jewellery and the bridal edit — the house, arranged.
      </p>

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
              loading="lazy"
              placeholder="blur"
              blurDataURL={IMAGE_BLUR_PLACEHOLDER}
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
