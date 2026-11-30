import type { SupportStatus } from "@/generated/prisma/client";

import { Badge, type BadgeProps } from "@/components/ui/badge";

import { supportStatusLabels } from "../support-status";

const statusVariant: Record<SupportStatus, BadgeProps["variant"]> = {
  NEW: "new",
  OPEN: "neutral",
  AWAITING_CUSTOMER: "warning",
  RESOLVED: "success",
  CLOSED: "neutral",
};

export function SupportStatusBadge({ status }: { status: SupportStatus }) {
  return <Badge variant={statusVariant[status]}>{supportStatusLabels[status]}</Badge>;
}
