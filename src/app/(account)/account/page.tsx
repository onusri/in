import Link from "next/link";
import { redirect } from "next/navigation";

import { SignOutButton } from "@/components/auth/sign-out-button";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { auth } from "@/lib/auth";

export default async function AccountPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <div className="space-y-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm text-muted">Signed in as</p>
            <h1 className="text-2xl font-semibold text-ink">
              {session.user.name ?? session.user.email ?? session.user.phone ?? "Customer"}
            </h1>
            <Badge variant="neutral">{session.user.role ?? "CUSTOMER"}</Badge>
          </div>
          <SignOutButton />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Account foundation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted">
            <p>
              Orders, wishlist, addresses, and tracking will live here in Phase 4. Authentication is
              now working with a development OTP.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/" className={buttonVariants({ variant: "secondary", size: "sm" })}>
                Home
              </Link>
              <Link href="/admin" className={buttonVariants({ variant: "ghost", size: "sm" })}>
                Admin
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
