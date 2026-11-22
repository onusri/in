"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/cn";

const jewellery = [
  { label: "Necklaces & Golpota", href: "/shop/necklaces" },
  { label: "Earrings & Earcuffs", href: "/shop/earrings" },
  { label: "Bridal Sets", href: "/shop/bridal-sets" },
  { label: "Bangles & Bracelets", href: "/shop/bangles-bracelets" },
  { label: "Rings", href: "/shop/rings" },
];

const outfits = [
  { label: "Mekhela Sador", href: "/shop/mekhela-sador" },
  { label: "Bridal Outfits", href: "/shop/bridal-outfits" },
];

const collections = [
  { label: "Festive jewellery", href: "/collections/festive" },
  { label: "New arrivals", href: "/collections/new-arrivals" },
  { label: "Mekhela Sador", href: "/shop/mekhela-sador" },
  { label: "Bridal", href: "/collections/bridal" },
  { label: "All collections", href: "/collections" },
];

export function ShopMenu() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-11 items-center gap-1 rounded-md text-base font-medium text-ink hover:text-accent"
      >
        Shop
        <ChevronDown
          className={cn("size-4 transition-transform duration-150", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          id={menuId}
          className="absolute top-full left-0 z-50 mt-3 w-[32rem] rounded-lg border border-border bg-surface p-5 shadow-md"
        >
          <div className="grid grid-cols-3 gap-5">
            <MenuColumn title="Jewellery" links={jewellery} onNavigate={() => setOpen(false)} />
            <MenuColumn title="Outfits" links={outfits} onNavigate={() => setOpen(false)} />
            <MenuColumn title="Collections" links={collections} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function MenuColumn({
  title,
  links,
  onNavigate,
}: {
  title: string;
  links: { label: string; href: string }[];
  onNavigate: () => void;
}) {
  return (
    <div>
      <p className="text-xs tracking-widest text-muted uppercase">{title}</p>
      <div className="mt-2 grid gap-2">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className="text-sm text-ink hover:text-accent"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
