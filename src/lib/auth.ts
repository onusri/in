import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

import { verifyOtpChallenge } from "@/features/accounts/otp-service";
import { authenticatePassword } from "@/features/accounts/password-auth";
import { findOrCreateCustomerWithStatus, roleForIdentifier } from "@/features/accounts/service";

const otpSchema = z.object({
  identifier: z.string().trim().min(3),
  code: z.string().trim().min(4),
});

const passwordSchema = z.object({
  identifier: z.string().trim().min(3),
  password: z.string().min(1).max(72),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET,
  trustHost: true,
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      id: "otp",
      name: "One-time code",
      credentials: {
        identifier: { label: "Phone or email", type: "text" },
        code: { label: "One-time code", type: "password" },
      },
      async authorize(raw) {
        const parsed = otpSchema.safeParse(raw);
        if (!parsed.success) return null;

        const valid = await verifyOtpChallenge(parsed.data.identifier, parsed.data.code);
        if (!valid) return null;

        const result = await findOrCreateCustomerWithStatus(parsed.data.identifier);
        if (!result) return null;

        const { customer, created } = result;
        const role = await roleForIdentifier(parsed.data.identifier);

        return {
          id: customer.id,
          name: customer.name,
          email: customer.email ?? null,
          phone: customer.phone ?? null,
          role,
          isNewUser: created,
        };
      },
    }),
    Credentials({
      id: "password",
      name: "Password",
      credentials: {
        identifier: { label: "Phone or email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(raw) {
        const parsed = passwordSchema.safeParse(raw);
        if (!parsed.success) return null;

        const customer = await authenticatePassword(
          parsed.data.identifier,
          parsed.data.password,
        );
        if (!customer) return null;

        const role = await roleForIdentifier(parsed.data.identifier);

        return {
          id: customer.id,
          name: customer.name,
          email: customer.email ?? null,
          phone: customer.phone ?? null,
          role,
          isNewUser: false,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = user.role ?? "CUSTOMER";
        token.phone = user.phone ?? null;
        token.isNewUser = user.isNewUser ?? false;
      }
      return token;
    },
    session({ session, token }) {
      session.user.id = token.sub ?? "";
      session.user.role = token.role ?? "CUSTOMER";
      session.user.phone = token.phone ?? null;
      session.user.isNewUser = token.isNewUser ?? false;
      return session;
    },
  },
});
