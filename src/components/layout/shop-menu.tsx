"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import type { NavLink } from "@/features/catalog/lib/nav";
import { cn } from "@/lib/cn";

export function ShopMenu({
  categories,
  collections,
}: {
  categories: NavLink[];
  collections: NavLink[];
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const collectionLinks = [...collections, { label: "All collections", href: "/collections" }];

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
          className="absolute top-full left-0 z-50 mt-3 w-80 rounded-lg border border-border bg-surface p-5 shadow-md"
        >
          <Link
            href="/shop"
            onClick={() => setOpen(false)}
            className="mb-4 flex min-h-11 items-center justify-between gap-3 border-b border-border pb-3 text-sm font-medium text-ink hover:text-accent"
          >
            Shop all jewellery
            <span aria-hidden="true">→</span>
          </Link>

          <div className={cn("grid gap-5", categories.length > 0 ? "grid-cols-2" : "grid-cols-1")}>
            {categories.length > 0 ? (
              <MenuColumn title="Jewellery" links={categories} onNavigate={() => setOpen(false)} />
            ) : null}
            <MenuColumn
              title="Collections"
              links={collectionLinks}
              onNavigate={() => setOpen(false)}
            />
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
