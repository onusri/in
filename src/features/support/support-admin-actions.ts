"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { getAdminActor } from "@/features/admin/auth";
import { isTransientDbError } from "@/lib/db-resilience";

import { staffSupportUpdateSchema, supportMessageSchema } from "./support-schema";
import { addSupportMessage, SupportError, updateSupportTicket } from "./support-service";

export type AdminSupportActionState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

const ticketIdSchema = z.string().trim().min(1).max(64);

const unauthorizedMessage = "You don't have permission to update support tickets.";
const unavailableMessage = "Support is temporarily unavailable. Please try again shortly.";

async function requireStaffActor() {
  return getAdminActor();
}

function mapSupportError(error: unknown): AdminSupportActionState {
  if (isTransientDbError(error)) {
    return { status: "error", message: unavailableMessage };
  }

  if (error instanceof SupportError) {
    switch (error.code) {
      case "UNAUTHORIZED":
        return { status: "error", message: unauthorizedMessage };
      case "NOT_FOUND":
        return { status: "error", message: "This ticket no longer exists." };
      case "INVALID_TRANSITION":
        return { status: "error", message: "That status change isn't allowed." };
      case "INVALID_INPUT":
        return { status: "error", message: "Check the selected values and try again." };
      case "TICKET_CLOSED":
        return { status: "error", message: "This ticket is closed." };
      default:
        return { status: "error", message: "Could not update the ticket. Please try again." };
    }
  }

  return { status: "error", message: "Could not update the ticket. Please try again." };
}

export async function replyToSupportTicketAsStaff(
  _previous: AdminSupportActionState,
  formData: FormData,
): Promise<AdminSupportActionState> {
  const admin = await requireStaffActor();
  if (!admin) return { status: "error", message: unauthorizedMessage };

  const parsedTicket = ticketIdSchema.safeParse(formData.get("ticketId"));
  const parsedMessage = supportMessageSchema.safeParse({
    body: String(formData.get("body") ?? ""),
    isInternal: formData.get("isInternal") === "on",
  });

  if (!parsedTicket.success || !parsedMessage.success) {
    return {
      status: "error",
      message: "Please check the reply.",
      fieldErrors: parsedMessage.success ? undefined : parsedMessage.error.flatten().fieldErrors,
    };
  }

  try {
    await addSupportMessage({
      ticketId: parsedTicket.data,
      author: {
        type: "staff",
        adminId: admin.id,
        isInternal: parsedMessage.data.isInternal,
      },
      body: parsedMessage.data.body,
    });
  } catch (error) {
    return mapSupportError(error);
  }

  revalidatePath("/admin/support");
  revalidatePath(`/admin/support/${parsedTicket.data}`);

  return {
    status: "success",
    message: parsedMessage.data.isInternal ? "Internal note added." : "Reply sent.",
  };
}

export async function updateSupportTicketAsStaff(
  _previous: AdminSupportActionState,
  formData: FormData,
): Promise<AdminSupportActionState> {
  const admin = await requireStaffActor();
  if (!admin) return { status: "error", message: unauthorizedMessage };

  const parsedTicket = ticketIdSchema.safeParse(formData.get("ticketId"));
  if (!parsedTicket.success) {
    return { status: "error", message: "This ticket no longer exists." };
  }

  const assignedRaw = String(formData.get("assignedToId") ?? "");
  const statusRaw = String(formData.get("status") ?? "");
  const priorityRaw = String(formData.get("priority") ?? "");

  const parsed = staffSupportUpdateSchema.safeParse({
    status: statusRaw || undefined,
    priority: priorityRaw || undefined,
    assignedToId: assignedRaw === "" ? null : assignedRaw,
  });

  if (!parsed.success) {
    return { status: "error", message: "Check the selected values and try again." };
  }

  try {
    await updateSupportTicket({
      ticketId: parsedTicket.data,
      adminId: admin.id,
      status: parsed.data.status,
      priority: parsed.data.priority,
      assignedToId: parsed.data.assignedToId,
    });
  } catch (error) {
    return mapSupportError(error);
  }

  revalidatePath("/admin/support");
  revalidatePath(`/admin/support/${parsedTicket.data}`);

  return { status: "success", message: "Ticket updated." };
}
