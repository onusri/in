import Link from "next/link";
import { redirect } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { FocusNameButton } from "@/features/accounts/components/focus-name-button";
import { ProfileDetailsForm } from "@/features/accounts/components/profile-details-form";
import { requireCustomer } from "@/features/accounts/auth";
import { getCustomerProfile } from "@/features/accounts/queries";

export const metadata = { title: "Personal information" };

export default async function AccountProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ welcome?: string }>;
}) {
  const session = await requireCustomer();
  const profile = await getCustomerProfile(session.user.id);
  if (!profile) redirect("/login");

  const { welcome } = await searchParams;
  const incomplete = !profile.name;

  return (
    <div className="max-w-2xl space-y-5">
      {welcome === "1" && incomplete ? (
        <section className="space-y-3 rounded-lg border border-brand/30 bg-brass-soft/20 p-6">
          <div>
            <p className="text-xs tracking-widest text-muted uppercase">Welcome</p>
            <h2 className="font-display text-2xl text-ink">Add your name</h2>
            <p className="mt-1 text-sm text-muted">Save your name to continue.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <FocusNameButton />
            <Link
              href="/account"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Skip for now
            </Link>
          </div>
        </section>
      ) : null}

      <div className="space-y-1">
        <p className="text-xs tracking-widest text-muted uppercase">My account</p>
        <h1 className="font-display text-h1 text-ink">Personal information</h1>
        <p className="text-sm text-muted">
          Email and phone can&apos;t be changed here — message us and we&apos;ll help.
        </p>
      </div>

      <ProfileDetailsForm
        name={profile.name}
        email={profile.email}
        emailVerified={profile.emailVerified}
        phone={profile.phone}
      />

      <p className="text-sm text-muted">
        Password and sign-in live under{" "}
        <Link href="/account/security" className="font-medium text-accent underline">
          Login &amp; security
        </Link>
        .
      </p>
    </div>
  );
}
