import type { Metadata } from "next";
import Image from "next/image";
import { Gem, Hammer, MessageCircle } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { ChapterLabel } from "@/components/common/chapter-label";
import { brand } from "@/lib/brand";
import { IMAGE_BLUR_PLACEHOLDER } from "@/lib/image-placeholder";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Bespoke Assamese Jewellery",
  description:
    "Commission custom Assamese jewellery with ONUSRI Axomiya Gohona in Duliajan. Share your idea, occasion, and budget; we confirm design and timeline in writing.",
  alternates: { canonical: "/custom-design" },
};

const steps = [
  {
    icon: <MessageCircle className="size-5" aria-hidden="true" />,
    title: "Share the idea",
    body: "Send a reference, the occasion and date, your budget range, and any family pieces.",
  },
  {
    icon: <Gem className="size-5" aria-hidden="true" />,
    title: "We design together",
    body: "We confirm materials, proportions, and a written timeline before work begins.",
  },
  {
    icon: <Hammer className="size-5" aria-hidden="true" />,
    title: "Made with our karigars",
    body: "Your piece is made with our Assamese karigars, then packed for delivery across India.",
  },
];

export default function CustomDesignPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div className="space-y-5">
          <ChapterLabel label="Bespoke" />
          <h1 className="font-display text-h1 text-ink">A piece of your own.</h1>
          <p className="text-muted">
            For a wedding, a festival, or a piece you have in mind: a bridal piece reimagined or a
            family piece reset. We design with you, then work with our Assamese karigars.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={brand.whatsapp.href}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: "primary" })}
            >
              Start on WhatsApp
            </a>
            <a href={brand.phones[0].href} className={buttonVariants({ variant: "secondary" })}>
              Call {brand.phones[0].label}
            </a>
          </div>
          <p className="text-xs text-muted">
            Custom pieces are non-returnable. Timeline and price are confirmed in writing.
          </p>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
          <Image
            src="/images/lookbook/hero-assamese-bridal.jpg"
            alt="Bride wearing layered Assamese bridal jewellery and henna"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            loading="lazy"
            placeholder="blur"
            blurDataURL={IMAGE_BLUR_PLACEHOLDER}
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-10">
        <ChapterLabel label="The process" />
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="space-y-3">
              <p className="flex items-center gap-2 text-xs tracking-widest text-muted uppercase">
                <span className="text-accent">{step.icon}</span>
                Step {index + 1}
              </p>
              <p className="font-display text-h3 text-ink">{step.title}</p>
              <p className="text-sm text-muted">{step.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-lg border border-border bg-surface p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <p className="text-xs tracking-widest text-muted uppercase">What to send</p>
          <p className="mt-2 text-ink">
            Occasion and date · reference images · metal or finish · budget range · size.
          </p>
        </div>
        <a
          href={brand.whatsapp.href}
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({ variant: "primary", size: "sm" }) + " mt-4 sm:mt-0"}
        >
          Message Onusri
        </a>
      </div>
    </div>
  );
}
