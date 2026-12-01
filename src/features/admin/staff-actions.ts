"use server";

import { revalidatePath } from "next/cache";

import { getAdminActor } from "./auth";
import { createStaffUser, updateStaffUser } from "./staff-service";
import { staffCreateSchema, staffUpdateSchema } from "./staff-schema";

export type StaffActionState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

const unauthorizedMessage = "Only the owner can manage staff accounts.";
const genericErrorMessage = "Could not save the staff account. Please try again.";

async function requireOwnerActor() {
  const admin = await getAdminActor();
  return admin?.role === "OWNER" ? admin : null;
}

export async function createStaffUserAction(
  _previous: StaffActionState,
  formData: FormData,
): Promise<StaffActionState> {
  const owner = await requireOwnerActor();
  if (!owner) return { status: "error", message: unauthorizedMessage };

  const parsed = staffCreateSchema.safeParse({
    email: String(formData.get("email") ?? ""),
    name: String(formData.get("name") ?? ""),
    role: String(formData.get("role") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await createStaffUser(parsed.data);
    if (!result.ok) {
      return {
        status: "error",
        message: "This email already has a staff account.",
        fieldErrors: { email: ["Use a different email or edit the existing account."] },
      };
    }
  } catch {
    return { status: "error", message: genericErrorMessage };
  }

  revalidatePath("/admin/staff");

  return {
    status: "success",
    message: `${parsed.data.email} can now sign in with a one-time code.`,
  };
}

export async function updateStaffUserAction(
  _previous: StaffActionState,
  formData: FormData,
): Promise<StaffActionState> {
  const owner = await requireOwnerActor();
  if (!owner) return { status: "error", message: unauthorizedMessage };

  const roleRaw = String(formData.get("role") ?? "").trim();
  const activeRaw = String(formData.get("isActive") ?? "").trim();

  const parsed = staffUpdateSchema.safeParse({
    id: String(formData.get("id") ?? ""),
    ...(roleRaw ? { role: roleRaw } : {}),
    ...(activeRaw ? { isActive: activeRaw === "true" } : {}),
  });

  if (!parsed.success) {
    return { status: "error", message: "Choose at least one change." };
  }

  try {
    const result = await updateStaffUser({
      id: parsed.data.id,
      actorId: owner.id,
      role: parsed.data.role,
      isActive: parsed.data.isActive,
    });

    if (!result.ok) {
      switch (result.error) {
        case "NOT_FOUND":
          return { status: "error", message: "That staff account no longer exists." };
        case "SELF_CHANGE":
          return {
            status: "error",
            message: "You can't change your own role or deactivate yourself.",
          };
        case "LAST_OWNER":
          return { status: "error", message: "Keep at least one active owner." };
      }
    }
  } catch {
    return { status: "error", message: genericErrorMessage };
  }

  revalidatePath("/admin/staff");

  return { status: "success", message: "Staff account updated." };
}
