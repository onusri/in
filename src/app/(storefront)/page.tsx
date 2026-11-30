import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gem, MapPin, RotateCcw, Truck, type LucideIcon } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { ChapterLabel } from "@/components/common/chapter-label";
import { LookbookCarousel, type LookbookImage } from "@/components/common/lookbook-carousel";
import { RotatingPhrase } from "@/components/common/rotating-phrase";
import { TestimonialCarousel, type Testimonial } from "@/components/common/testimonial-carousel";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { getFeaturedProducts, getNewArrivals } from "@/features/catalog/queries";
import { isAnnouncementLive } from "@/lib/announcement";
import { brand, brandSeo } from "@/lib/brand";
import { withDbRead } from "@/lib/db-resilience";
import { formatInr } from "@/lib/money";
import { IMAGE_BLUR_PLACEHOLDER } from "@/lib/image-placeholder";
import { getSetting } from "@/lib/settings";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: brandSeo.title },
  description: brandSeo.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: brandSeo.title,
    description: brandSeo.description,
    url: "/",
    images: ["/images/lookbook/hero-assamese-bridal-v2.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: brandSeo.title,
    description: brandSeo.description,
    images: ["/images/lookbook/hero-assamese-bridal-v2.webp"],
  },
};

const lookbookImages: LookbookImage[] = [
  {
    src: "/images/lookbook/hero-assamese-bridal-v2.webp",
    alt: "Woman in white and gold wearing green and pink Assamese jewellery, lit by candles",
    caption: "The white and gold edit",
  },
  {
    src: "/images/lookbook/hero-assamese-bridal.jpg",
    alt: "Bride wearing layered Assamese gold jewellery, bangles, and henna",
    caption: "The Onusri bride",
  },
  {
    src: "/images/lookbook/bridal-hero.jpg",
    alt: "Red bridal textile with gold and Kundan detail",
    caption: "The bridal edit",
  },
  {
    src: "/images/products/bridal-red-detail.jpg",
    alt: "Layered bridal necklaces with gold and red detail",
    caption: "Layered gold",
  },
  {
    src: "/images/products/earrings-kundan-jhumka.jpg",
    alt: "Kundan jhumka earrings with pearl drops",
    caption: "Jhumkas, up close",
  },
  {
    src: "/images/products/bangles-polki-set.jpg",
    alt: "Stack of polki bangles in a warm gold-tone finish",
    caption: "Polki bangles",
  },
];

/**
 * DEMO TESTIMONIALS — sample quotes, names, and Pexels portrait photos.
 * MUST be replaced with genuine verified customer reviews (with photo consent)
 * before launch; publishing invented reviews as real breaches CCPA fake-review
 * rules and house authenticity (`D-134`, client dependency `C-21`). Photo
 * credits: Ravi Roshan, Thirdman, Sunannya Das via Pexels (Pexels License).
 */
const testimonials: Testimonial[] = [
  {
    src: "/images/testimonials/pexels-14062404.jpg",
    alt: "Customer wearing layered gold bridal jewellery with red roses in her hair",
    quote:
      "My Dhulbiri layered exactly like my mother's did. The wedding photographs glow because of it.",
    name: "Priyanka S.",
    detail: "Bridal edit · Guwahati",
    rating: 5,
  },
  {
    src: "/images/testimonials/pexels-8489647.jpg",
    alt: "Smiling customer wearing jhumkas, bangles, and henna",
    quote:
      "The Golpota set arrived in three days, packed like a gift to myself. Bihu felt complete.",
    name: "Mitali D.",
    detail: "Festive edit · Dibrugarh",
    rating: 5,
  },
  {
    src: "/images/testimonials/pexels-37538354.jpg",
    alt: "Customer wearing a silver statement necklace and headpiece",
    quote: "The silver earcuffs are my everyday now — light, honest metal, endless compliments.",
    name: "Rituparna B.",
    detail: "Silver edit · Jorhat",
    rating: 4,
  },
];

