import type { DefaultSession } from "next-auth";

type AppRole = "OWNER" | "STAFF" | "CUSTOMER";

declare module "next-auth" {
  interface User {
    role?: AppRole;
    phone?: string | null;
    isNewUser?: boolean;
  }

  interface Session {
    user: {
      id?: string;
      role?: AppRole;
      phone?: string | null;
      isNewUser?: boolean;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: AppRole;
    phone?: string | null;
    isNewUser?: boolean;
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    role?: AppRole;
    phone?: string | null;
    isNewUser?: boolean;
  }
}
