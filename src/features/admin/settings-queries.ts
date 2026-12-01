import { settingDefinitions, type SettingKey } from "@/config/settings";
import { getDb } from "@/lib/db";

import { formatSettingValue } from "./lib/settings-input";
import type { SettingAuditRow } from "./settings-types";

export async function getSettingOverrides(keys: string[]): Promise<Set<string>> {
  if (keys.length === 0) return new Set();

  const rows = await getDb().setting.findMany({
    where: { key: { in: keys } },
    select: { key: true },
  });

  return new Set(rows.map((row) => row.key));
}

export async function getSettingAuditLog(limit = 100): Promise<SettingAuditRow[]> {
  const rows = await getDb().settingAudit.findMany({
    where: { entity: "setting" },
    orderBy: { createdAt: "desc" },
    take: limit,
  });

  const actorIds = [
    ...new Set(rows.map((row) => row.actorId).filter((id): id is string => Boolean(id))),
  ];
  const [admins, customers] =
    actorIds.length > 0
      ? await Promise.all([
          getDb().adminUser.findMany({
            where: { id: { in: actorIds } },
            select: { id: true, name: true, email: true },
          }),
          getDb().customer.findMany({
            where: { id: { in: actorIds } },
            select: { id: true, name: true, email: true, phone: true },
          }),
        ])
      : [[], []];

  const actorNames = new Map<string, string>();
  for (const actor of customers) {
    actorNames.set(actor.id, actor.name ?? actor.email ?? actor.phone ?? "Admin");
  }
  for (const actor of admins) {
    actorNames.set(actor.id, actor.name ?? actor.email);
  }

  return rows.map((row) => {
    const definition = settingDefinitions[row.entityKey as SettingKey];
    return {
      id: row.id,
      key: row.entityKey,
      label: definition?.label ?? row.entityKey,
      actorName: (row.actorId ? actorNames.get(row.actorId) : null) ?? "Admin",
      before: formatSettingValue(row.entityKey, row.before),
      after: formatSettingValue(row.entityKey, row.after),
      canRestore: Boolean(
        definition &&
        definition.adminEditable !== false &&
        definition.schema.safeParse(row.before).success,
      ),
      createdAt: row.createdAt,
    };
  });
}
