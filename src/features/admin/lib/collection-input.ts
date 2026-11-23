export type CollectionState = "live" | "scheduled" | "ended" | "inactive" | "archived";

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export function parseCollectionDate(
  value: string,
  boundary: "start" | "end",
): { ok: true; date: Date | null } | { ok: false } {
  const trimmed = value.trim();
  if (!trimmed) return { ok: true, date: null };

  const match = DATE_PATTERN.exec(trimmed);
  if (!match) return { ok: false };

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const utcMidnight = Date.UTC(year, month - 1, day);
  const check = new Date(utcMidnight);
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return { ok: false };
  }

  const startMs = utcMidnight - IST_OFFSET_MS;
  return {
    ok: true,
    date: new Date(boundary === "start" ? startMs : startMs + DAY_MS - 1),
  };
}

export function formatCollectionDate(value: Date | null): string {
  if (!value) return "";

  const adjusted = new Date(value.getTime() + IST_OFFSET_MS);
  const year = adjusted.getUTCFullYear();
  const month = String(adjusted.getUTCMonth() + 1).padStart(2, "0");
  const day = String(adjusted.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getCollectionState(
  collection: {
    isActive: boolean;
    startsAt: Date | null;
    endsAt: Date | null;
    deletedAt: Date | null;
  },
  now = new Date(),
): CollectionState {
  if (collection.deletedAt) return "archived";
  if (!collection.isActive) return "inactive";
  if (collection.startsAt && collection.startsAt.getTime() > now.getTime()) return "scheduled";
  if (collection.endsAt && collection.endsAt.getTime() < now.getTime()) return "ended";
  return "live";
}
