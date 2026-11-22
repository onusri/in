import type { DefaultSession } from "next-auth";

type AppRole = "OWNER" | "STAFF" | "CUSTOMER";

declare module "next-auth" {
  interface User {
    role?: AppRole;
    phone?: string | null;
  }

  interface Session {
    user: {
      id?: string;
      role?: AppRole;
      phone?: string | null;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: AppRole;
    phone?: string | null;
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    role?: AppRole;
    phone?: string | null;
  }
}
