import Image from "next/image";
import Link from "next/link";
import type { OrderStatus } from "@/generated/prisma/client";

import { OrderStatusBadge } from "@/components/common/order-status-badge";
import { buttonVariants } from "@/components/ui/button";
import { IMAGE_BLUR_PLACEHOLDER } from "@/lib/image-placeholder";
import { formatInr } from "@/lib/money";
import { cn } from "@/lib/cn";
import { requireCustomer } from "@/features/accounts/auth";
import { getCustomerOrders } from "@/features/accounts/queries";

export const metadata = { title: "Your orders" };

type StatusFilter = "all" | "active" | "shipped" | "delivered" | "cancelled" | "returned";

const FILTERS: { value: StatusFilter; label: string; statuses?: OrderStatus[] }[] = [
  { value: "all", label: "All orders" },
  { value: "active", label: "Processing", statuses: ["PENDING", "CONFIRMED", "PACKED"] },
  { value: "shipped", label: "Shipped", statuses: ["SHIPPED"] },
  { value: "delivered", label: "Delivered", statuses: ["DELIVERED"] },
  { value: "cancelled", label: "Cancelled", statuses: ["CANCELLED"] },
  { value: "returned", label: "Returned", statuses: ["RETURNED", "REFUNDED"] },
];

function labelFor(value: StatusFilter): string {
  return FILTERS.find((filter) => filter.value === value)?.label ?? "All orders";
}

export default async function AccountOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const session = await requireCustomer();
  const params = await searchParams;
  const raw = Array.isArray(params.status) ? params.status[0] : params.status;
  const active: StatusFilter = FILTERS.some((filter) => filter.value === raw)
    ? (raw as StatusFilter)
    : "all";
  const statuses = FILTERS.find((filter) => filter.value === active)?.statuses;

  const orders = await getCustomerOrders(session.user.id, 50, statuses);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs tracking-widest text-muted uppercase">History</p>
        <h1 className="mt-2 font-display text-h1 text-ink">Your orders</h1>
        <p className="mt-2 max-w-xl text-sm text-muted">
          Every order, its status, and its details —{orders.length === 1 ? " 1 order" : ` ${orders.length} orders`}
          {active !== "all" ? ` · filtered by ${labelFor(active).toLowerCase()}` : ""}.
        </p>
      </div>

      <nav aria-label="Filter orders by status">
        <ul className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const selected = filter.value === active;
            const href =
              filter.value === "all" ? "/account/orders" : `/account/orders?status=${filter.value}`;
            return (
              <li key={filter.value}>
                <Link
                  href={href}
                  aria-current={selected ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-full border px-4 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                    selected
                      ? "border-brand bg-brand font-medium text-on-brand"
                      : "border-border bg-surface text-muted hover:border-brand hover:text-ink",
                  )}
                >
                  {filter.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {orders.length === 0 ? (
        <div className="rounded-lg border border-border bg-surface p-8 text-center">
          <p className="font-display text-xl text-ink">
            {active === "all" ? "No orders yet" : `No ${labelFor(active).toLowerCase()} orders`}
          </p>
          <p className="mt-2 text-sm text-muted">
            {active === "all"
              ? "When you place an order, it will appear here with tracking."
              : "Try a different status, or explore the collection."}
          </p>
          <Link
            href="/collections"
            className={buttonVariants({ variant: "primary", size: "sm" }) + " mt-4"}
          >
            Explore the collections
          </Link>
        </div>
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => {
            const cover = order.items[0];
            return (
              <li
                key={order.id}
                className="rounded-lg border border-border bg-surface p-4 transition-colors hover:border-brand sm:p-5"
              >
                <div className="flex items-center gap-4">
                  <div className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-md bg-brass-soft/20 sm:w-20">
                    {cover?.imageUrl ? (
                      <Image
                        src={cover.imageUrl}
                        alt=""
                        fill
                        sizes="80px"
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
                      className="font-medium text-ink hover:text-accent"
                    >
                      {order.orderNumber}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted">
                      {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(
                        order.placedAt,
                      )}{" "}
                      · {order._count.items} {order._count.items === 1 ? "item" : "items"} ·{" "}
                      {formatInr(order.totalPaise)}
                    </p>
                  </div>
                  <OrderStatusBadge status={order.status} />
                </div>
                <div className="mt-3 flex justify-end border-t border-border/60 pt-3">
                  <Link
                    href={`/account/orders/${order.id}`}
                    className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
                  >
                    View details
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
