"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { invalidateSettingsCache } from "@/lib/settings";

import { isAdminRole } from "./auth";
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
  const session = await auth();
  if (!session?.user || !isAdminRole(session.user.role)) {
    return { ok: false, error: "UNAUTHORIZED" };
  }
  const actorId = session.user.id;
  if (!actorId) return { ok: false, error: "UNAUTHORIZED" };

  const parsed = saveEnvelopeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const result = await saveSettings({
    actorId,
    role: session.user.role as "OWNER" | "STAFF",
    values: parsed.data.values,
  });

  if (result.ok && result.changed.length > 0) revalidateSettings();

  return result;
}

export async function revertSettingAction(input: {
  auditId: string;
}): Promise<RevertSettingResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "OWNER") {
    return { ok: false, error: "UNAUTHORIZED" };
  }
  const actorId = session.user.id;
  if (!actorId) return { ok: false, error: "UNAUTHORIZED" };

  const parsed = revertEnvelopeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const result = await revertSetting({
    auditId: parsed.data.auditId,
    actorId,
  });

  if (result.ok) revalidateSettings();

  return result;
}
