"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { ChapterLabel } from "@/components/common/chapter-label";
import type { NavLink } from "@/features/catalog/lib/nav";
import { cn } from "@/lib/cn";

const exploreLinks = [
  { label: "Custom Design", href: "/custom-design" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Journal", href: "/blog" },
  { label: "Our Story", href: "/about" },
];

const supportLinks = [
  { label: "Support", href: "/support" },
  { label: "Contact", href: "/contact" },
];

const accountLinks = [
  { label: "Account", href: "/account" },
  { label: "Wishlist", href: "/account/wishlist" },
];

const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const categoryRowClasses =
  "group -mx-3 flex min-h-14 items-center gap-4 rounded-md px-3 transition-colors hover:bg-surface-hover active:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

const secondaryLinkClasses =
  "-mx-2 inline-flex min-h-11 items-center rounded-md px-2 text-sm font-medium text-ink transition-colors hover:bg-surface-hover hover:text-accent active:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

export function MobileMenu({
  categories,
  collections,
}: {
  categories: NavLink[];
  collections: NavLink[];
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const collectionLinks = [...collections, { label: "All collections", href: "/collections" }];

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(focusableSelector),
      ).filter((element) => element.offsetParent !== null);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? "mobile-menu-panel" : undefined}
        onClick={() => setOpen(true)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:bg-surface-hover"
      >
        <Menu className="size-6" aria-hidden="true" />
      </button>

      {open
        ? createPortal(
            <div
              id="mobile-menu-panel"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-0 z-50 flex flex-col bg-bg text-ink motion-safe:animate-menu-in"
            >
              <div className="border-b border-border pt-[env(safe-area-inset-top)]">
                <div className="mx-auto flex h-16 w-full max-w-xl items-center justify-between px-5">
                  <Link
                    href="/"
                    onClick={close}
                    aria-label="Onusri — Axomiya gohona, home"
                    className="inline-flex min-h-11 w-fit flex-col items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                  >
                    <Image
                      src="/brand/onusri-wordmark-olive.svg"
                      alt="Onusri"
                      width={1231}
                      height={237}
                      className="h-6 w-auto"
                    />
                    <span className="mt-1 w-full text-center text-[10px] leading-none font-medium tracking-[0.18em] text-muted uppercase">
                      Axomiya gohona
                    </span>
                  </Link>

                  <button
                    ref={closeRef}
                    type="button"
                    aria-label="Close menu"
                    onClick={close}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:bg-surface-hover"
                  >
                    <X className="size-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)]">
                <div className="mx-auto w-full max-w-xl px-5 py-6">
                  <nav aria-label="Mobile" className="space-y-8">
                    <section aria-label="Shop">
                      <ChapterLabel label="Shop" />

                      <Link
                        href="/shop"
                        onClick={close}
                        className="group mt-4 flex min-h-16 items-center justify-between gap-4 border-y border-brass-soft/70 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                      >
                        <span className="font-display text-h3 text-ink">Shop all jewellery</span>
                        <span
                          aria-hidden="true"
                          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-brass-soft text-brand transition-colors duration-200 group-hover:border-brand group-hover:bg-brand group-hover:text-on-brand group-focus-visible:border-brand group-focus-visible:bg-brand group-focus-visible:text-on-brand"
                        >
                          <ArrowUpRight className="size-5" />
                        </span>
                      </Link>

                      {categories.length > 0 ? (
                        <div className="mt-1">
                          {categories.map((item, index) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={close}
                              className={cn(
                                categoryRowClasses,
                                "border-b border-border last:border-b-0",
                              )}
                            >
                              <span
                                className="w-6 shrink-0 text-xs font-medium tracking-widest text-muted tabular-nums"
                                aria-hidden="true"
                              >
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <span className="min-w-0 flex-1 text-base leading-snug font-medium break-words text-ink transition-colors group-hover:text-accent group-focus-visible:text-accent">
                                {item.label}
                              </span>
                              <ArrowUpRight
                                className="size-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent group-focus-visible:text-accent"
                                aria-hidden="true"
                              />
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </section>

                    <section aria-label="Collections">
                      <ChapterLabel label="Collections" />

                      <div
                        className={cn(
                          "mt-3 grid gap-2",
                          collectionLinks.length > 1 ? "grid-cols-2" : "grid-cols-1",
                        )}
                      >
                        {collectionLinks.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={close}
                            className="group flex min-h-16 items-center justify-between gap-2 rounded-md border border-border bg-surface px-4 py-3 transition-colors hover:border-brass-soft hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:bg-surface-hover"
                          >
                            <span className="min-w-0 font-display text-base leading-snug text-ink">
                              {item.label}
                            </span>
                            <ArrowUpRight
                              className="size-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                              aria-hidden="true"
                            />
                          </Link>
                        ))}
                      </div>
                    </section>

                    <section aria-label="More">
                      <ChapterLabel label="More" />

                      <div className="mt-4 space-y-6">
                        <MenuGroup
                          title="Discover"
                          links={exploreLinks}
                          columns={2}
                          onNavigate={close}
                        />

                        <div className="grid grid-cols-2 gap-x-6">
                          <MenuGroup title="Help" links={supportLinks} onNavigate={close} />
                          <MenuGroup title="Account" links={accountLinks} onNavigate={close} />
                        </div>
                      </div>
                    </section>
                  </nav>

                  <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-brass-soft/70 pt-5 text-xs text-muted">
                    <span>Designed in Duliajan, Assam</span>
                    <span
                      className="hidden size-1 rounded-full bg-brass sm:block"
                      aria-hidden="true"
                    />
                    <span>Pan-India delivery</span>
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

function MenuGroup({
  title,
  links,
  columns = 1,
  onNavigate,
}: {
  title: string;
  links: { label: string; href: string }[];
  columns?: 1 | 2;
  onNavigate: () => void;
}) {
  return (
    <div>
      <p className="text-xs font-medium tracking-widest text-muted uppercase">{title}</p>
      <div className={cn("mt-1 grid gap-0.5", columns === 2 && "grid-cols-2 gap-x-6")}>
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={secondaryLinkClasses}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
