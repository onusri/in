import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { getCollections, getFeaturedProducts, getNewArrivals } from "@/features/catalog/queries";
import { brand, brandSeo } from "@/lib/brand";
import { getSetting } from "@/lib/settings";

export const metadata: Metadata = {
  title: { absolute: brandSeo.title },
  description: brandSeo.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: brandSeo.title,
    description: brandSeo.description,
    url: "/",
    images: ["/images/lookbook/hero-assamese-bridal.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: brandSeo.title,
    description: brandSeo.description,
    images: ["/images/lookbook/hero-assamese-bridal.jpg"],
  },
};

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

export default async function HomePage() {
  const [newArrivals, featured, collections, announcement] = await Promise.all([
    getNewArrivals(4),
    getFeaturedProducts(4),
    getCollections(),
    getSetting("system.announcement"),
  ]);

  const featuredCollections = collections.filter((collection) => collection.isFeatured).slice(0, 3);

  return (
    <div className="space-y-20 pb-20">
      <section className="relative isolate flex min-h-[68vh] items-end overflow-hidden">
        <Image
          src="/images/lookbook/hero-assamese-bridal.jpg"
          alt="Bride wearing layered Assamese gold jewellery, bangles, and henna"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand/90 via-brand/50 to-brand/10" />
        <div className="relative mx-auto w-full min-w-0 max-w-7xl px-4 pt-24 pb-16 sm:px-6 lg:px-8">
          <div className="w-full min-w-0 max-w-full space-y-5 text-on-brand sm:max-w-xl">
            <p className="text-xs tracking-[0.22em] uppercase">Axomiya gohona · Duliajan, Assam</p>
            <h1 className="max-w-full break-words font-display text-display">
              Heirloom Assamese jewellery, made for your wedding.
            </h1>
            <p className="max-w-md text-on-brand/85">
              Kesaxun bridal sets, Dhulbiri necklaces, Golpota, silver earcuffs, and Mekhela Sador
              — handcrafted in Duliajan and made personal for you.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/collections/bridal" className={buttonVariants({ variant: "primary" })}>
                Shop the bridal edit
              </Link>
              <Link href="/custom-design" className={buttonVariants({ variant: "secondary" })}>
                Plan a bespoke piece
              </Link>
            </div>
            <p className="text-xs text-on-brand/70">
              Ready to ship and made to order · Delivery across Assam and the Northeast.
            </p>
          </div>
        </div>
      </section>

      {announcement ? (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 rounded-lg border border-brass-soft bg-brass-soft/20 p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <p className="text-xs tracking-[0.22em] text-muted uppercase">The wedding edit</p>
              <p className="mt-1 font-display text-h3 text-ink">{announcement}</p>
            </div>
            <Link
              href="/collections/bridal"
              className={buttonVariants({ variant: "primary", size: "sm" })}
            >
              Explore bridal
            </Link>
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Collections"
          title="The bridal wardrobe"
          href="/collections"
          linkLabel="View all collections"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {featuredCollections.map((collection) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.slug}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-brass-soft/20"
            >
              <Image
                src={collectionImages[collection.slug] ?? "/images/lookbook/hero-assamese-bridal.jpg"}
                alt={collection.name}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand/85 via-brand/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-on-brand">
                <h3 className="font-display text-h3">{collection.name}</h3>
                <p className="mt-1 text-sm text-on-brand/80">{collection.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Just in"
          title="New heirlooms"
          href="/collections/new-arrivals"
          linkLabel="View new arrivals"
        />
        <div className="mt-8">
          <ProductGrid products={newArrivals} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Bridal favourites"
          title="Most loved"
          href="/collections/bridal"
          linkLabel="Shop bridal"
        />
        <div className="mt-8">
          <ProductGrid products={featured} />
        </div>
      </section>

      <section className="bg-brand py-16 text-on-brand">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src="/images/products/bridal-red-detail.jpg"
              alt="Close-up of red bridal fabric, gold jewellery, and henna"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-5">
            <p className="text-xs tracking-[0.22em] text-brass-soft uppercase">The house</p>
            <h2 className="font-display text-h2">Made in Duliajan. Kept for generations.</h2>
            <p className="max-w-lg text-on-brand/80">
              Onusri works with Assamese karigars on Axomiya gohona for the wedding day and the
              years after. Kesaxun, Dhulbiri, Golpota, silver earcuffs, copper bridal sets — each
              piece is finished by hand in Duliajan, Assam.
            </p>
            <Link href="/about" className={buttonVariants({ variant: "secondary" })}>
              Our story
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-lg border border-border bg-surface p-8 lg:grid-cols-[1fr_auto]">
          <div className="space-y-3">
            <p className="text-xs tracking-[0.22em] text-muted uppercase">Bespoke</p>
            <h2 className="font-display text-h2 text-ink">A piece of your own.</h2>
            <p className="max-w-2xl text-muted">
              Have a family piece, a reference, or an idea for your wedding? Share it with us. We
              will guide the design, materials, and timeline with you.
            </p>
          </div>
          <Link href="/custom-design" className={buttonVariants({ variant: "primary" })}>
            Start a bespoke conversation
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Lookbook"
          title="The wedding lookbook"
          href="/lookbook"
          linkLabel="View the lookbook"
        />
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            {
              src: "/images/lookbook/hero-assamese-bridal.jpg",
              alt: "Bride wearing layered Assamese gold jewellery and henna",
            },
            {
              src: "/images/products/earrings-kundan-jhumka.jpg",
              alt: "Kundan jhumka earrings with pearl drops",
            },
            {
              src: "/images/products/bangles-polki-set.jpg",
              alt: "Stack of polki bangles in a warm gold-tone finish",
            },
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
        <h2 className="mt-3 font-display text-h2 text-ink">Bridal previews, quietly shared.</h2>
        <p className="mt-3 text-muted">
          Join our WhatsApp list for new arrivals, bridal previews, and bespoke updates. No noise.
        </p>
        <div className="mt-6 flex justify-center">
          <a
            href={brand.whatsapp.href}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: "primary" })}
          >
            Message us on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  href,
  linkLabel = "View all",
}: {
  eyebrow: string;
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <p className="text-xs tracking-[0.22em] text-muted uppercase">{eyebrow}</p>
        <h2 className="mt-2 font-display text-h2 text-ink">{title}</h2>
      </div>
      {href ? (
        <Link href={href} className={buttonVariants({ variant: "ghost", size: "sm" })}>
          {linkLabel}
        </Link>
      ) : null}
    </div>
  );
}
