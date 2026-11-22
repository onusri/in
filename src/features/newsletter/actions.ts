"use server";

import { subscribeToNewsletter } from "./service";
import type { NewsletterFormState } from "./types";

const successMessage = "You're on the list. Look out for our next note.";
const genericError = "Something went wrong. Please try again.";

export async function subscribeAction(
  _previous: NewsletterFormState,
  formData: FormData,
): Promise<NewsletterFormState> {
  if (String(formData.get("website") ?? "").trim()) {
    return { status: "success", message: successMessage };
  }

  const email = String(formData.get("email") ?? "");

  try {
    const result = await subscribeToNewsletter(email);

    if (result.ok) return { status: "success", message: successMessage };
    if (result.reason === "INVALID") {
      return { status: "error", message: "Enter a valid email address." };
    }
    if (result.reason === "RATE_LIMIT") {
      return {
        status: "error",
        message: "Too many attempts. Please try again in a little while.",
      };
    }

    return { status: "error", message: genericError };
  } catch {
    console.error("Newsletter subscription failed.");
    return { status: "error", message: genericError };
  }
}
