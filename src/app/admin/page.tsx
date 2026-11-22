import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OrderStatusBadge } from "@/components/common/order-status-badge";
import { requireAdmin } from "@/features/admin/auth";
import { getDashboardData } from "@/features/admin/queries";
import { formatInr } from "@/lib/money";

export default async function AdminDashboardPage() {
  await requireAdmin();
  const data = await getDashboardData();

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <p className="text-xs tracking-widest text-muted uppercase">Admin</p>
        <h1 className="font-display text-h1 text-ink">Dashboard</h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat title="Orders today" value={data.ordersToday} href="/admin/orders" />
        <Stat title="To ship" value={data.toShip} href="/admin/orders?status=PACKED" />
        <Stat
          title="Revenue today"
          value={formatInr(data.revenueTodayPaise)}
          href="/admin/orders"
        />
        <Stat title="Low stock" value={data.lowStock.length} href="/admin/products" />
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <CardTitle>Recent orders</CardTitle>
            <Link href="/admin/orders" className="text-sm underline">
              View all orders
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {data.recentOrders.length === 0 ? (
            <p className="text-sm text-muted">No orders yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs tracking-wide text-muted uppercase">
                    <th scope="col" className="py-2 pr-4">
                      Order
                    </th>
                    <th scope="col" className="py-2 pr-4">
                      Date
                    </th>
                    <th scope="col" className="py-2 pr-4">
                      Total
                    </th>
                    <th scope="col" className="py-2 pr-4">
                      Payment
                    </th>
                    <th scope="col" className="py-2 pr-4">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-border/60">
                      <td className="py-2 pr-4">
                        <Link href={`/admin/orders/${order.id}`} className="font-medium underline">
                          {order.orderNumber}
                        </Link>
                      </td>
                      <td className="py-2 pr-4 text-muted">
                        {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(
                          order.placedAt,
                        )}
                      </td>
                      <td className="py-2 pr-4 tabular-nums">{formatInr(order.totalPaise)}</td>
                      <td className="py-2 pr-4">{order.paymentMethod}</td>
                      <td className="py-2 pr-4">
                        <OrderStatusBadge status={order.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {data.lowStock.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Low stock</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-border text-sm">
              {data.lowStock.map((inventory) => (
                <li key={inventory.variantId} className="flex justify-between gap-3 py-2">
                  <Link
                    href={`/admin/products/${inventory.variant.product.id}`}
                    className="text-ink underline"
                  >
                    {inventory.variant.product.title} - {inventory.variant.sku}
                  </Link>
                  <span className="text-muted">
                    {inventory.quantity} left (threshold {inventory.lowStockThreshold})
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}

function Stat({ title, value, href }: { title: string; value: string | number; href: string }) {
  return (
    <Link
      href={href}
      className="rounded-lg border border-border bg-surface p-5 transition-colors hover:border-brand"
    >
      <p className="text-xs tracking-widest text-muted uppercase">{title}</p>
      <p className="mt-2 font-display text-2xl text-ink">{value}</p>
    </Link>
  );
}
