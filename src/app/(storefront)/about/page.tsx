import Image from "next/image";

export const metadata = {
  title: "Our Story",
  description: "Onusri - jewellery and traditional outfits, crafted in India.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="space-y-5">
          <p className="text-xs tracking-[0.22em] text-muted uppercase">Our story</p>
          <h1 className="font-display text-3xl text-ink sm:text-4xl">Designed to be kept.</h1>
          <p className="text-muted">
            Onusri brings together hand-set Kundan, heirloom weaves, and a modern eye. We design
            jewellery and traditional outfits for weddings, festivals, and the days in between —
            pieces made to be worn now and passed on later.
          </p>
          <p className="text-muted">
            Our philosophy is simple: traditional craft, considered design, and a storefront that
            tells the truth about what you are buying.
          </p>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
          <Image
            src="/images/lookbook/bridal-hero.jpg"
            alt="Bridal red embroidery and Kundal jewellery"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-16 grid gap-6 border-t border-border pt-10 sm:grid-cols-3">
        {[
          { title: "Craft", text: "Hand-set stones, woven textiles, and finishes chosen to last." },
          { title: "Personal", text: "Ready-to-ship pieces and bespoke commissions, made around you." },
          { title: "Honest", text: "Clear materials, sizes, taxes, delivery, and returns — always." },
        ].map((value) => (
          <div key={value.title} className="space-y-2">
            <p className="font-display text-xl text-ink">{value.title}</p>
            <p className="text-sm text-muted">{value.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
