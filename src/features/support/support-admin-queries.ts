import type { Prisma, SupportPriority, SupportStatus } from "@/generated/prisma/client";

import { getDb } from "@/lib/db";

export const SUPPORT_UNASSIGNED = "unassigned";
const MAX_SEARCH_LENGTH = 100;

const supportStatuses = new Set<string>(["NEW", "OPEN", "AWAITING_CUSTOMER", "RESOLVED", "CLOSED"]);
const supportPriorities = new Set<string>(["NORMAL", "HIGH", "URGENT"]);

export type SupportTicketFilters = {
  status?: SupportStatus;
  priority?: SupportPriority;
  assignee?: string;
  search?: string;
};

/**
 * Normalises untrusted list query strings into a typed filter. Unknown values
 * are dropped (treated as "all") instead of erroring, so stale links still
 * render the inbox.
 */
export function normalizeSupportTicketFilters(params: {
  status?: string;
  priority?: string;
  assignee?: string;
  search?: string;
}): SupportTicketFilters {
  const search = params.search?.trim().slice(0, MAX_SEARCH_LENGTH);

  return {
    ...(params.status && supportStatuses.has(params.status)
      ? { status: params.status as SupportStatus }
      : {}),
    ...(params.priority && supportPriorities.has(params.priority)
      ? { priority: params.priority as SupportPriority }
      : {}),
    ...(params.assignee ? { assignee: params.assignee.slice(0, 64) } : {}),
    ...(search ? { search } : {}),
  };
}

export async function listSupportTicketsForStaff(filters: SupportTicketFilters, limit = 100) {
  const where: Prisma.SupportTicketWhereInput = {};

  if (filters.status) where.status = filters.status;
  if (filters.priority) where.priority = filters.priority;
  if (filters.assignee === SUPPORT_UNASSIGNED) {
    where.assignedToId = null;
  } else if (filters.assignee) {
    where.assignedToId = filters.assignee;
  }
  if (filters.search) {
    where.OR = [
      { subject: { contains: filters.search, mode: "insensitive" } },
      { contactName: { contains: filters.search, mode: "insensitive" } },
      { contactEmail: { contains: filters.search, mode: "insensitive" } },
      { contactPhone: { contains: filters.search } },
      { order: { is: { orderNumber: { contains: filters.search, mode: "insensitive" } } } },
    ];
  }

  return getDb().supportTicket.findMany({
    where,
    orderBy: { lastMessageAt: "desc" },
    take: limit,
    select: {
      id: true,
      subject: true,
      category: true,
      status: true,
      priority: true,
      contactName: true,
      contactEmail: true,
      contactPhone: true,
      lastMessageAt: true,
      createdAt: true,
      assignedTo: { select: { id: true, name: true, email: true } },
      customer: { select: { id: true, name: true } },
      order: { select: { id: true, orderNumber: true } },
      _count: { select: { messages: true } },
    },
  });
}

export async function listSupportAssignees() {
  return getDb().adminUser.findMany({
    where: { isActive: true },
    orderBy: [{ name: "asc" }, { email: "asc" }],
    select: { id: true, name: true, email: true, role: true },
  });
}
