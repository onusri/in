import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Banknote, MapPin, RotateCcw, Truck, type LucideIcon } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { RotatingPhrase } from "@/components/common/rotating-phrase";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { getFeaturedProducts, getNewArrivals } from "@/features/catalog/queries";
import { brand, brandSeo } from "@/lib/brand";
import { formatInr } from "@/lib/money";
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

export default async function HomePage() {
  const [newArrivals, featured, announcement, freeShippingPaise, codEnabled] = await Promise.all([
    getNewArrivals(4),
    getFeaturedProducts(4),
    getSetting("system.announcement"),
    getSetting("commerce.freeShippingThresholdPaise"),
    getSetting("cod.enabled"),
  ]);

  const highlights: HeroHighlight[] = [
    { icon: Truck, label: `Free shipping above ${formatInr(freeShippingPaise)}` },
    ...(codEnabled
      ? [{ icon: Banknote, label: "COD available across Assam & the Northeast" }]
      : []),
    { icon: RotateCcw, label: "7-day returns on ready-to-ship pieces" },
    { icon: MapPin, label: "Designed in Duliajan, Assam" },
  ];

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
        <div className="relative mx-auto w-full max-w-7xl min-w-0 px-4 pt-24 pb-24 sm:px-6 lg:px-8">
          <div className="w-full max-w-full min-w-0 space-y-5 text-on-brand sm:max-w-2xl lg:max-w-4xl">
            <p className="text-xs tracking-[0.22em] uppercase">Axomiya gohona · Duliajan, Assam</p>
            <h1 className="max-w-full font-display text-display break-words">
              Assamese jewellery and Mekhela Sador, for{" "}
              <span className="sr-only motion-reduce:not-sr-only">
                the festival, the wedding, and the everyday.
              </span>
              <RotatingPhrase
                phrases={["the festival.", "the wedding.", "the everyday."]}
                className="motion-reduce:hidden"
              />
            </h1>
            <p className="max-w-xl text-on-brand/85 lg:max-w-2xl">
              Dhulbiri and Golpota necklaces, silver earcuffs, bangles, woven Mekhela Sador, and
              Kesaxun bridal sets — designed in Duliajan with Assamese karigars and textile
              partners.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/collections/festive" className={buttonVariants({ variant: "primary" })}>
                Shop jewellery
              </Link>
              <Link href="/shop/mekhela-sador" className={buttonVariants({ variant: "secondary" })}>
                Shop Mekhela Sador
              </Link>
            </div>
            <p className="text-xs text-on-brand/70">
              Ready to ship and made to order · Delivery across Assam and the Northeast.
            </p>
          </div>
        </div>
        <HeroRibbon highlights={highlights} />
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
          eyebrow="Shop the house"
          title="Jewellery first, then the outfit."
          href="/collections"
          linkLabel="View all collections"
        />
        <div className="mt-8 grid gap-4 lg:grid-cols-[5fr_2fr_3fr]">
          <CategoryCard
            href="/collections/festive"
            imageUrl="/images/products/bangles-polki-set.jpg"
            imageAlt="Stack of polki bangles in a warm gold-tone finish"
            eyebrow="Jewellery"
            title="Assamese jewellery"
            body="Dhulbiri, Golpota, silver earcuffs, bangles, and rings for the wedding and beyond."
            cta="Shop jewellery"
            imageSizes="(min-width: 1024px) 50vw, 100vw"
          />
          <CategoryCard
            href="/shop/mekhela-sador"
            imageUrl="/images/lookbook/hero-assamese-bridal.jpg"
            imageAlt="Ivory and gold Mekhela Sador with Assamese bridal jewellery"
            eyebrow="Outfits"
            title="Mekhela Sador"
            body="Woven and bridal Mekhela Sador, made to order with our textile partners."
            cta="Shop Mekhela Sador"
            imageSizes="(min-width: 1024px) 20vw, 100vw"
          />
          <CategoryCard
            href="/collections/bridal"
            imageUrl="/images/products/bridal-red-detail.jpg"
            imageAlt="Layered bridal necklaces with gold and red detail"
            eyebrow="Bridal"
            title="The bridal edit"
            body="Kesaxun and copper bridal sets for the wedding day."
            cta="Shop bridal"
            imageSizes="(min-width: 1024px) 30vw, 100vw"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Just in"
          title="New pieces"
          href="/collections/new-arrivals"
          linkLabel="View new arrivals"
        />
        <div className="mt-8">
          <ProductGrid products={newArrivals} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Most loved"
          title="Pieces to live in"
          href="/collections/festive"
          linkLabel="Shop jewellery"
        />
        <div className="mt-8">
          <ProductGrid products={featured} />
        </div>
      </section>

      <section className="bg-brand py-16 text-on-brand">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src="/images/products/earrings-kundan-jhumka.jpg"
              alt="Kundan jhumka earrings with pearl drops"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-5">
            <p className="text-xs tracking-[0.22em] text-brass-soft uppercase">The house</p>
            <h2 className="font-display text-h2">Designed in Duliajan. Made to be kept.</h2>
            <p className="max-w-lg text-on-brand/80">
              Onusri designs in Duliajan and works with Assamese karigars and textile partners on
              Axomiya gohona and Mekhela Sador. Kesaxun bridal sets sit alongside Dhulbiri, Golpota,
              silver earcuffs, copper pieces, and woven outfits.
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
              Have a family piece, a reference, or a Mekhela Sador in mind? Share it with us. We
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
          title="The Onusri lookbook"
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
        <h2 className="mt-3 font-display text-h2 text-ink">New pieces, quietly shared.</h2>
        <p className="mt-3 text-muted">
          Join our WhatsApp list for new arrivals, jewellery and Mekhela Sador previews, and bespoke
          updates. No noise.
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

type HeroHighlight = {
  icon: LucideIcon;
  label: string;
};

function HeroRibbon({ highlights }: { highlights: HeroHighlight[] }) {
  const copies = [0, 1, 2, 3];

  return (
    <div className="absolute inset-x-0 bottom-0 z-10 border-y border-brass-soft/40 bg-brand text-on-brand shadow-sm">
      <div
        role="group"
        aria-label="Store highlights"
        tabIndex={0}
        className="group relative overflow-hidden motion-reduce:overflow-x-auto"
      >
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none">
          {copies.map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy > 0 ? true : undefined}
              className={`flex shrink-0 items-center gap-5 py-3 pr-5 text-xs font-medium tracking-[0.18em] uppercase${copy > 0 ? " motion-reduce:hidden" : ""}`}
            >
              {highlights.map(({ icon: Icon, label }) => (
                <li key={label} className="flex shrink-0 items-center gap-3 whitespace-nowrap">
                  <Icon aria-hidden="true" className="size-4 shrink-0 text-brass-soft" />
                  <span>{label}</span>
                  <span aria-hidden="true" className="size-1 rounded-full bg-brass-soft/70" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

function CategoryCard({
  href,
  imageUrl,
  imageAlt,
  eyebrow,
  title,
  body,
  cta,
  imageSizes,
}: {
  href: string;
  imageUrl: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  imageSizes: string;
}) {
  return (
    <Link
      href={href}
      className="group relative flex min-h-[320px] overflow-hidden rounded-lg bg-brand text-on-brand lg:min-h-[440px]"
    >
      <Image
        src={imageUrl}
        alt={imageAlt}
        fill
        sizes={imageSizes}
        className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand/90 via-brand/35 to-brand/5" />
      <div className="relative mt-auto w-full p-5">
        <p className="text-xs tracking-[0.22em] text-on-brand/70 uppercase">{eyebrow}</p>
        <h3 className="mt-2 font-display text-h3">{title}</h3>
        <p className="mt-2 max-w-sm text-sm text-on-brand/80">{body}</p>
        <p className="mt-4 text-sm font-medium underline">{cta}</p>
      </div>
    </Link>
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
