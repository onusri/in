import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

import { findOrCreateCustomer, roleForIdentifier } from "@/features/accounts/service";

const credentialsSchema = z.object({
  identifier: z.string().trim().min(3),
  code: z.string().trim().min(4),
});

const devOtp = process.env.DEV_OTP_CODE ?? "000000";

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET,
  trustHost: true,
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      name: "OTP",
      credentials: {
        identifier: { label: "Phone or email", type: "text" },
        code: { label: "One-time code", type: "password" },
      },
      async authorize(raw) {
        const parsed = credentialsSchema.safeParse(raw);
        if (!parsed.success) return null;

        // DEV-ONLY scaffold. Production requires real MSG91/email OTP verification (D-026).
        if (process.env.NODE_ENV === "production" || parsed.data.code !== devOtp) {
          return null;
        }

        const customer = await findOrCreateCustomer(parsed.data.identifier);
        if (!customer) return null;

        const role = await roleForIdentifier(parsed.data.identifier);

        return {
          id: customer.id,
          name: customer.name ?? customer.email ?? customer.phone ?? "Customer",
          email: customer.email ?? null,
          phone: customer.phone ?? null,
          role,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = user.role ?? "CUSTOMER";
        token.phone = user.phone ?? null;
      }
      return token;
    },
    session({ session, token }) {
      session.user.id = token.sub ?? "";
      session.user.role = token.role ?? "CUSTOMER";
      session.user.phone = token.phone ?? null;
      return session;
    },
  },
});
