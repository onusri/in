import { Prisma } from "@/generated/prisma/client";
import type {
  SupportAuthorType,
  SupportCategory,
  SupportPriority,
  SupportStatus,
} from "@/generated/prisma/client";

import { normalizeIdentifier } from "@/features/accounts/lib/identifier";
import { getDb } from "@/lib/db";
import { consumeRateLimit } from "@/lib/rate-limit";

import {
  createSupportTicketSchema,
  guestSupportTokenSchema,
  staffSupportUpdateSchema,
  supportMessageSchema,
} from "./support-schema";
import {
  canTransitionSupportStatus,
  isCustomerMessageStatusAllowed,
  statusAfterCustomerMessage,
  statusAfterStaffMessage,
  supportPriorityLabels,
  supportStatusLabels,
} from "./support-status";
import { guestTokenMatches, hashGuestAccessToken, issueGuestAccessToken } from "./support-token";
import { visibleSupportMessages } from "./support-visibility";

const SUPPORT_RATE_WINDOW_MS = 10 * 60 * 1000;
const SUPPORT_GUEST_RATE_MAX = 3;
const SUPPORT_CUSTOMER_RATE_MAX = 5;
const SUPPORT_IP_RATE_MAX = 5;

export type SupportErrorCode =
  | "INVALID_INPUT"
  | "UNAUTHORIZED"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "INVALID_TRANSITION"
  | "TICKET_CLOSED"
  | "ORDER_NOT_OWNED";

export class SupportError extends Error {
  constructor(public readonly code: SupportErrorCode) {
    super(code);
    this.name = "SupportError";
  }
}

type Requester = { type: "customer"; customerId: string } | { type: "guest" };

export type CreateSupportTicketInput = {
  requester: Requester;
  contactName?: string;
  contactEmail?: string;
  contactPhone?: string;
  category: SupportCategory;
  subject: string;
  message: string;
  orderId?: string;
};

export type CreateSupportTicketResult = {
  ticketId: string;
  guestAccessToken?: string;
};

export type SupportMessageAuthor =
  | { type: "customer"; customerId: string }
  | { type: "guest"; token: string }
  | { type: "staff"; adminId: string; isInternal?: boolean };

export type UpdateSupportTicketInput = {
  ticketId: string;
  adminId: string;
  status?: SupportStatus;
  priority?: SupportPriority;
  assignedToId?: string | null;
};

function normalizeEmail(value?: string | null): string | null {
  const trimmed = value?.trim().toLowerCase();
  return trimmed ? trimmed : null;
}

function normalizePhone(value?: string | null): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;

  const normalized = normalizeIdentifier(trimmed);
  if (!normalized || !("phone" in normalized)) throw new SupportError("INVALID_INPUT");
  return normalized.phone;
}

async function requireActiveAdmin(adminId: string) {
  const admin = await getDb().adminUser.findUnique({
    where: { id: adminId },
    select: { id: true, name: true, email: true, isActive: true },
  });

  if (!admin || !admin.isActive) throw new SupportError("UNAUTHORIZED");
  return admin;
}

