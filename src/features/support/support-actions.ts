"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { isTransientDbError } from "@/lib/db-resilience";

import {
  createSupportTicketSchema,
  supportMessageSchema,
} from "./support-schema";
import { addSupportMessage, createSupportTicket, SupportError } from "./support-service";

export type SupportFormState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

const invalidContactMessage = "Add an email or phone number so we can identify your ticket.";
const unavailableMessage =
  "Support is temporarily unavailable. Please try again shortly or message us on WhatsApp.";

function mapSupportError(error: unknown): SupportFormState {
  if (isTransientDbError(error)) {
    return { status: "error", message: unavailableMessage };
  }

  if (error instanceof SupportError) {
    switch (error.code) {
      case "INVALID_INPUT":
        return { status: "error", message: "Please check the highlighted fields." };
      case "RATE_LIMITED":
        return {
          status: "error",
          message: "You've sent several requests recently. Please wait a little and try again.",
        };
      case "ORDER_NOT_OWNED":
        return {
          status: "error",
          message: "That order could not be linked to your account.",
          fieldErrors: { orderId: ["Choose one of your orders or leave this blank."] },
        };
      case "TICKET_CLOSED":
        return {
          status: "error",
          message: "This request is closed. Create a new request if you still need help.",
        };
      case "UNAUTHORIZED":
      case "NOT_FOUND":
        return {
          status: "error",
          message: "We couldn't open this request. Check your private link and try again.",
        };
      case "INVALID_TRANSITION":
        return { status: "error", message: "That change isn't available for this request." };
      default:
        return { status: "error", message: "Something went wrong. Please try again." };
    }
  }

  return { status: "error", message: "Something went wrong. Please try again." };
}

export async function createSupportTicketAction(
  _previous: SupportFormState,
  formData: FormData,
): Promise<SupportFormState> {
  const session = await auth();
  const signedIn = Boolean(session?.user?.id);

  const parsed = createSupportTicketSchema.safeParse({
    contactName: String(formData.get("contactName") ?? ""),
    contactEmail: String(formData.get("contactEmail") ?? ""),
    contactPhone: String(formData.get("contactPhone") ?? ""),
    category: String(formData.get("category") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
    orderId: String(formData.get("orderId") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  if (!signedIn) {
    if (!parsed.data.contactName) {
      return {
        status: "error",
        message: "Please check the highlighted fields.",
        fieldErrors: { contactName: ["Enter your name."] },
      };
    }

    if (!parsed.data.contactEmail && !parsed.data.contactPhone) {
      return {
        status: "error",
        message: invalidContactMessage,
        fieldErrors: {
          contactEmail: [invalidContactMessage],
          contactPhone: [invalidContactMessage],
        },
      };
    }
  }

  let destination: string;

  try {
    const result = await createSupportTicket({
      requester: signedIn ? { type: "customer", customerId: session!.user.id! } : { type: "guest" },
      contactName: parsed.data.contactName,
      contactEmail: signedIn ? undefined : parsed.data.contactEmail,
      contactPhone: signedIn ? undefined : parsed.data.contactPhone,
      category: parsed.data.category,
      subject: parsed.data.subject,
      message: parsed.data.message,
      orderId: signedIn ? parsed.data.orderId : undefined,
    });

    destination = result.guestAccessToken
      ? `/support/t/${result.guestAccessToken}?created=1`
      : `/account/support/${result.ticketId}?created=1`;
  } catch (error) {
    return mapSupportError(error);
  }

  revalidatePath("/support");
  revalidatePath("/account/support");
  redirect(destination);
}

export async function replySupportTicketAction(
  _previous: SupportFormState,
  formData: FormData,
): Promise<SupportFormState> {
  const session = await auth();
  const ticketId = String(formData.get("ticketId") ?? "").trim();
  const guestToken = String(formData.get("guestToken") ?? "").trim();

  if (!ticketId && !guestToken) {
    return { status: "error", message: "We couldn't open this request." };
  }

  const parsed = supportMessageSchema.safeParse({
    body: String(formData.get("body") ?? ""),
    isInternal: false,
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await addSupportMessage({
      ticketId,
      author: session?.user?.id
        ? { type: "customer", customerId: session.user.id }
        : { type: "guest", token: guestToken },
      body: parsed.data.body,
    });
  } catch (error) {
    return mapSupportError(error);
  }

  revalidatePath("/account/support");
  if (ticketId) revalidatePath(`/account/support/${ticketId}`);
  if (guestToken) revalidatePath(`/support/t/${guestToken}`);

  return { status: "success", message: "Reply sent." };
}
