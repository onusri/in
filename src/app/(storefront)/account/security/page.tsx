import { PasswordForm } from "@/features/accounts/components/password-form";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { requireCustomer } from "@/features/accounts/auth";
import { getCustomerProfile } from "@/features/accounts/queries";

export const metadata = { title: "Login & security" };

export default async function AccountSecurityPage() {
  const session = await requireCustomer();
  const profile = await getCustomerProfile(session.user.id);

  return (
    <div className="max-w-2xl space-y-6">
      <div className="space-y-1">
        <p className="text-xs tracking-widest text-muted uppercase">Preferences</p>
        <h1 className="font-display text-h1 text-ink">Login &amp; security</h1>
        <p className="text-sm text-muted">
          How you sign in, and how your account stays protected.
        </p>
      </div>

      <PasswordForm hasPassword={profile?.hasPassword ?? false} />

      <section className="space-y-3 rounded-lg border border-border bg-surface p-6">
        <h2 className="font-display text-xl text-ink">How sign-in works</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted">
          <li>
            A one-time code to your phone or email signs you in — no code is ever
            reused, and it expires within minutes.
          </li>
          <li>
            A password is optional. If you add one, one-time codes keep working
            as a fallback.
          </li>
          <li>We never show your password or codes to anyone, including you.</li>
        </ul>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface p-6">
        <div>
          <h2 className="font-display text-xl text-ink">Sign out everywhere</h2>
          <p className="mt-1 text-sm text-muted">
            End this session and return to the storefront.
          </p>
        </div>
        <SignOutButton />
      </section>
    </div>
  );
}
