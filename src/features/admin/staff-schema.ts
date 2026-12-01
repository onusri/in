import { z } from "zod";

const staffEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email("Enter a valid email address.")
  .max(254, "Email address is too long.");

const staffNameSchema = z.string().trim().max(80, "Use 80 characters or fewer.");

const emptyToUndefined = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? undefined : value;

export const staffRoleSchema = z.enum(["OWNER", "STAFF"]);

export const staffCreateSchema = z.object({
  email: staffEmailSchema,
  name: z.preprocess(emptyToUndefined, staffNameSchema.optional()),
  role: staffRoleSchema,
});

export const staffUpdateSchema = z
  .object({
    id: z.string().trim().min(1).max(64),
    role: staffRoleSchema.optional(),
    isActive: z.boolean().optional(),
  })
  .refine((value) => value.role !== undefined || value.isActive !== undefined, {
    message: "Choose at least one change.",
  });

export type StaffRole = z.infer<typeof staffRoleSchema>;
export type StaffCreateValues = z.infer<typeof staffCreateSchema>;
