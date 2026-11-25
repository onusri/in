"use server";

import { revalidatePath } from "next/cache";

import { auth } from "@/lib/auth";

import { hashPassword } from "./lib/password";
import { nameSchema, passwordPairSchema } from "./profile-schema";
import { verifyCurrentPassword } from "./password-auth";
import { getCustomerProfile } from "./queries";
import { setCustomerName, setCustomerPasswordHash } from "./service";

export type ProfileFormState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

const errorMessages: Record<string, string> = {
  UNAUTHORIZED: "Please sign in.",
  ACTION_FAILED: "Something went wrong. Please try again.",
};

function fieldErrors(error: {
  flatten: () => { fieldErrors: Record<string, string[] | undefined> };
}) {
  return error.flatten().fieldErrors;
}

export async function saveProfileNameAction(
  _previous: ProfileFormState,
  formData: FormData,
): Promise<ProfileFormState> {
  const session = await auth();
  if (!session?.user?.id) return { status: "error", message: errorMessages.UNAUTHORIZED };

  const parsed = nameSchema.safeParse(String(formData.get("name") ?? ""));
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: { name: parsed.error.flatten().formErrors },
    };
  }

  try {
    await setCustomerName(session.user.id, parsed.data);
  } catch {
    return { status: "error", message: errorMessages.ACTION_FAILED };
  }

  revalidatePath("/account");
  revalidatePath("/account/profile");
  revalidatePath("/checkout");
  return { status: "success", message: "Profile updated." };
}

export async function saveCheckoutNameAction(
  _previous: ProfileFormState,
  formData: FormData,
): Promise<ProfileFormState> {
  const session = await auth();
  if (!session?.user?.id) return { status: "error", message: errorMessages.UNAUTHORIZED };

  const parsed = nameSchema.safeParse(String(formData.get("name") ?? ""));
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: { name: parsed.error.flatten().formErrors },
    };
  }

  try {
    await setCustomerName(session.user.id, parsed.data);
  } catch {
    return { status: "error", message: errorMessages.ACTION_FAILED };
  }

  revalidatePath("/checkout");
  revalidatePath("/account");
  revalidatePath("/account/profile");
  return { status: "success", message: "Your name is saved." };
}

export async function savePasswordAction(
  _previous: ProfileFormState,
  formData: FormData,
): Promise<ProfileFormState> {
  const session = await auth();
  if (!session?.user?.id) return { status: "error", message: errorMessages.UNAUTHORIZED };

  const profile = await getCustomerProfile(session.user.id);
  if (!profile) return { status: "error", message: errorMessages.UNAUTHORIZED };

  const parsed = passwordPairSchema.safeParse({
    password: String(formData.get("password") ?? ""),
    confirmPassword: String(formData.get("confirmPassword") ?? ""),
  });
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: fieldErrors(parsed.error),
    };
  }

  if (profile.hasPassword) {
    const currentPassword = String(formData.get("currentPassword") ?? "");
    if (!currentPassword) {
      return {
        status: "error",
        message: "Please check the highlighted fields.",
        fieldErrors: { currentPassword: ["Enter your current password."] },
      };
    }

    const currentIsValid = await verifyCurrentPassword(session.user.id, currentPassword);
    if (!currentIsValid) {
      return {
        status: "error",
        message: "Please check the highlighted fields.",
        fieldErrors: { currentPassword: ["Current password is incorrect."] },
      };
    }
  }

  try {
    const passwordHash = await hashPassword(parsed.data.password);
    await setCustomerPasswordHash(session.user.id, passwordHash);
  } catch {
    return { status: "error", message: errorMessages.ACTION_FAILED };
  }

  revalidatePath("/account/profile");
  return {
    status: "success",
    message: profile.hasPassword ? "Password updated." : "Password added. You can use it next time.",
  };
}
