import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { getCollections, getFeaturedProducts, getNewArrivals } from "@/features/catalog/queries";

export const metadata: Metadata = {
  title: "Jewellery & Traditional Outfits",
  description:
    "Onusri designs jewellery and traditional outfits for weddings, festivals, and everyday. Ready to ship and made to order in India.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Onusri - Jewellery & Traditional Outfits",
    description:
      "Jewellery and traditional outfits, crafted in India. Ready to ship and made to order.",
    url: "/",
  },
};

const collectionImages: Record<string, string> = {
  bridal: "/images/lookbook/bridal-hero.jpg",
  festive: "/images/lookbook/lehenga-blue.jpg",
  "new-arrivals": "/images/lookbook/earrings-market.jpg",
};

export default async function HomePage() {
  const [newArrivals, featured, collections] = await Promise.all([
    getNewArrivals(4),
    getFeaturedProducts(4),
    getCollections(),
  ]);

  return (
    <div className="space-y-20 pb-20">
      <section className="relative isolate flex min-h-[68vh] items-end overflow-hidden">
        <Image
          src="/images/lookbook/bridal-hero.jpg"
          alt="Red bridal embroidery and Kundan jewellery"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand/85 via-brand/45 to-brand/10" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pt-24 pb-16 sm:px-6 lg:px-8">
          <div className="max-w-xl space-y-5 text-bg">
            <p className="text-xs tracking-[0.22em] uppercase">The bridal edit</p>
            <h1 className="font-display text-4xl leading-tight sm:text-6xl">
              Heirloom designs for the moments that matter.
            </h1>
            <p className="max-w-md text-bg/85">
              Jewellery and traditional outfits, made personal. Ready to ship and made to order.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/collections/bridal" className={buttonVariants({ variant: "primary" })}>
                Shop bridal
              </Link>
              <Link
                href="/custom-design"
                className={buttonVariants({ variant: "secondary" })}
              >
                Custom design
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Collections" title="Shop by mood" href="/collections" />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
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
                <h3 className="font-display text-2xl">{collection.name}</h3>
                <p className="mt-1 text-sm text-bg/80">{collection.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Just in" title="New arrivals" href="/shop/lehengas" />
        <div className="mt-8">
          <ProductGrid products={newArrivals} />
        </div>
      </section>

      <section className="bg-brand py-16 text-bg">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src="/images/lookbook/lehenga-blue.jpg"
              alt="Blue embroidered lehenga detail"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-5">
            <p className="text-xs tracking-[0.22em] text-brass-soft uppercase">Our story</p>
            <h2 className="font-display text-3xl sm:text-4xl">Designed to be kept.</h2>
            <p className="max-w-lg text-bg/80">
              Onusri brings together hand-set Kundan, heirloom weaves, and a modern eye — pieces
              made to be worn now and passed on later.
            </p>
            <Link href="/about" className={buttonVariants({ variant: "secondary" })}>
              Our story
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Most loved" title="Best sellers" href="/collections/festive" />
        <div className="mt-8">
          <ProductGrid products={featured} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-lg border border-border bg-surface p-8 lg:grid-cols-[1fr_auto]">
          <div className="space-y-3">
            <p className="text-xs tracking-[0.22em] text-muted uppercase">Bespoke</p>
            <h2 className="font-display text-3xl text-ink">Have something in mind?</h2>
            <p className="max-w-2xl text-muted">
              Share a reference, an occasion, and a budget. We&apos;ll help you create a piece that
              is entirely yours.
            </p>
          </div>
          <Link href="/custom-design" className={buttonVariants({ variant: "primary" })}>
            Start a request
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Lookbook" title="The Onusri edit" href="/lookbook" />
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            { src: "/images/lookbook/bridal-hero.jpg", alt: "Bridal red embroidery" },
            { src: "/images/lookbook/lehenga-blue.jpg", alt: "Blue lehenga" },
            { src: "/images/lookbook/earrings-market.jpg", alt: "Jhumka earrings display" },
          ].map((image) => (
            <div key={image.src} className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="text-xs tracking-[0.22em] text-muted uppercase">Stay close</p>
        <h2 className="mt-3 font-display text-3xl text-ink">New pieces, quietly announced.</h2>
        <p className="mt-3 text-muted">
          Join our WhatsApp list for new arrivals, private previews, and bespoke updates.
        </p>
        <div className="mt-6 flex justify-center">
          <Link href="/contact" className={buttonVariants({ variant: "primary" })}>
            Join the list
          </Link>
        </div>
      </section>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  href,
}: {
  eyebrow: string;
  title: string;
  href?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <p className="text-xs tracking-[0.22em] text-muted uppercase">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">{title}</h2>
      </div>
      {href ? (
        <Link href={href} className={buttonVariants({ variant: "ghost", size: "sm" })}>
          View all
        </Link>
      ) : null}
    </div>
  );
}
