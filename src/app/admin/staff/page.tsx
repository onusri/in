import { Badge } from "@/components/ui/badge";
import { requireOwnerActor } from "@/features/admin/auth";
import { StaffAddForm } from "@/features/admin/components/staff-add-form";
import { StaffRowActions } from "@/features/admin/components/staff-row-actions";
import { listStaffUsers } from "@/features/admin/staff-service";

export const metadata = { title: "Staff" };

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeZone: "Asia/Kolkata",
});

export default async function AdminStaffPage() {
  const { admin } = await requireOwnerActor();
  const staff = await listStaffUsers();
  const activeOwnerIds = staff
    .filter((member) => member.role === "OWNER" && member.isActive)
    .map((member) => member.id);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs tracking-widest text-muted uppercase">Access</p>
        <h1 className="font-display text-h1 text-ink">Staff</h1>
        <p className="text-sm text-muted">
          {staff.length} account{staff.length === 1 ? "" : "s"} · owner-only · no passwords
        </p>
      </div>

      <StaffAddForm />

      <div className="overflow-x-auto rounded-lg border border-border bg-surface">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Staff accounts</caption>
          <thead>
            <tr className="border-b border-border text-xs tracking-wide text-muted uppercase">
              <th scope="col" className="p-3">
                Name
              </th>
              <th scope="col" className="p-3">
                Email
              </th>
              <th scope="col" className="p-3">
                Role
              </th>
              <th scope="col" className="p-3">
                Status
              </th>
              <th scope="col" className="p-3">
                Added
              </th>
              <th scope="col" className="p-3">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {staff.map((member) => {
              const isSelf = member.id === admin.id;
              const isLastActiveOwner =
                member.role === "OWNER" && member.isActive && activeOwnerIds.length === 1;

              return (
                <tr key={member.id} className="border-b border-border/60">
                  <td className="p-3">
                    <span className="flex flex-wrap items-center gap-2">
                      {member.name ?? "—"}
                      {isSelf ? <Badge variant="new">You</Badge> : null}
                    </span>
                  </td>
                  <td className="p-3 break-all">{member.email}</td>
                  <td className="p-3">{member.role === "OWNER" ? "Owner" : "Staff"}</td>
                  <td className="p-3">
                    <Badge variant={member.isActive ? "success" : "neutral"}>
                      {member.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </td>
                  <td className="p-3 text-muted tabular-nums">
                    {dateFormatter.format(member.createdAt)}
                  </td>
                  <td className="p-3">
                    <StaffRowActions
                      id={member.id}
                      email={member.email}
                      role={member.role}
                      isActive={member.isActive}
                      isSelf={isSelf}
                      isLastActiveOwner={isLastActiveOwner}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="text-sm text-muted">
        Deactivating an account revokes admin access immediately. Customer accounts are separate; a
        staff member signs in with their email and a one-time code.
      </p>
    </div>
  );
}
