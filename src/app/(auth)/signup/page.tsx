import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Create account" };

export default function SignUpPage() {
  // OTP-first: sign-up and sign-in share one flow.
  redirect("/login");
}