export default async function HomePage() {
  const [newArrivals, featured, announcement, announcementEndsAt, freeShippingPaise] =
    await Promise.all([
      withDbRead("home new arrivals", () => getNewArrivals(4), []),
      withDbRead("home featured", () => getFeaturedProducts(4), []),
      getSetting("system.announcement"),
      getSetting("system.announcementEndsAt"),
      getSetting("commerce.freeShippingThresholdPaise"),
    ]);

  const liveAnnouncement = isAnnouncementLive(announcement, announcementEndsAt) ? announcement : "";

  const highlights: HeroHighlight[] = [
    { icon: Truck, label: `Free shipping above ${formatInr(freeShippingPaise)}` },
    { icon: MapPin, label: "Delivery across India" },
    { icon: RotateCcw, label: "7-day returns on ready-to-ship pieces" },
    { icon: Gem, label: "Designed in Duliajan, Assam" },
  ];

  return (
    <div className="space-y-14 pb-16">
      <section className="relative isolate flex min-h-[68vh] items-end overflow-hidden bg-brand text-on-brand lg:min-h-[calc(100svh-6rem)] lg:items-center">
        <Image
          src="/images/lookbook/hero-assamese-bridal-v2.webp"
          alt="Bride wearing layered Assamese gold jewellery, lit by candles"
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          blurDataURL={IMAGE_BLUR_PLACEHOLDER}
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand/85 via-brand/45 to-brand/10" />
        <div className="relative mx-auto w-full max-w-7xl min-w-0 px-4 pt-24 pb-24 sm:px-6 lg:px-8">
          <div className="w-full max-w-full min-w-0 space-y-5 text-on-brand sm:max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase">Axomiya gohona · Duliajan, Assam</p>
            <h1 className="max-w-full font-display text-display break-words">
              Assamese jewellery, for{" "}
              <span className="sr-only motion-reduce:not-sr-only">
                the festival, the wedding, and the everyday.
              </span>
              <RotatingPhrase
                phrases={["the festival.", "the wedding.", "the everyday."]}
                className="motion-reduce:hidden"
              />
            </h1>
            <p className="max-w-xl text-on-brand/85">
              Dhulbiri and Golpota necklaces, silver earcuffs, bangles, and the bridal edit —
              designed in Duliajan with Assamese karigars.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/collections/festive" className={buttonVariants({ variant: "primary" })}>
                Shop jewellery
              </Link>
              <Link href="/collections/bridal" className={buttonVariants({ variant: "secondary" })}>
                Explore bridal
              </Link>
            </div>
            <p className="text-xs text-on-brand/70">
              Ready to ship and made to order · Delivery across India.
            </p>
          </div>
        </div>
        <HeroRibbon highlights={highlights} />
      </section>

      {liveAnnouncement ? (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 rounded-lg border border-brass-soft bg-brass-soft/20 p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <p className="text-xs tracking-[0.22em] text-muted uppercase">The wedding edit</p>
              <p className="mt-1 font-display text-h3 text-ink">{liveAnnouncement}</p>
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
          index="01"
          eyebrow="Shop the house"
          title="Jewellery and the bridal edit."
          href="/collections"
          linkLabel="View all collections"
        />
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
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
            href="/collections/bridal"
            imageUrl="/images/products/bridal-red-detail.jpg"
            imageAlt="Layered bridal necklaces with gold and red detail"
            eyebrow="Bridal"
            title="The bridal edit"
            body="The bridal edit in warm gold tones for the wedding day."
            cta="Shop bridal"
            imageSizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Just in"
          title="New pieces"
          href="/collections/new-arrivals"
          linkLabel="View new arrivals"
        />
        <div className="mt-6">
          <ProductGrid products={newArrivals} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Most loved"
          title="Pieces to live in"
          href="/collections/festive"
          linkLabel="Shop jewellery"
        />
        <div className="mt-6">
          <ProductGrid products={featured} />
        </div>
      </section>

      <section
        id="story"
        className="relative isolate scroll-mt-28 overflow-hidden border-y border-brass-soft/20 bg-brand text-on-brand"
      >
        <div className="mx-auto grid max-w-7xl items-stretch gap-0 px-4 sm:px-6 lg:grid-cols-[5fr_7fr] lg:px-8">
          <div className="relative aspect-[4/5] overflow-hidden lg:aspect-auto">
            <Image
              src="/images/products/earrings-kundan-jhumka.jpg"
              alt="Kundan jhumka earrings with pearl drops"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              loading="lazy"
              placeholder="blur"
              blurDataURL={IMAGE_BLUR_PLACEHOLDER}
              className="object-cover"
            />
          </div>
          <div className="relative flex flex-col justify-center overflow-hidden px-2 py-14 sm:px-8 lg:px-14 lg:py-16">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 right-2 font-display text-[7rem] leading-none text-brass-soft/15 select-none lg:text-[11rem]"
            >
              04
            </span>
            <Image
              src="/brand/onusri-monogram.png"
              alt=""
              aria-hidden="true"
              width={238}
              height={200}
              className="pointer-events-none absolute top-1/2 right-0 w-64 -translate-y-1/2 opacity-[0.04] select-none lg:w-80"
            />
            <div className="relative z-10 max-w-xl space-y-5">
              <ChapterLabel index="04" label="The house" tone="dark" />
              <h2 className="font-display text-h2">Designed in Duliajan. Made to be kept.</h2>
              <p className="max-w-lg text-on-brand/80">
                Onusri designs in Duliajan and works with Assamese karigars on Axomiya gohona.
                Dhulbiri, Golpota, and silver earcuffs sit alongside the bridal edit.
              </p>
              <Link href="/about" className={buttonVariants({ variant: "secondary" })}>
                Our story
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Happy customers"
          title="What customers say"
        />
        <div className="mt-6">
          <TestimonialCarousel items={testimonials} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ChapterLabel index="06" label="Bespoke" />
        <div className="mt-4 grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div className="space-y-3">
            <h2 className="font-display text-h2 text-ink">A piece of your own.</h2>
            <p className="max-w-2xl text-muted">
              Have a family piece or a reference in mind? Share it with us. We will guide the
              design, materials, and timeline with you.
            </p>
          </div>
          <Link href="/custom-design" className={buttonVariants({ variant: "primary" })}>
            Start a bespoke conversation
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Lookbook"
          title="The Onusri lookbook"
          href="/lookbook"
          linkLabel="View the lookbook"
        />
        <div className="mt-6">
          <LookbookCarousel images={lookbookImages} />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <div>
          <p className="text-xs tracking-[0.22em] text-muted uppercase">Stay close</p>
          <h2 className="mt-3 font-display text-h2 text-ink">New pieces, quietly shared.</h2>
          <p className="mt-3 text-muted">
            Join our WhatsApp list for new arrivals, jewellery previews, and bespoke updates. No
            noise.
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
        <div className="flex w-max animate-marquee group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {copies.map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy > 0 ? true : undefined}
              className={`flex shrink-0 items-center gap-5 py-3 pr-5 text-xs font-medium tracking-[0.18em] uppercase${copy > 0 ? "motion-reduce:hidden" : ""}`}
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
      className="group relative flex h-full min-h-80 overflow-hidden rounded-lg bg-brand text-on-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:min-h-96 lg:min-h-110"
    >
      <Image
        src={imageUrl}
        alt={imageAlt}
        fill
        sizes={imageSizes}
        loading="lazy"
        placeholder="blur"
        blurDataURL={IMAGE_BLUR_PLACEHOLDER}
        className="object-cover object-center motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand/85 via-brand/30 to-transparent" />
      <div className="relative mt-auto w-full p-5 sm:p-6">
        <p className="text-[10px] tracking-[0.2em] text-on-brand/70 uppercase">{eyebrow}</p>
        <h3 className="mt-2 font-display text-h3 text-on-brand">{title}</h3>
        <p className="mt-2 max-w-sm text-sm text-on-brand/85 sm:min-h-11">{body}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-on-brand">
          {cta}
          <ArrowRight
            className="size-4 group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-safe:transition-transform motion-safe:duration-200"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

function SectionHeading({
  index,
  eyebrow,
  title,
  href,
  linkLabel = "View all",
}: {
  index: string;
  eyebrow: string;
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <div className="min-w-0 flex-1">
          <ChapterLabel index={index} label={eyebrow} />
        </div>
        {href ? (
          <Link href={href} className={buttonVariants({ variant: "ghost", size: "sm" })}>
            {linkLabel}
          </Link>
        ) : null}
      </div>
      <h2 className="mt-3 font-display text-h2 text-ink">{title}</h2>
    </div>
  );
}
