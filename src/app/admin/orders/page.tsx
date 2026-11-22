import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { OrderStatusBadge } from "@/components/common/order-status-badge";
import { requireAdmin } from "@/features/admin/auth";
import { getAdminOrders } from "@/features/admin/queries";
import { formatInr } from "@/lib/money";

const statusOptions = ["", "PENDING", "CONFIRMED", "PACKED", "SHIPPED", "DELIVERED", "CANCELLED"];

const paymentOptions = ["", "COD", "RAZORPAY"];

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; payment?: string; search?: string }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const status = typeof params.status === "string" ? params.status : undefined;
  const payment = typeof params.payment === "string" ? params.payment : undefined;
  const search = typeof params.search === "string" ? params.search : undefined;

  const orders = await getAdminOrders({ status, payment, search });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs tracking-widest text-muted uppercase">Operations</p>
        <h1 className="font-display text-h1 text-ink">Orders</h1>
        <p className="text-sm text-muted">{orders.length} result(s)</p>
      </div>

      <form
        method="get"
        className="flex flex-wrap items-end gap-3 rounded-lg border border-border bg-surface p-4"
      >
        <div className="min-w-56 flex-1 space-y-1">
          <Label htmlFor="search">Search</Label>
          <Input
            id="search"
            name="search"
            defaultValue={search}
            placeholder="Order number, phone, email"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="status">Status</Label>
          <Select id="status" name="status" defaultValue={status ?? ""}>
            {statusOptions.map((option) => (
              <option key={option || "all"} value={option}>
                {option || "All statuses"}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="payment">Payment</Label>
          <Select id="payment" name="payment" defaultValue={payment ?? ""}>
            {paymentOptions.map((option) => (
              <option key={option || "all"} value={option}>
                {option || "All payments"}
              </option>
            ))}
          </Select>
        </div>
        <Button type="submit" variant="secondary">
          Apply
        </Button>
        <Link href="/admin/orders" className="text-sm underline">
          Reset
        </Link>
      </form>

      <div className="overflow-x-auto rounded-lg border border-border bg-surface">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border text-xs tracking-wide text-muted uppercase">
              <th scope="col" className="p-3">
                Order
              </th>
              <th scope="col" className="p-3">
                Date
              </th>
              <th scope="col" className="p-3">
                Customer
              </th>
              <th scope="col" className="p-3">
                Items
              </th>
              <th scope="col" className="p-3">
                Total
              </th>
              <th scope="col" className="p-3">
                Payment
              </th>
              <th scope="col" className="p-3">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const address = order.shippingAddress as {
                name?: string;
                phone?: string;
              };

              return (
                <tr key={order.id} className="border-b border-border/60">
                  <td className="p-3">
                    <Link href={`/admin/orders/${order.id}`} className="font-medium underline">
                      {order.orderNumber}
                    </Link>
                  </td>
                  <td className="p-3 text-muted">
                    {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(
                      order.placedAt,
                    )}
                  </td>
                  <td className="p-3">
                    {address.name ?? "—"}
                    {address.phone ? (
                      <span className="block text-xs text-muted">{address.phone}</span>
                    ) : null}
                  </td>
                  <td className="p-3">{order._count.items}</td>
                  <td className="p-3 tabular-nums">{formatInr(order.totalPaise)}</td>
                  <td className="p-3">{order.paymentMethod}</td>
                  <td className="p-3">
                    <OrderStatusBadge status={order.status} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {orders.length === 0 ? (
          <p className="p-6 text-sm text-muted">No orders match these filters.</p>
        ) : null}
      </div>
    </div>
  );
}
