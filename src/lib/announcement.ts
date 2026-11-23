export function isAnnouncementLive(
  announcement: string,
  endsAt: string,
  now = new Date(),
): boolean {
  if (!announcement.trim()) return false;
  if (!endsAt) return true;

  const end = new Date(`${endsAt}T23:59:59.999+05:30`);
  if (Number.isNaN(end.getTime())) return true;

  return now.getTime() <= end.getTime();
}
