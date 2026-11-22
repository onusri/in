"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/cn";

export function ProductGallery({
  images,
  title,
}: {
  images: { url: string; alt: string }[];
  title: string;
}) {
  const [active, setActive] = useState(0);
  const image = images[active] ?? images[0];

  if (!image) {
    return (
      <div className="space-y-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-brass-soft/20">
          <Image
            src="/images/placeholder.svg"
            alt={`${title} image coming soon`}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
        <p className="text-xs text-muted">Screen colours may vary slightly.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-brass-soft/20">
        <Image
          src={image.url}
          alt={image.alt}
          fill
          priority
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
        />
      </div>

      {images.length > 1 ? (
        <div className="grid grid-cols-4 gap-2">
          {images.map((thumb, index) => (
            <button
              key={`${thumb.url}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`View image ${index + 1} of ${images.length}`}
              aria-pressed={active === index}
              className={cn(
                "relative aspect-square overflow-hidden rounded-md border bg-brass-soft/20",
                active === index ? "border-brand" : "border-border",
              )}
            >
              <Image src={thumb.url} alt={thumb.alt} fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}

      <p className="text-xs text-muted">Screen colours may vary slightly.</p>
    </div>
  );
}