export async function createSupportTicket(
  input: CreateSupportTicketInput,
): Promise<CreateSupportTicketResult> {
  const parsed = createSupportTicketSchema.safeParse({
    contactName: input.contactName,
    contactEmail: input.contactEmail,
    contactPhone: input.contactPhone,
    category: input.category,
    subject: input.subject,
    message: input.message,
    orderId: input.orderId,
  });

  if (!parsed.success) throw new SupportError("INVALID_INPUT");

  const ipLimit = await consumeRateLimit(
    "support-intake",
    SUPPORT_IP_RATE_MAX,
    SUPPORT_RATE_WINDOW_MS,
  );
  if (!ipLimit.allowed) throw new SupportError("RATE_LIMITED");

  const db = getDb();
  const now = new Date();

  const customer =
    input.requester.type === "customer"
      ? await db.customer.findUnique({
          where: { id: input.requester.customerId },
          select: { id: true, name: true, email: true, phone: true },
        })
      : null;

  if (input.requester.type === "customer" && !customer) throw new SupportError("UNAUTHORIZED");

  const contactName = (parsed.data.contactName ?? customer?.name ?? "").trim();
  if (!contactName) throw new SupportError("INVALID_INPUT");

  const contactEmail = normalizeEmail(parsed.data.contactEmail) ?? customer?.email ?? null;
  const contactPhone = normalizePhone(parsed.data.contactPhone) ?? customer?.phone ?? null;

  if (!contactEmail && !contactPhone) throw new SupportError("INVALID_INPUT");

  if (parsed.data.orderId) {
    if (!customer) throw new SupportError("ORDER_NOT_OWNED");

    const order = await db.order.findFirst({
      where: { id: parsed.data.orderId, customerId: customer.id, deletedAt: null },
      select: { id: true },
    });
    if (!order) throw new SupportError("ORDER_NOT_OWNED");
  }

  const windowStart = new Date(now.getTime() - SUPPORT_RATE_WINDOW_MS);
  const rateWhere: Prisma.SupportTicketWhereInput = customer
    ? { customerId: customer.id, createdAt: { gte: windowStart } }
    : {
        customerId: null,
        createdAt: { gte: windowStart },
        OR: [
          ...(contactEmail ? [{ contactEmail }] : []),
          ...(contactPhone ? [{ contactPhone }] : []),
        ],
      };

  const recentTickets = await db.supportTicket.count({ where: rateWhere });
  const rateMax = customer ? SUPPORT_CUSTOMER_RATE_MAX : SUPPORT_GUEST_RATE_MAX;
  if (recentTickets >= rateMax) throw new SupportError("RATE_LIMITED");

  const guest = customer ? null : issueGuestAccessToken();

  const ticket = await db.$transaction(async (tx) => {
    const created = await tx.supportTicket.create({
      data: {
        customerId: customer?.id ?? null,
        orderId: parsed.data.orderId ?? null,
        contactName,
        contactEmail,
        contactPhone,
        category: parsed.data.category,
        subject: parsed.data.subject,
        guestTokenHash: guest?.hash ?? null,
        lastMessageAt: now,
      },
    });

    await tx.supportMessage.create({
      data: {
        ticketId: created.id,
        authorType: "CUSTOMER",
        authorCustomerId: customer?.id ?? null,
        body: parsed.data.message,
        isInternal: false,
      },
    });

    return created;
  });

  return {
    ticketId: ticket.id,
    ...(guest ? { guestAccessToken: guest.token } : {}),
  };
}

export async function addSupportMessage(input: {
  ticketId: string;
  author: SupportMessageAuthor;
  body: string;
}): Promise<{ messageId: string }> {
  const parsed = supportMessageSchema.safeParse({
    body: input.body,
    isInternal: input.author.type === "staff" ? (input.author.isInternal ?? false) : false,
  });

  if (!parsed.success) throw new SupportError("INVALID_INPUT");

  const db = getDb();
  const ticket = await db.supportTicket.findUnique({
    where: { id: input.ticketId },
    select: { id: true, status: true, customerId: true, guestTokenHash: true },
  });

  if (!ticket) throw new SupportError("NOT_FOUND");

  let authorType: SupportAuthorType;
  let authorCustomerId: string | null = null;
  let authorAdminId: string | null = null;
  let isInternal = false;

  if (input.author.type === "customer") {
    if (!ticket.customerId || ticket.customerId !== input.author.customerId) {
      throw new SupportError("UNAUTHORIZED");
    }
    authorType = "CUSTOMER";
    authorCustomerId = input.author.customerId;
  } else if (input.author.type === "guest") {
    if (!guestTokenMatches(input.author.token, ticket.guestTokenHash)) {
      throw new SupportError("UNAUTHORIZED");
    }
    authorType = "CUSTOMER";
  } else {
    const admin = await requireActiveAdmin(input.author.adminId);
    authorType = "STAFF";
    authorAdminId = admin.id;
    isInternal = parsed.data.isInternal;
  }

  if (authorType === "CUSTOMER" && !isCustomerMessageStatusAllowed(ticket.status)) {
    throw new SupportError("TICKET_CLOSED");
  }

  let nextStatus = ticket.status;
  if (authorType === "CUSTOMER") {
    nextStatus = statusAfterCustomerMessage(ticket.status);
  } else if (!isInternal) {
    nextStatus = statusAfterStaffMessage(ticket.status);
  }

  const now = new Date();

  const message = await db.$transaction(async (tx) => {
    const created = await tx.supportMessage.create({
      data: {
        ticketId: ticket.id,
        authorType,
        authorCustomerId,
        authorAdminId,
        body: parsed.data.body,
        isInternal,
      },
    });

    await tx.supportTicket.update({
      where: { id: ticket.id },
      data: {
        lastMessageAt: now,
        ...(nextStatus !== ticket.status ? { status: nextStatus } : {}),
      },
    });

    return created;
  });

  return { messageId: message.id };
}

