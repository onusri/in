import { requireCustomer } from "@/features/accounts/auth";

export const metadata = { title: "Profile" };

export default async function AccountProfilePage() {
  const session = await requireCustomer();

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <p className="text-xs tracking-widest text-muted uppercase">Details</p>
        <h2 className="font-display text-2xl text-ink">Profile</h2>
      </div>

      <div className="space-y-4 rounded-lg border border-border bg-surface p-6 text-sm">
        <Field label="Name" value={session.user.name ?? "—"} />
        <Field label="Email" value={session.user.email ?? "—"} />
        <Field label="Phone" value={session.user.phone ?? "—"} />
        <Field label="Role" value={session.user.role ?? "CUSTOMER"} />
      </div>

      <p className="text-sm text-muted">
        Profile editing and saved addresses will be added in a later part. Contact us if any of these
        details need to change.
      </p>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border/60 pb-3 last:border-0 last:pb-0">
      <span className="text-muted">{label}</span>
      <span className="text-ink">{value}</span>
    </div>
  );
}
