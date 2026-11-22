export type AdminOrderAction = "confirm" | "pack" | "ship" | "deliver" | "cancel";

const transitions: Record<string, AdminOrderAction[]> = {
  PENDING: ["confirm", "cancel"],
  CONFIRMED: ["pack", "cancel"],
  PACKED: ["ship", "cancel"],
  SHIPPED: ["deliver"],
  DELIVERED: [],
  CANCELLED: [],
  RETURNED: [],
  REFUNDED: [],
};

export function canTransition(status: string, action: AdminOrderAction): boolean {
  return transitions[status]?.includes(action) ?? false;
}

export function nextStatus(
  action: AdminOrderAction,
): "CONFIRMED" | "PACKED" | "SHIPPED" | "DELIVERED" | "CANCELLED" {
  switch (action) {
    case "confirm":
      return "CONFIRMED";
    case "pack":
      return "PACKED";
    case "ship":
      return "SHIPPED";
    case "deliver":
      return "DELIVERED";
    case "cancel":
      return "CANCELLED";
  }
}