export async function updateSupportTicket(input: UpdateSupportTicketInput): Promise<void> {
  await requireActiveAdmin(input.adminId);

  const parsed = staffSupportUpdateSchema.safeParse({
    status: input.status,
    priority: input.priority,
    assignedToId: input.assignedToId,
  });

  if (!parsed.success) throw new SupportError("INVALID_INPUT");

  const db = getDb();
  const ticket = await db.supportTicket.findUnique({
    where: { id: input.ticketId },
    select: { id: true, status: true, priority: true, assignedToId: true },
  });

  if (!ticket) throw new SupportError("NOT_FOUND");

  let nextStatus = ticket.status;
  if (parsed.data.status && parsed.data.status !== ticket.status) {
    if (!canTransitionSupportStatus(ticket.status, parsed.data.status)) {
      throw new SupportError("INVALID_TRANSITION");
    }
    nextStatus = parsed.data.status;
  }

  let assigneeLabel: string | null = null;
  if (parsed.data.assignedToId) {
    const admin = await db.adminUser.findUnique({
      where: { id: parsed.data.assignedToId },
      select: { id: true, name: true, email: true, isActive: true },
    });

    if (!admin || !admin.isActive) throw new SupportError("INVALID_INPUT");
    assigneeLabel = admin.name ?? admin.email;
  }

  const systemMessages: { body: string; isInternal: boolean }[] = [];

  if (nextStatus !== ticket.status) {
    systemMessages.push({
      body: `Status changed from ${supportStatusLabels[ticket.status]} to ${supportStatusLabels[nextStatus]}.`,
      isInternal: false,
    });
  }

  if (parsed.data.priority && parsed.data.priority !== ticket.priority) {
    systemMessages.push({
      body: `Priority changed from ${supportPriorityLabels[ticket.priority]} to ${supportPriorityLabels[parsed.data.priority]}.`,
      isInternal: true,
    });
  }

  if (parsed.data.assignedToId !== undefined && parsed.data.assignedToId !== ticket.assignedToId) {
    systemMessages.push({
      body: parsed.data.assignedToId ? `Assigned to ${assigneeLabel ?? "staff"}.` : "Unassigned.",
      isInternal: true,
    });
  }

  const now = new Date();

  await db.$transaction(async (tx) => {
    await tx.supportTicket.update({
      where: { id: ticket.id },
      data: {
        status: nextStatus,
        ...(parsed.data.priority ? { priority: parsed.data.priority } : {}),
        ...(parsed.data.assignedToId !== undefined
          ? { assignedToId: parsed.data.assignedToId }
          : {}),
        ...(systemMessages.length > 0 ? { lastMessageAt: now } : {}),
      },
    });

    if (systemMessages.length > 0) {
      await tx.supportMessage.createMany({
        data: systemMessages.map((message) => ({
          ticketId: ticket.id,
          authorType: "SYSTEM" as const,
          body: message.body,
          isInternal: message.isInternal,
        })),
      });
    }
  });
}

export async function getSupportTicketForCustomer(ticketId: string, customerId: string) {
  const ticket = await getDb().supportTicket.findFirst({
    where: { id: ticketId, customerId },
    include: {
      messages: { orderBy: { createdAt: "asc" } },
      order: { select: { id: true, orderNumber: true, status: true } },
    },
  });

  if (!ticket) throw new SupportError("NOT_FOUND");

  return { ...ticket, messages: visibleSupportMessages(ticket.messages, "CUSTOMER") };
}

export async function getSupportTicketForGuest(token: string) {
  const parsed = guestSupportTokenSchema.safeParse(token);
  if (!parsed.success) throw new SupportError("UNAUTHORIZED");

  const ticket = await getDb().supportTicket.findUnique({
    where: { guestTokenHash: hashGuestAccessToken(parsed.data) },
    include: {
      messages: { orderBy: { createdAt: "asc" } },
      order: { select: { id: true, orderNumber: true, status: true } },
    },
  });

  if (!ticket) throw new SupportError("UNAUTHORIZED");

  return { ...ticket, messages: visibleSupportMessages(ticket.messages, "CUSTOMER") };
}

export async function listSupportTicketsForCustomer(customerId: string, limit = 50) {
  return getDb().supportTicket.findMany({
    where: { customerId },
    orderBy: { lastMessageAt: "desc" },
    take: limit,
    select: {
      id: true,
      subject: true,
      category: true,
      status: true,
      lastMessageAt: true,
      createdAt: true,
      order: { select: { orderNumber: true } },
    },
  });
}

export async function getSupportTicketForStaff(ticketId: string, adminId: string) {
  await requireActiveAdmin(adminId);

  const ticket = await getDb().supportTicket.findUnique({
    where: { id: ticketId },
    include: {
      messages: {
        orderBy: { createdAt: "asc" },
        include: {
          authorAdmin: { select: { name: true, email: true } },
          authorCustomer: { select: { name: true } },
        },
      },
      customer: { select: { id: true, name: true, email: true, phone: true } },
      assignedTo: { select: { id: true, name: true, email: true } },
      order: { select: { id: true, orderNumber: true, status: true, placedAt: true } },
    },
  });

  if (!ticket) throw new SupportError("NOT_FOUND");

  return ticket;
}
