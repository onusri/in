import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";

import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Onusri in Duliajan, Assam for orders, bridal styling, sizing, and bespoke jewellery. Call or WhatsApp 6002169326.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs tracking-[0.22em] text-muted uppercase">Contact</p>
        <h1 className="font-display text-h1 text-ink">Talk to Onusri.</h1>
        <p className="text-muted">
          Questions about a piece, a bridal set, or a bespoke idea? Call or message us. We are in
          Duliajan, Monday to Saturday.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <ContactCard
          icon={<Phone className="size-5" aria-hidden="true" />}
          title="Call us"
        >
          <div className="space-y-1">
            {brand.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="block text-ink hover:text-accent"
              >
                {phone.label}
              </a>
            ))}
          </div>
        </ContactCard>

        <ContactCard
          icon={<MessageCircle className="size-5" aria-hidden="true" />}
          title="WhatsApp"
        >
          <a
            href={brand.whatsapp.href}
            target="_blank"
            rel="noreferrer"
            className="text-ink hover:text-accent"
          >
            {brand.whatsapp.label}
          </a>
          <p className="mt-2 text-xs text-muted">
            Send a reference, your occasion, and a budget range for bespoke enquiries.
          </p>
        </ContactCard>

        <ContactCard
          icon={<MapPin className="size-5" aria-hidden="true" />}
          title="Visit the house"
        >
          <p className="text-ink">{brand.address}</p>
          <a
            href={brand.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-sm text-accent underline"
          >
            Open in Google Maps
          </a>
        </ContactCard>

        <ContactCard
          icon={<Clock className="size-5" aria-hidden="true" />}
          title="Hours"
        >
          <p className="text-ink">Monday-Saturday, 10:00-19:00</p>
          <p className="mt-1 text-sm text-muted">Closed Sunday.</p>
          <a
            href={brand.facebookUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-sm text-accent underline"
          >
            Find Onusri on Facebook
          </a>
        </ContactCard>
      </div>

      <div className="mt-6 rounded-lg border border-border bg-brass-soft/20 p-6 text-sm text-muted">
        For order support, keep your order number ready. For bridal and bespoke enquiries, tell us
        the occasion, date, and budget so we can guide you properly.
      </div>
    </div>
  );
}

function ContactCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-surface p-6">
      <p className="flex items-center gap-2 text-xs tracking-widest text-muted uppercase">
        <span className="text-accent">{icon}</span>
        {title}
      </p>
      <div className="mt-3 text-sm">{children}</div>
    </div>
  );
}
