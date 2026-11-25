import type { ReactNode } from "react";

export function AuthShell({
  title,
  description,
  children,
}: {
  title: string;
  description: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center gap-6 px-6">
      <div className="space-y-2">
        <p className="font-display text-3xl tracking-[0.12em] text-brand">ONUSRI</p>
        <p className="text-xs tracking-[0.18em] text-muted uppercase">ONUSRI Axomiya Gohona</p>
        <h1 className="text-2xl font-semibold text-ink">{title}</h1>
        <p className="text-sm text-muted">{description}</p>
      </div>

      {children}
    </main>
  );
}
