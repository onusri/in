import type { SupportPriority } from "@/generated/prisma/client";

import { Badge, type BadgeProps } from "@/components/ui/badge";

import { supportPriorityLabels } from "../support-status";

const priorityVariant: Record<SupportPriority, BadgeProps["variant"]> = {
  NORMAL: "neutral",
  HIGH: "warning",
  URGENT: "danger",
};

export function SupportPriorityBadge({ priority }: { priority: SupportPriority }) {
  return <Badge variant={priorityVariant[priority]}>{supportPriorityLabels[priority]}</Badge>;
}
