"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const jewellery = [
  { label: "Necklaces", href: "/shop/necklaces" },
  { label: "Earrings", href: "/shop/earrings" },
  { label: "Bangles & Bracelets", href: "/shop/bangles-bracelets" },
  { label: "Rings", href: "/shop/rings" },
];

const outfits = [
  { label: "Sarees", href: "/shop/sarees" },
  { label: "Lehengas", href: "/shop/lehengas" },
  { label: "Kurta Sets", href: "/shop/kurta-sets" },
  { label: "Dupattas", href: "/shop/dupattas" },
];

const links = [
  { label: "Collections", href: "/collections" },
  { label: "Custom Design", href: "/custom-design" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink hover:bg-brass-soft/30"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {open ? (
        <div className="fixed inset-x-0 top-24 bottom-0 z-50 overflow-y-auto bg-bg px-6 py-8 shadow-lg">
          <div className="space-y-6">
            <form
              action="/search"
              method="get"
              className="flex gap-2"
              onSubmit={() => setOpen(false)}
            >
              <Input name="q" placeholder="Search pieces" aria-label="Search products" />
              <Button type="submit" variant="secondary">
                Search
              </Button>
            </form>

            <div>
              <p className="text-xs tracking-widest text-muted uppercase">Jewellery</p>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                {jewellery.map((item) => (
                  <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs tracking-widest text-muted uppercase">Outfits</p>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                {outfits.map((item) => (
                  <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid gap-3 border-t border-border pt-6 text-sm">
              {links.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
