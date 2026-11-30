import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Layers, MapPin, Sparkles } from "lucide-react";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { ChapterLabel } from "@/components/common/chapter-label";
import { buttonVariants } from "@/components/ui/button";
import { IMAGE_BLUR_PLACEHOLDER } from "@/lib/image-placeholder";

import { LookbookGallery, type LookbookFigure } from "./lookbook-gallery";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Lookbook",
  description:
    "A first look at ONUSRI Axomiya Gohona: Assamese jewellery and the bridal edit - layered gold, henna, Golpota, silver earcuffs, and polki bangles.",
  alternates: { canonical: "/lookbook" },
};

const figures: LookbookFigure[] = [
  {
    src: "/images/products/bridal-red-detail.jpg",
    alt: "Layered bridal necklaces with gold and red detail",
    caption: "Layered gold, shot up close",
    ratio: "wide",
    sizes: "(min-width: 1280px) 1152px, 100vw",
  },
  {
    src: "/images/products/earrings-kundan-jhumka.jpg",
    alt: "Kundan jhumka earrings with pearl drops",
    caption: "Kundan jhumkas with pearl drops",
    ratio: "portrait",
    sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  },
  {
    src: "/images/products/bangles-polki-set.jpg",
    alt: "Stack of polki bangles in a warm gold-tone finish",
    caption: "Polki bangles in a warm gold tone",
    ratio: "portrait",
    sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  },
  {
    src: "/images/products/necklace-kundan-set.jpg",
    alt: "Kundan necklace set",
    caption: "The kundan set, detail by detail",
    ratio: "portrait",
    sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  },
  {
    src: "/images/lookbook/hero-assamese-bridal.jpg",
    alt: "Bride wearing layered Assamese gold jewellery, bangles, and henna",
    caption: "The Onusri bride",
    ratio: "portrait",
    sizes: "(min-width: 1024px) 50vw, 100vw",
  },
  {
    src: "/images/lookbook/earrings-market.jpg",
    alt: "Kundan earrings photographed at the market",
    caption: "Colour study: kundan and pearl",
    ratio: "wide",
    sizes: "(min-width: 1024px) 50vw, 100vw",
  },
  {
    src: "/images/lookbook/bridal-hero.jpg",
    alt: "Red bridal textile with gold and Kundan detail",
    caption: "Red over gold",
    ratio: "portrait",
    sizes: "(min-width: 1024px) 50vw, 100vw",
  },
  {
    src: "/images/products/bangle-gold-single.jpg",
    alt: "Single gold-tone bangle",
    caption: "A single bangle, worn daily",
    ratio: "portrait",
    sizes: "(min-width: 1024px) 50vw, 100vw",
  },
];

const craftNotes = [
  {
    icon: Layers,
    title: "Layered for the festive wardrobe",
    text: "Dhulbiri lengths, Golpota lines, bangles stacked high.",
  },
  {
    icon: Sparkles,
    title: "Bridal to everyday",
    text: "Made for the wedding, kept for everything after it.",
  },
  {
    icon: MapPin,
    title: "Designed in Duliajan, Assam",
    text: "Assamese craft, photographed on the people who wear it.",
  },
];

export default function LookbookPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Lookbook" }]} />

      <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-lg bg-brass-soft/20 sm:aspect-[21/9]">
        <Image
          src="/images/lookbook/hero-assamese-bridal-v2.webp"
          alt="Bride wearing layered Assamese gold jewellery"
          fill
          priority
          sizes="(min-width: 1280px) 1280px, 100vw"
          placeholder="blur"
          blurDataURL={IMAGE_BLUR_PLACEHOLDER}
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-brand/85 via-brand/25 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
          <ChapterLabel label="Lookbook" tone="dark" />
          <h1 className="mt-2 font-display text-h1 text-on-brand">The Onusri lookbook</h1>
        </div>
      </div>

      <p className="mt-6 max-w-2xl text-muted">
        Assamese jewellery and the bridal edit: layered gold, henna, and the quiet weight of
        Assamese craft. More chapters arrive with the client&apos;s photography.
      </p>

      <LookbookGallery figures={figures} />

      <section aria-label="Craft notes" className="mt-12 rounded-lg bg-brand px-5 py-8 text-on-brand sm:px-8">
        <div className="grid gap-6 sm:grid-cols-3 sm:gap-8">
          {craftNotes.map((note) => (
            <div key={note.title} className="flex items-start gap-3">
              <note.icon className="mt-0.5 size-5 shrink-0 text-brass-soft" aria-hidden="true" />
              <div>
                <p className="font-medium">{note.title}</p>
                <p className="mt-1 text-sm text-on-brand/70">{note.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="lookbook-cta" className="mx-auto mt-12 max-w-3xl space-y-4 text-center">
        <p className="text-xs tracking-[0.22em] text-muted uppercase">Shop the edit</p>
        <h2 id="lookbook-cta" className="font-display text-h2 text-ink">
          Take the lookbook with you
        </h2>
        <p className="text-sm text-muted">
          The bridal edit and the full range are ready to browse — or commission a piece made
          for one bride only.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/shop" className={buttonVariants({ variant: "primary", size: "lg" })}>
            Shop all jewellery
          </Link>
          <Link href="/custom-design" className={buttonVariants({ variant: "secondary", size: "lg" })}>
            Start a custom design
          </Link>
        </div>
      </section>

      <p className="mt-8 text-xs text-muted">Screen colours may vary slightly from the actual piece.</p>
    </div>
  );
}
