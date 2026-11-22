import { redirect } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { auth } from "@/lib/auth";

export default async function AdminPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  if (session.user.role !== "OWNER" && session.user.role !== "STAFF") redirect("/account");

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-16">
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-sm text-muted">Onusri back-office</p>
          <h1 className="text-2xl font-semibold text-ink">Admin foundation</h1>
          <Badge variant="success">{session.user.role}</Badge>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Phase 4 will build this out</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted">
            <p>Products, inventory, orders, settings, and audit will appear here.</p>
            <p>
              Access is server-checked: only <span className="font-mono">OWNER</span> or{" "}
              <span className="font-mono">STAFF</span> can view this page.
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
