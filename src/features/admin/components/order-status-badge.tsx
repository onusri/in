import { Badge } from "@/components/ui/badge";

const variants: Record<string, "neutral" | "success" | "warning" | "danger"> = {
  PENDING: "warning",
  CONFIRMED: "neutral",
  PACKED: "warning",
  SHIPPED: "neutral",
  DELIVERED: "success",
  CANCELLED: "danger",
  RETURNED: "danger",
  REFUNDED: "danger",
};

export function OrderStatusBadge({ status }: { status: string }) {
  return <Badge variant={variants[status] ?? "neutral"}>{status}</Badge>;
}
