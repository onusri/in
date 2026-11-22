import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Onusri makes traditional Assamese jewellery and Mekhela Sador in Duliajan, Assam. Learn about our craft, Kesaxun-led bridal work, and bespoke commissions.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="space-y-5">
          <p className="text-xs tracking-[0.22em] text-muted uppercase">Our story</p>
          <h1 className="font-display text-h1 text-ink">Made in Duliajan. Made to be kept.</h1>
          <p className="text-muted">
            Onusri is a house of Axomiya gohona — traditional Assamese jewellery — and Mekhela
            Sador, made with karigars in Duliajan, Assam. Our work is led by Kesaxun bridal sets,
            with Dhulbiri, Golpota, silver earcuffs, and copper bridal pieces alongside.
          </p>
          <p className="text-muted">
            We make for the wedding day and the years after: pieces that hold their shape, sit
            well, and can be passed on. Some are ready to ship. Some are made to order. All are
            finished by hand in Duliajan.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/collections/bridal" className={buttonVariants({ variant: "primary" })}>
              Explore the bridal edit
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
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-16 grid gap-6 border-t border-border pt-10 sm:grid-cols-3">
        {[
          {
            title: "Craft",
            text: "Hand-set stones, woven textiles, and finishes chosen to last.",
          },
          {
            title: "Bridal",
            text: "Kesaxun-led sets for the wedding, with Mekhela Sador to complete the look.",
          },
          {
            title: "Personal",
            text: "Ready-to-ship pieces and bespoke commissions, made around you.",
          },
        ].map((value) => (
          <div key={value.title} className="space-y-2">
            <p className="font-display text-h3 text-ink">{value.title}</p>
            <p className="text-sm text-muted">{value.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-lg border border-border bg-surface p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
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
