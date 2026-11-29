import type { SupportMessage } from "@prisma/client";

const dateTimeFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export function SupportMessageThread({
  messages,
}: {
  messages: Pick<SupportMessage, "id" | "authorType" | "body" | "createdAt">[];
}) {
  if (messages.length === 0) {
    return <p className="text-sm text-muted">No messages yet.</p>;
  }

  return (
    <ol className="space-y-4">
      {messages.map((message) => {
        const fromCustomer = message.authorType === "CUSTOMER";
        const label =
          message.authorType === "SYSTEM"
            ? "Update"
            : fromCustomer
              ? "You"
              : "Onusri support";

        return (
          <li
            key={message.id}
            className={
              fromCustomer
                ? "ml-auto max-w-[92%] rounded-lg bg-brand/5 p-4 sm:max-w-[85%]"
                : "mr-auto max-w-[92%] rounded-lg border border-border bg-surface p-4 sm:max-w-[85%]"
            }
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
              <span>{label}</span>
              <time dateTime={message.createdAt.toISOString()}>
                {dateTimeFormatter.format(message.createdAt)}
              </time>
            </div>
            <p className="mt-2 whitespace-pre-wrap break-words text-sm text-ink">{message.body}</p>
          </li>
        );
      })}
    </ol>
  );
}
