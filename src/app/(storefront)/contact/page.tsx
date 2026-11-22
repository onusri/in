export const metadata = {
  title: "Contact",
  description: "Contact Onusri for orders, sizing, and bespoke requests.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="space-y-3">
        <p className="text-xs tracking-[0.22em] text-muted uppercase">Contact</p>
        <h1 className="font-display text-3xl text-ink sm:text-4xl">We&apos;re here to help.</h1>
        <p className="text-muted">
          Questions about a piece, sizing, delivery, or a bespoke idea? Write to us and we&apos;ll
          reply within two business days.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface p-6">
          <p className="text-xs tracking-widest text-muted uppercase">Email</p>
          <p className="mt-2 text-ink">Contact details will be confirmed before launch.</p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6">
          <p className="text-xs tracking-widest text-muted uppercase">Phone / WhatsApp</p>
          <p className="mt-2 text-ink">Contact details will be confirmed before launch.</p>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-border bg-brass-soft/20 p-6 text-sm text-muted">
        A contact form, WhatsApp link, and business hours will be added with the client&apos;s final
        details. For now, this page is a layout placeholder.
      </div>
    </div>
  );
}
