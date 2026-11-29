import type { SupportCategory, SupportPriority, SupportStatus } from "@prisma/client";

export const supportStatusLabels: Record<SupportStatus, string> = {
  NEW: "New",
  OPEN: "Open",
  AWAITING_CUSTOMER: "Awaiting customer",
  RESOLVED: "Resolved",
  CLOSED: "Closed",
};

export const supportPriorityLabels: Record<SupportPriority, string> = {
  NORMAL: "Normal",
  HIGH: "High",
  URGENT: "Urgent",
};

export const supportCategoryLabels: Record<SupportCategory, string> = {
  ORDER_DELIVERY: "Order & delivery",
  PRODUCT_SIZING: "Product & sizing",
  RETURNS_EXCHANGE: "Returns & exchange",
  PAYMENT: "Payment",
  BESPOKE: "Bespoke / custom",
  OTHER: "Other",
};

const transitions: Record<SupportStatus, SupportStatus[]> = {
  NEW: ["OPEN", "RESOLVED"],
  OPEN: ["AWAITING_CUSTOMER", "RESOLVED"],
  AWAITING_CUSTOMER: ["OPEN", "RESOLVED"],
  RESOLVED: ["CLOSED", "OPEN"],
  CLOSED: ["OPEN"],
};

export function canTransitionSupportStatus(from: SupportStatus, to: SupportStatus): boolean {
  return from !== to && transitions[from].includes(to);
}

export function statusAfterCustomerMessage(status: SupportStatus): SupportStatus {
  return status === "AWAITING_CUSTOMER" || status === "RESOLVED" ? "OPEN" : status;
}

export function statusAfterStaffMessage(status: SupportStatus): SupportStatus {
  return status === "NEW" ? "OPEN" : status;
}

export function isCustomerMessageStatusAllowed(status: SupportStatus): boolean {
  return status !== "CLOSED";
}
