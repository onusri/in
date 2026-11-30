import type { Prisma } from "@/generated/prisma/client";

import { settingDefinitions, type SettingDefinition, type SettingKey } from "@/config/settings";
import { getDb } from "@/lib/db";
import { getSettings } from "@/lib/settings";

import { isPaiseSetting, parsePaiseInput } from "./lib/settings-input";
import type { RevertSettingResult, SaveSettingsResult } from "./settings-types";

type AdminRole = "OWNER" | "STAFF";

function parseValue(definition: SettingDefinition<unknown>, raw: string | boolean): unknown | null {
  if (typeof definition.defaultValue === "boolean") {
    return typeof raw === "boolean" ? raw : null;
  }
  if (typeof raw !== "string") return null;

  if (isPaiseSetting(definition.key)) {
    return parsePaiseInput(raw);
  }

  if (typeof definition.defaultValue === "number") {
    const normalized = raw.trim();
    if (!normalized) return null;
    const value = Number(normalized);
    return Number.isFinite(value) ? value : null;
  }

  return raw;
}

function sameValue(a: unknown, b: unknown): boolean {
  return a === b;
}

export async function saveSettings({
  actorId,
  role,
  values,
}: {
  actorId: string;
  role: AdminRole;
  values: Record<string, string | boolean>;
}): Promise<SaveSettingsResult> {
  const current = await getSettings();
  const changes: Array<{
    key: SettingKey;
    definition: SettingDefinition<unknown>;
    before: unknown;
    after: unknown;
  }> = [];

  for (const [key, raw] of Object.entries(values)) {
    const definition = settingDefinitions[key as SettingKey] as
      SettingDefinition<unknown> | undefined;

    if (!definition || definition.adminEditable === false) {
      return { ok: false, error: "INVALID_INPUT", field: key };
    }

    const parsedValue = parseValue(definition, raw);
    if (parsedValue === null) {
      return { ok: false, error: "INVALID_SETTING", field: key };
    }

    const result = definition.schema.safeParse(parsedValue);
    if (!result.success) {
      return { ok: false, error: "INVALID_SETTING", field: key };
    }

    const before = current[key as SettingKey];
    if (sameValue(before, result.data)) continue;

    if (role !== "OWNER" && definition.permission !== "staff") {
      return { ok: false, error: "FORBIDDEN", field: key };
    }

    changes.push({ key: key as SettingKey, definition, before, after: result.data });
  }

  if (changes.length === 0) return { ok: true, changed: [] };

  const db = getDb();
  await db.$transaction(async (tx) => {
    for (const change of changes) {
      const value = change.after as Prisma.InputJsonValue;

      await tx.setting.upsert({
        where: { key: change.key },
        update: {
          value,
          group: change.definition.group,
          type: typeof change.after,
          isPublic: change.definition.isPublic ?? false,
          updatedBy: actorId,
        },
        create: {
          key: change.key,
          value,
          group: change.definition.group,
          type: typeof change.after,
          isPublic: change.definition.isPublic ?? false,
          updatedBy: actorId,
        },
      });

      await tx.settingAudit.create({
        data: {
          entity: "setting",
          entityKey: change.key,
          actorId,
          before: change.before as Prisma.InputJsonValue,
          after: value,
        },
      });
    }
  });

  return { ok: true, changed: changes.map((change) => change.key) };
}

export async function revertSetting({
  auditId,
  actorId,
}: {
  auditId: string;
  actorId: string;
}): Promise<RevertSettingResult> {
  const db = getDb();
  const audit = await db.settingAudit.findUnique({
    where: { id: auditId },
    select: { entity: true, entityKey: true, before: true },
  });

  if (!audit || audit.entity !== "setting") {
    return { ok: false, error: "AUDIT_NOT_FOUND" };
  }

  const definition = settingDefinitions[audit.entityKey as SettingKey] as
    SettingDefinition<unknown> | undefined;
  if (!definition || definition.adminEditable === false) {
    return { ok: false, error: "INVALID_SETTING" };
  }

  const parsed = definition.schema.safeParse(audit.before);
  if (!parsed.success) return { ok: false, error: "INVALID_SETTING" };

  const current = await getSettings();
  const before = current[audit.entityKey as SettingKey];
  if (sameValue(before, parsed.data)) return { ok: true };

  await db.$transaction(async (tx) => {
    const value = parsed.data as Prisma.InputJsonValue;

    await tx.setting.upsert({
      where: { key: audit.entityKey },
      update: {
        value,
        group: definition.group,
        type: typeof parsed.data,
        isPublic: definition.isPublic ?? false,
        updatedBy: actorId,
      },
      create: {
        key: audit.entityKey,
        value,
        group: definition.group,
        type: typeof parsed.data,
        isPublic: definition.isPublic ?? false,
        updatedBy: actorId,
      },
    });

    await tx.settingAudit.create({
      data: {
        entity: "setting",
        entityKey: audit.entityKey,
        actorId,
        before: before as Prisma.InputJsonValue,
        after: value,
      },
    });
  });

  return { ok: true };
}
