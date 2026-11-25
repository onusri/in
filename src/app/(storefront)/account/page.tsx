import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Lock, Package, UserRound } from "lucide-react";

import { OrderStatusBadge } from "@/components/common/order-status-badge";
import { buttonVariants } from "@/components/ui/button";
import { IMAGE_BLUR_PLACEHOLDER } from "@/lib/image-placeholder";
import { formatInr } from "@/lib/money";
import { requireCustomer } from "@/features/accounts/auth";
import {
  getCustomerAddresses,
  getCustomerOrderCount,
  getCustomerOrders,
  getCustomerProfile,
  getWishlistCount,
} from "@/features/accounts/queries";

export const metadata = { title: "Your account" };

export default async function AccountOverviewPage({
  searchParams,
}: {
  searchParams: Promise<{ existing?: string }>;
}) {
  const session = await requireCustomer();
  const customerId = session.user.id;
  const { existing } = await searchParams;

  const [orders, orderCount, wishlistCount, profile, addresses] = await Promise.all([
    getCustomerOrders(customerId, 3),
    getCustomerOrderCount(customerId),
    getWishlistCount(customerId),
    getCustomerProfile(customerId),
    getCustomerAddresses(customerId),
  ]);

  if (!profile) redirect("/login");

  const firstName = profile.name?.split(/\s+/)[0];

  const recent = orders;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs tracking-widest text-muted uppercase">Overview</p>
        <h1 className="mt-2 font-display text-h1 text-ink">
          {firstName ? `Welcome back, ${firstName}` : "Welcome to your account"}
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted">
          Your orders, wishlist, and saved details live here — everything exactly
          as you left it.
        </p>
      </div>

      {existing === "1" ? (
        <section className="space-y-3 rounded-lg border border-border bg-surface p-5">
          <div>
            <h2 className="font-display text-xl text-ink">You already have an account</h2>
            <p className="mt-1 text-sm text-muted">
              This phone or email was already registered, so we signed you in instead of creating a
              duplicate. Your orders, wishlist, and saved details are unchanged.
            </p>
          </div>
          <Link
            href="/account/profile"
            className={buttonVariants({ variant: "secondary", size: "sm" })}
          >
            View profile
          </Link>
        </section>
      ) : null}

      {!profile.name ? (
        <section className="flex items-center gap-4 rounded-lg border border-brand/30 bg-brass-soft/20 p-4 sm:p-5">
          <span className="hidden size-10 shrink-0 items-center justify-center rounded-full bg-surface sm:inline-flex">
            <UserRound className="size-4 text-muted" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-lg text-ink">Complete your profile</h2>
            <p className="mt-0.5 text-sm text-muted">
              Add your name so we can address your orders and invoices correctly.
            </p>
          </div>
          <Link
            href="/account/profile?welcome=1"
            className={buttonVariants({ variant: "primary", size: "sm" }) + " shrink-0"}
          >
            Add your name
          </Link>
        </section>
      ) : !profile.hasPassword ? (
        <section className="flex items-center gap-4 rounded-lg border border-border bg-surface p-4 sm:p-5">
          <span className="hidden size-10 shrink-0 items-center justify-center rounded-full bg-brass-soft/25 sm:inline-flex">
            <Lock className="size-4 text-muted" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-lg text-ink">Secure your account</h2>
            <p className="mt-0.5 text-sm text-muted">
              Add a password for quicker sign-in — one-time codes keep working as backup.
            </p>
          </div>
          <Link
            href="/account/security"
            className={buttonVariants({ variant: "secondary", size: "sm" }) + " shrink-0"}
          >
            Add password
          </Link>
        </section>
      ) : null}

      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        <Stat title="Orders" value={orderCount} href="/account/orders" />
        <Stat title="Wishlist" value={wishlistCount} href="/account/wishlist" />
        <Stat title="Addresses" value={addresses.length} href="/account/addresses" />
      </div>

      <section aria-labelledby="recent-orders">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="recent-orders" className="font-display text-h2 text-ink">
            Recent orders
          </h2>
          <Link
            href="/account/orders"
            className="text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
          >
            View all orders
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="mt-3 space-y-3 rounded-lg border border-border bg-surface p-6 text-center sm:p-8 sm:text-left">
            <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-brass-soft/25 sm:mx-0">
              <Package className="size-5 text-muted" aria-hidden="true" />
            </span>
            <p className="font-display text-xl text-ink">No orders yet</p>
            <p className="text-sm text-muted">
              When you place an order, it will appear here with tracking.
            </p>
            <div className="flex flex-col justify-center gap-2 pt-1 sm:flex-row sm:justify-start">
              <Link
                href="/collections"
                className={buttonVariants({ variant: "primary", size: "sm" })}
              >
                Explore the collections
              </Link>
              <Link
                href="/account/wishlist"
                className={buttonVariants({ variant: "secondary", size: "sm" })}
              >
                View wishlist
              </Link>
            </div>
          </div>
        ) : (
          <ul className="mt-3 divide-y divide-border rounded-lg border border-border bg-surface">
            {recent.map((order) => {
              const cover = order.items[0];
              return (
              <li key={order.id} className="flex items-center gap-4 p-4">
                <div className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-md bg-brass-soft/20">
                  {cover?.imageUrl ? (
                    <Image
                      src={cover.imageUrl}
                      alt=""
                      fill
                      sizes="64px"
                      loading="lazy"
                      placeholder="blur"
                      blurDataURL={IMAGE_BLUR_PLACEHOLDER}
                      className="object-cover"
                    />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/account/orders/${order.id}`}
                    className="block truncate font-medium text-ink hover:text-accent"
                  >
                    {order.orderNumber}
                  </Link>
                  <p className="mt-0.5 text-xs text-muted">
                    {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(
                      order.placedAt,
                    )}{" "}
                    · {formatInr(order.totalPaise)}
                  </p>
                </div>
                <OrderStatusBadge status={order.status} />
              </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-label="Quick links">
        <div className="grid gap-3 sm:grid-cols-3">
          <QuickLink href="/account/profile" title="Manage profile" text="Name and contact" />
          <QuickLink
            href="/account/addresses"
            title="Manage addresses"
            text="Delivery destinations"
          />
          <QuickLink href="/account/wishlist" title="View wishlist" text="Saved pieces" />
        </div>
      </section>
    </div>
  );
}

function Stat({ title, value, href }: { title: string; value: number; href: string }) {
  return (
    <Link
      href={href}
      className="group rounded-lg border border-border bg-surface p-3 transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:border-brand active:bg-surface-hover sm:p-5"
    >
      <p className="flex items-center justify-between gap-2 text-[10px] tracking-[0.18em] text-muted uppercase sm:text-xs">
        {title}
        <ArrowRight
          aria-hidden="true"
          className="size-3.5 transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5"
        />
      </p>
      <p className="mt-1 font-display text-2xl text-ink tabular-nums sm:text-3xl">{value}</p>
    </Link>
  );
}

function QuickLink({ href, title, text }: { href: string; title: string; text: string }) {
  return (
    <Link
      href={href}
      className="group rounded-lg border border-border bg-surface p-4 transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:border-brand active:bg-surface-hover"
    >
      <p className="font-medium text-ink group-hover:text-accent">{title}</p>
      <p className="mt-0.5 text-xs text-muted">{text}</p>
    </Link>
  );
}
