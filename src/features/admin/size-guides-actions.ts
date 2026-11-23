"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { auth } from "@/lib/auth";

import { isAdminRole } from "./auth";
import { sizeGuideInputSchema } from "./size-guides-schema";
import { deleteSizeGuide, saveSizeGuide } from "./size-guides-service";
import type { AdminSizeGuideFormPayload } from "./size-guide-types";

const saveEnvelopeSchema = z.object({
  id: z.string().max(64).optional(),
  values: sizeGuideInputSchema,
});

const idEnvelopeSchema = z.object({
  id: z.string().min(1).max(64),
});

export type SaveSizeGuideActionResult =
  { ok: true; sizeGuideId: string } | { ok: false; error: string };

export type SizeGuideActionResult = { ok: true } | { ok: false; error: string };

async function isAuthorized(): Promise<boolean> {
  const session = await auth();
  return Boolean(session?.user && isAdminRole(session.user.role));
}

function revalidateSizeGuides(sizeGuideId?: string) {
  revalidatePath("/", "layout");
  revalidatePath("/admin/size-guides");
  if (sizeGuideId) revalidatePath(`/admin/size-guides/${sizeGuideId}`);
}

export async function saveSizeGuideAction(input: {
  id?: string;
  values: AdminSizeGuideFormPayload;
}): Promise<SaveSizeGuideActionResult> {
  if (!(await isAuthorized())) return { ok: false, error: "UNAUTHORIZED" };

  const parsed = saveEnvelopeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const result = await saveSizeGuide({
    id: parsed.data.id,
    input: parsed.data.values,
  });

  if (result.ok) revalidateSizeGuides(result.sizeGuideId);

  return result;
}

export async function deleteSizeGuideAction(input: { id: string }): Promise<SizeGuideActionResult> {
  if (!(await isAuthorized())) return { ok: false, error: "UNAUTHORIZED" };

  const parsed = idEnvelopeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const result = await deleteSizeGuide(parsed.data.id);
  if (result.ok) revalidateSizeGuides(parsed.data.id);

  return result;
}
