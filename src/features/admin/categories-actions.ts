"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { auth } from "@/lib/auth";

import { isAdminRole } from "./auth";
import { categoryInputSchema } from "./categories-schema";
import { archiveCategory, restoreCategory, saveCategory } from "./categories-service";
import type { AdminCategoryFormPayload } from "./category-types";

const saveEnvelopeSchema = z.object({
  id: z.string().max(64).optional(),
  values: categoryInputSchema,
});

const idEnvelopeSchema = z.object({
  id: z.string().min(1).max(64),
});

export type SaveCategoryActionResult =
  { ok: true; categoryId: string; slug: string } | { ok: false; error: string };

export type CategoryActionResult = { ok: true } | { ok: false; error: string };

async function isAuthorized(): Promise<boolean> {
  const session = await auth();
  return Boolean(session?.user && isAdminRole(session.user.role));
}

function revalidateCategories(categoryId?: string) {
  revalidatePath("/", "layout");
  revalidatePath("/admin/categories");
  if (categoryId) revalidatePath(`/admin/categories/${categoryId}`);
  revalidatePath("/sitemap.xml");
}

export async function saveCategoryAction(input: {
  id?: string;
  values: AdminCategoryFormPayload;
}): Promise<SaveCategoryActionResult> {
  if (!(await isAuthorized())) return { ok: false, error: "UNAUTHORIZED" };

  const parsed = saveEnvelopeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const result = await saveCategory({
    id: parsed.data.id,
    input: parsed.data.values,
  });

  if (result.ok) revalidateCategories(result.categoryId);

  return result;
}

export async function archiveCategoryAction(input: { id: string }): Promise<CategoryActionResult> {
  if (!(await isAuthorized())) return { ok: false, error: "UNAUTHORIZED" };

  const parsed = idEnvelopeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const result = await archiveCategory(parsed.data.id);
  if (result.ok) revalidateCategories(parsed.data.id);

  return result;
}

export async function restoreCategoryAction(input: { id: string }): Promise<CategoryActionResult> {
  if (!(await isAuthorized())) return { ok: false, error: "UNAUTHORIZED" };

  const parsed = idEnvelopeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const result = await restoreCategory(parsed.data.id);
  if (result.ok) revalidateCategories(parsed.data.id);

  return result;
}
