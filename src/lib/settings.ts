import { cache } from "react";

import { settingDefinitions, type SettingKey, type SettingValue } from "@/config/settings";
import { getDb } from "@/lib/db";
import { withDbRead } from "@/lib/db-resilience";

const SETTINGS_TTL_MS = 60_000;

type SettingsCacheEntry = { value: unknown; expiresAt: number };

const globalForSettingsCache = globalThis as unknown as {
  __onusriSettingsCache?: Map<string, SettingsCacheEntry>;
};
const settingsCache =
  globalForSettingsCache.__onusriSettingsCache ?? new Map<string, SettingsCacheEntry>();
globalForSettingsCache.__onusriSettingsCache = settingsCache;

export function invalidateSettingsCache(): void {
  settingsCache.clear();
}

const readSettingValue = cache(async (key: SettingKey): Promise<unknown> => {
  const hit = settingsCache.get(key);
  if (hit && hit.expiresAt > Date.now()) return hit.value;

  const row = await withDbRead(
    `setting:${key}`,
    () => getDb().setting.findUnique({ where: { key } }),
    null,
  );
  const value = row?.value ?? null;
  settingsCache.set(key, { value, expiresAt: Date.now() + SETTINGS_TTL_MS });
  return value;
});

/**
 * Read a single setting: DB override → code default, validated by its schema.
 * Reads are deduped per request and shared for up to 60s per instance (D-164);
 * transient DB failures fall back to the code default so public pages survive.
 */
export async function getSetting<K extends SettingKey>(key: K): Promise<SettingValue<K>> {
  const definition = settingDefinitions[key];
  const value = await readSettingValue(key);
  const parsed = definition.schema.safeParse(value);

  return (parsed.success ? parsed.data : definition.defaultValue) as SettingValue<K>;
}

/**
 * Read all settings, applying DB overrides over code defaults.
 */
export async function getSettings(): Promise<{ [K in SettingKey]: SettingValue<K> }> {
  const keys = Object.keys(settingDefinitions) as SettingKey[];
  const rows = await getDb().setting.findMany({ where: { key: { in: keys } } });
  const overrides = new Map(rows.map((row) => [row.key, row.value]));

  const result = {} as { [K in SettingKey]: SettingValue<K> };

  for (const key of keys) {
    const definition = settingDefinitions[key];
    const parsed = definition.schema.safeParse(overrides.get(key));
    (result as Record<string, unknown>)[key] = parsed.success
      ? parsed.data
      : definition.defaultValue;
  }

  return result;
}
