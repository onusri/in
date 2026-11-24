import type { Metadata } from "next";
import Image from "next/image";

import { ChapterLabel } from "@/components/common/chapter-label";

export const metadata: Metadata = {
  title: "The Wedding Lookbook",
  description:
    "A first look at ONUSRI Axomiya Gohona: Assamese jewellery and the bridal edit - layered gold, henna, Golpota, silver earcuffs, and polki bangles.",
  alternates: { canonical: "/lookbook" },
};

const images = [
  {
    src: "/images/lookbook/bridal-hero.jpg",
    alt: "Red bridal textile with gold and Kundan detail",
    caption: "The Kesaxun bride",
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

export default function LookbookPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-3">
        <ChapterLabel label="Lookbook" />
        <h1 className="font-display text-h1 text-ink">The Onusri lookbook</h1>
        <p className="text-muted">
          Assamese jewellery and the bridal edit: layered gold, henna, and the quiet weight of
          Assamese craft. Full editorial follows with the client&apos;s photography.
        </p>
      </div>

      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-lg bg-brass-soft/20">
        <Image
          src="/images/lookbook/hero-assamese-bridal.jpg"
          alt="Bride wearing layered Assamese gold jewellery, bangles, and henna"
          fill
          priority
          sizes="(min-width: 1280px) 1152px, 100vw"
          className="object-cover"
        />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {images.map((image) => (
          <figure key={image.src} className="space-y-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-brass-soft/20">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="text-sm text-muted">{image.caption}</figcaption>
          </figure>
        ))}
      </div>

      <p className="mt-6 text-xs text-muted">
        Screen colours may vary slightly from the actual product.
      </p>
    </div>
  );
}
