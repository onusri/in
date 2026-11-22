import Image from "next/image";
import Link from "next/link";

const shopLinks = [
  { label: "Necklaces", href: "/shop/necklaces" },
  { label: "Earrings", href: "/shop/earrings" },
  { label: "Bangles & Bracelets", href: "/shop/bangles-bracelets" },
  { label: "Lehengas", href: "/shop/lehengas" },
];

const helpLinks = [
  { label: "Contact", href: "/contact" },
  { label: "Shipping & Returns", href: "/shipping-returns" },
  { label: "FAQ", href: "/faq" },
];

const aboutLinks = [
  { label: "Our Story", href: "/about" },
  { label: "Custom Design", href: "/custom-design" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Blog", href: "/blog" },
];

const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-brand text-bg">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <Image
            src="/brand/onusri-wordmark-white.svg"
            alt="Onusri"
            width={1231}
            height={237}
            className="h-7 w-auto"
          />
          <p className="max-w-xs text-sm text-bg/75">
            Jewellery and traditional outfits, crafted in India. Designed to be kept.
          </p>
        </div>

        <FooterColumn title="Shop" links={shopLinks} />
        <FooterColumn title="Help" links={helpLinks} />
        <div className="space-y-6">
          <FooterColumn title="About" links={aboutLinks} />
          <FooterColumn title="Legal" links={legalLinks} />
        </div>
      </div>

      <div className="border-t border-bg/15 px-4 py-4 text-center text-xs text-bg/60">
        © {new Date().getFullYear()} Onusri. All rights reserved.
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
      <div className="mt-3 grid gap-2 text-sm">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="text-bg/80 hover:text-bg">
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
