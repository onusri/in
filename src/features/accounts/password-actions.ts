"use server";

import { hashPassword } from "./lib/password";
import { verifyOtpChallenge } from "./otp-service";
import { resetPasswordSchema } from "./profile-schema";
import { findCustomerByIdentifier, setCustomerPasswordHash } from "./service";

export type ResetPasswordState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export async function resetPasswordAction(
  _previous: ResetPasswordState,
  formData: FormData,
): Promise<ResetPasswordState> {
  const parsed = resetPasswordSchema.safeParse({
    identifier: String(formData.get("identifier") ?? ""),
    code: String(formData.get("code") ?? ""),
    password: String(formData.get("password") ?? ""),
    confirmPassword: String(formData.get("confirmPassword") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const valid = await verifyOtpChallenge(parsed.data.identifier, parsed.data.code);
  if (!valid) {
    return {
      status: "error",
      message: "That code didn't work. Please try again.",
      fieldErrors: { code: ["That code didn't work."] },
    };
  }

  const customer = await findCustomerByIdentifier(parsed.data.identifier);
  const passwordHash = await hashPassword(parsed.data.password);

  if (customer) {
    await setCustomerPasswordHash(customer.id, passwordHash);
  }

  return {
    status: "success",
    message: "If that account exists, your password has been updated. You can now sign in.",
  };
}
