export type SupportAudience = "STAFF" | "CUSTOMER";

export function visibleSupportMessages<T extends { isInternal: boolean }>(
  messages: T[],
  audience: SupportAudience,
): T[] {
  if (audience === "STAFF") return messages;
  return messages.filter((message) => !message.isInternal);
}
