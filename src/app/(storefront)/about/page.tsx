import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ChapterLabel } from "@/components/common/chapter-label";
import { brand } from "@/lib/brand";
import { IMAGE_BLUR_PLACEHOLDER } from "@/lib/image-placeholder";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "ONUSRI Axomiya Gohona designs traditional Assamese jewellery in Duliajan, Assam, with Assamese karigars. Learn about our jewellery, bridal work, and bespoke commissions.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div className="space-y-5">
          <ChapterLabel label="Our story" />
          <h1 className="font-display text-h1 text-ink">Designed in Duliajan. Made to be kept.</h1>
          <p className="text-muted">
            ONUSRI Axomiya Gohona is a house of traditional Assamese jewellery. We design in
            Duliajan and work with Assamese karigars to make each piece.
          </p>
          <p className="text-muted">
            Our work spans everyday jewellery, festive pieces, and the bridal edit. Some are ready
            to ship; some are made to order. Product pages describe the materials and making.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/collections" className={buttonVariants({ variant: "primary" })}>
              Explore the collections
            </Link>
            <Link href="/custom-design" className={buttonVariants({ variant: "secondary" })}>
              Custom design
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
          <Image
            src="/images/lookbook/hero-assamese-bridal.jpg"
            alt="Bride wearing layered Assamese gold jewellery, bangles, and henna"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            loading="lazy"
            placeholder="blur"
            blurDataURL={IMAGE_BLUR_PLACEHOLDER}
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-12">
        <ChapterLabel label="The house" />
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "Jewellery",
              text: "Dhulbiri, Golpota, silver earcuffs, bangles, and rings for the wedding and beyond.",
            },
            {
              title: "Bridal",
              text: "The bridal edit for the wedding day.",
            },
            {
              title: "Bespoke",
              text: "Family pieces reset and new commissions, designed with you.",
            },
          ].map((value) => (
            <div key={value.title} className="space-y-2">
              <p className="font-display text-h3 text-ink">{value.title}</p>
              <p className="text-sm text-muted">{value.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-lg border border-border bg-surface p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <p className="text-xs tracking-widest text-muted uppercase">Visit the house</p>
          <p className="mt-2 text-ink">
            {brand.address} · {brand.hours}
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-3 sm:mt-0">
          <a
            href={brand.mapUrl}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: "secondary", size: "sm" })}
          >
            Find us
          </a>
          <a
            href={brand.whatsapp.href}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: "primary", size: "sm" })}
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
