import Image from "next/image";

export const metadata = {
  title: "Lookbook",
  description: "The Onusri edit - bridal, festive, and everyday.",
  alternates: { canonical: "/lookbook" },
};

const images = [
  { src: "/images/lookbook/bridal-hero.jpg", alt: "Red bridal embroidery and Kundan jewellery", caption: "The bridal edit" },
  { src: "/images/lookbook/lehenga-blue.jpg", alt: "Blue embroidered lehenga", caption: "Indigo, in motion" },
  { src: "/images/lookbook/earrings-market.jpg", alt: "A display of jhumka earrings", caption: "Jhumkas, up close" },
];

export default function LookbookPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-2">
        <p className="text-xs tracking-[0.22em] text-muted uppercase">Lookbook</p>
        <h1 className="font-display text-3xl text-ink sm:text-4xl">The Onusri edit</h1>
        <p className="text-muted">
          A first look at the mood, materials, and pieces. Full editorial arrives with the brand
          photography.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {images.map((image) => (
          <figure key={image.src} className="space-y-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-brass-soft/20">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="text-sm text-muted">{image.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
