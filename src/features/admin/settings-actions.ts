"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { invalidateSettingsCache } from "@/lib/settings";

import { getAdminActor } from "./auth";
import { revertSetting, saveSettings } from "./settings-service";
import type {
  RevertSettingResult,
  SaveSettingsResult,
  SettingsFormPayload,
} from "./settings-types";

const valuesSchema = z.record(
  z.string().min(1).max(80),
  z.union([z.string().max(2000), z.boolean()]),
);

const saveEnvelopeSchema = z.object({ values: valuesSchema });

const revertEnvelopeSchema = z.object({
  auditId: z.string().min(1).max(64),
});

function revalidateSettings() {
  invalidateSettingsCache();
  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");
  revalidatePath("/admin/settings/audit");
  revalidatePath("/sitemap.xml");
}

export async function saveSettingsAction(input: {
  values: SettingsFormPayload;
}): Promise<SaveSettingsResult> {
  const admin = await getAdminActor();
  if (!admin) return { ok: false, error: "UNAUTHORIZED" };

  const parsed = saveEnvelopeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const result = await saveSettings({
    actorId: admin.id,
    role: admin.role,
    values: parsed.data.values,
  });

  if (result.ok && result.changed.length > 0) revalidateSettings();

  return result;
}

export async function revertSettingAction(input: {
  auditId: string;
}): Promise<RevertSettingResult> {
  const admin = await getAdminActor();
  if (!admin || admin.role !== "OWNER") {
    return { ok: false, error: "UNAUTHORIZED" };
  }

  const parsed = revertEnvelopeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const result = await revertSetting({
    auditId: parsed.data.auditId,
    actorId: admin.id,
  });

  if (result.ok) revalidateSettings();

  return result;
}
