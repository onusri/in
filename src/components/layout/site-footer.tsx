import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { NewsletterForm } from "@/features/newsletter/components/newsletter-form";
import type { NavLink } from "@/features/catalog/lib/nav";
import { brand } from "@/lib/brand";

const helpLinks = [
  { label: "Contact", href: "/contact" },
  { label: "Shipping & Returns", href: "/shipping-returns" },
  { label: "FAQ", href: "/faq" },
  { label: "Size Guide", href: "/faq#sizing" },
];

const aboutLinks = [
  { label: "Our Story", href: "/about" },
  { label: "Custom Design", href: "/custom-design" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Journal", href: "/blog" },
];

const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

const footerLinkClassName =
  "inline-flex min-h-11 items-center text-on-brand/80 transition-colors pointer-fine:min-h-9 hover:text-accent-soft focus-visible:outline-brass-soft";

export function SiteFooter({ categories }: { categories: NavLink[] }) {
  const shopLinks = [
    { label: "Shop all", href: "/shop" },
    ...categories,
    { label: "Collections", href: "/collections" },
  ];

  return (
    <footer className="relative isolate mt-12 overflow-hidden border-t border-brass-soft/30 bg-brand text-on-brand">
      <Image
        src="/brand/onusri-monogram.png"
        alt=""
        aria-hidden="true"
        width={238}
        height={200}
        className="pointer-events-none absolute top-1/2 right-0 w-[28rem] -translate-y-1/2 opacity-[0.04] select-none"
      />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.4fr] lg:px-8">
        <div className="space-y-4">
          <Image
            src="/brand/onusri-wordmark-white.svg"
            alt="Onusri"
            width={1231}
            height={237}
            className="h-7 w-auto"
          />
          <p className="max-w-sm text-sm text-on-brand/75">
            ONUSRI Axomiya Gohona. Traditional Assamese jewellery, designed in Duliajan, Assam.
            Ready to ship and made to order for weddings and celebrations across India.
          </p>

          <div className="max-w-sm space-y-2 border-t border-on-brand/10 pt-5">
            <p className="text-xs tracking-[0.22em] text-brass-soft uppercase">Newsletter</p>
            <p className="text-sm text-on-brand/75">New pieces, quietly shared. No noise.</p>
            <NewsletterForm />
          </div>
        </div>

        <FooterColumn title="Shop" links={shopLinks} />
        <FooterColumn title="Help" links={helpLinks} />
        <FooterColumn title="About" links={aboutLinks} />
        <FooterContact />
      </div>

      <div className="relative z-10 border-t border-on-brand/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between sm:flex-row sm:px-6 lg:px-8">
          <p className="px-4 py-3 text-center text-xs text-on-brand/60 sm:px-0 sm:text-left">
            © {new Date().getFullYear()} ONUSRI Axomiya Gohona. Designed in Duliajan, Assam.
          </p>
          <nav aria-label="Legal" className="flex items-center gap-4 text-xs">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center text-on-brand/70 transition-colors hover:text-accent-soft focus-visible:outline-brass-soft pointer-fine:min-h-9"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

function FooterContact() {
  return (
    <div>
      <p className="text-xs tracking-[0.22em] text-brass-soft uppercase">Contact</p>

      <address className="mt-3 space-y-3 text-sm text-on-brand/75 not-italic">
        <p className="flex gap-2.5">
          <MapPin className="mt-0.5 size-4 shrink-0 text-brass-soft" aria-hidden="true" />
          <span>{brand.address}</span>
        </p>
        <p className="flex gap-2.5">
          <Clock className="mt-0.5 size-4 shrink-0 text-brass-soft" aria-hidden="true" />
          <span>{brand.hours}</span>
        </p>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <Phone className="size-4 shrink-0 text-brass-soft" aria-hidden="true" />
          {brand.phones.map((phone) => (
            <a
              key={phone.href}
              href={phone.href}
              className="inline-flex min-h-11 items-center transition-colors hover:text-accent-soft focus-visible:outline-brass-soft pointer-fine:min-h-9"
            >
              {phone.label}
            </a>
          ))}
        </p>
      </address>

      <nav aria-label="Social" className="mt-3 flex flex-wrap gap-x-4 text-sm text-on-brand/75">
        <a
          href={brand.whatsapp.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-accent-soft focus-visible:outline-brass-soft pointer-fine:min-h-9"
        >
          <MessageCircle className="size-4 shrink-0 text-brass-soft" aria-hidden="true" />
          WhatsApp
        </a>
        <a
          href={brand.facebookUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-accent-soft focus-visible:outline-brass-soft pointer-fine:min-h-9"
        >
          <ExternalLink className="size-4 shrink-0 text-brass-soft" aria-hidden="true" />
          Facebook
        </a>
        <a
          href={brand.mapUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-accent-soft focus-visible:outline-brass-soft pointer-fine:min-h-9"
        >
          <MapPin className="size-4 shrink-0 text-brass-soft" aria-hidden="true" />
          Find us
        </a>
      </nav>
    </div>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="text-xs tracking-[0.22em] text-brass-soft uppercase">{title}</p>
      <div className="mt-3 grid gap-0 text-sm">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className={footerLinkClassName}>
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
