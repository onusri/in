import Link from "next/link";

import {
  settingDefinitions,
  type SettingDefinition,
  type SettingGroup,
  type SettingKey,
} from "@/config/settings";
import { requireAdmin } from "@/features/admin/auth";
import { SettingsForm } from "@/features/admin/components/settings-form";
import { isPaiseSetting, toSettingInputValue } from "@/features/admin/lib/settings-input";
import { getSettingOverrides } from "@/features/admin/settings-queries";
import type {
  AdminSettingField,
  AdminSettingGroup,
  SettingFieldKind,
} from "@/features/admin/settings-types";
import { getSettings } from "@/lib/settings";

const groupOrder: SettingGroup[] = [
  "store",
  "tax",
  "shipping",
  "cod",
  "payments",
  "commerce",
  "content",
  "seo",
  "notifications",
  "system",
];

const groupTitles: Record<SettingGroup, string> = {
  store: "Store",
  tax: "Tax",
  shipping: "Shipping",
  cod: "Cash on delivery",
  payments: "Payments",
  commerce: "Shipping & commerce",
  content: "Content",
  seo: "SEO",
  notifications: "Notifications",
  system: "Announcement & system",
};

function fieldKind(definition: SettingDefinition<unknown>): SettingFieldKind {
  if (typeof definition.defaultValue === "boolean") return "boolean";
  if (isPaiseSetting(definition.key)) return "paise";
  if (typeof definition.defaultValue === "number") return "number";
  if (definition.input === "date") return "date";
  return "text";
}

export default async function AdminSettingsPage() {
  const session = await requireAdmin();
  const settings = await getSettings();

  const visible = (Object.values(settingDefinitions) as SettingDefinition<unknown>[]).filter(
    (definition) => definition.adminEditable !== false,
  );
  const overrides = await getSettingOverrides(visible.map((definition) => definition.key));

  const fields: AdminSettingField[] = visible.map((definition) => ({
    key: definition.key,
    label: definition.label,
    description: definition.description,
    group: definition.group,
    permission: definition.permission,
    kind: fieldKind(definition),
    value: toSettingInputValue(definition.key, settings[definition.key as SettingKey]),
    isDefault: !overrides.has(definition.key),
  }));

  const groups: AdminSettingGroup[] = groupOrder
    .map((group) => ({
      group,
      title: groupTitles[group],
      fields: fields.filter((field) => field.group === group),
    }))
    .filter((group) => group.fields.length > 0);

  const isOwner = session.user.role === "OWNER";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs tracking-widest text-muted uppercase">Configuration</p>
          <h1 className="font-display text-h1 text-ink">Settings</h1>
          <p className="text-sm text-muted">
            Code defaults with database overrides. Changes take effect immediately.
          </p>
        </div>
        {isOwner ? (
          <Link href="/admin/settings/audit" className="text-sm font-medium underline">
            Audit log
          </Link>
        ) : null}
      </div>

      <SettingsForm groups={groups} isOwner={isOwner} />
    </div>
  );
}
