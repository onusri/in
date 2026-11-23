import type { SettingGroup, SettingPermission } from "@/config/settings";

export type SettingFieldKind = "boolean" | "number" | "paise" | "text" | "date";

export type AdminSettingField = {
  key: string;
  label: string;
  description?: string;
  group: SettingGroup;
  permission: SettingPermission;
  kind: SettingFieldKind;
  value: string | boolean;
  isDefault: boolean;
};

export type AdminSettingGroup = {
  group: SettingGroup;
  title: string;
  fields: AdminSettingField[];
};

export type SettingsFormPayload = Record<string, string | boolean>;

export type SettingAuditRow = {
  id: string;
  key: string;
  label: string;
  actorName: string;
  before: string;
  after: string;
  canRestore: boolean;
  createdAt: Date;
};

export type SaveSettingsResult =
  { ok: true; changed: string[] } | { ok: false; error: string; field?: string };

export type RevertSettingResult = { ok: true } | { ok: false; error: string };
