import Image from "next/image";
import Link from "next/link";

import { brand } from "@/lib/brand";

const shopLinks = [
  { label: "Necklaces", href: "/shop/necklaces" },
  { label: "Earrings & Earcuffs", href: "/shop/earrings" },
  { label: "Bridal Sets", href: "/shop/bridal-sets" },
  { label: "Mekhela Sador", href: "/shop/mekhela-sador" },
  { label: "Collections", href: "/collections" },
];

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

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-brand text-on-brand">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <Image
            src="/brand/onusri-wordmark-white.svg"
            alt="Onusri"
            width={1231}
            height={237}
            className="h-7 w-auto"
          />
          <p className="max-w-sm text-sm text-on-brand/75">
            Traditional Assamese jewellery and Mekhela Sador, handcrafted in Duliajan, Assam.
            Ready to ship and made to order for brides across Assam and the Northeast.
          </p>

          <address className="space-y-2 text-sm not-italic text-on-brand/75">
            <p>{brand.address}</p>
            <p>{brand.hours}</p>
            <p className="flex flex-wrap gap-x-3 gap-y-1">
              {brand.phones.map((phone) => (
                <a key={phone.href} href={phone.href} className="hover:text-on-brand">
                  {phone.label}
                </a>
              ))}
            </p>
            <p className="flex flex-wrap gap-x-3 gap-y-1">
              <a
                href={brand.whatsapp.href}
                target="_blank"
                rel="noreferrer"
                className="hover:text-on-brand"
              >
                WhatsApp
              </a>
              <a
                href={brand.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-on-brand"
              >
                Facebook
              </a>
              <a
                href={brand.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-on-brand"
              >
                Find us
              </a>
            </p>
          </address>
        </div>

        <FooterColumn title="Shop" links={shopLinks} />
        <FooterColumn title="Help" links={helpLinks} />
        <div className="space-y-6">
          <FooterColumn title="About" links={aboutLinks} />
          <FooterColumn title="Legal" links={legalLinks} />
        </div>
      </div>

      <div className="border-t border-on-brand/15 px-4 py-4 text-center text-xs text-on-brand/60">
        © {new Date().getFullYear()} Onusri. Handcrafted in Duliajan, Assam.
      </div>
    </footer>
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
      <p className="text-xs tracking-widest text-brass-soft uppercase">{title}</p>
      <div className="mt-3 grid gap-1 text-sm">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="inline-flex min-h-11 items-center text-on-brand/80 hover:text-on-brand"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
