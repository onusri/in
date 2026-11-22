import { settingDefinitions, type SettingKey, type SettingValue } from "@/config/settings";
import { getDb } from "@/lib/db";

/**
 * Read a single setting: DB override → code default, validated by its schema.
 */
export async function getSetting<K extends SettingKey>(key: K): Promise<SettingValue<K>> {
  const definition = settingDefinitions[key];
  const row = await getDb().setting.findUnique({ where: { key } });
  const parsed = definition.schema.safeParse(row?.value);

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
