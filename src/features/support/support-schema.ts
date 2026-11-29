import { z } from "zod";

export const supportCategorySchema = z.enum([
  "ORDER_DELIVERY",
  "PRODUCT_SIZING",
  "RETURNS_EXCHANGE",
  "PAYMENT",
  "BESPOKE",
  "OTHER",
]);

export const supportStatusSchema = z.enum([
  "NEW",
  "OPEN",
  "AWAITING_CUSTOMER",
  "RESOLVED",
  "CLOSED",
]);

export const supportPrioritySchema = z.enum(["NORMAL", "HIGH", "URGENT"]);

const contactNameSchema = z.string().trim().max(80, "Use 80 characters or fewer.");

const contactEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email("Enter a valid email address.")
  .max(254, "Email address is too long.");

const contactPhoneSchema = z.string().trim().max(20, "Phone number is too long.");

const subjectSchema = z
  .string()
  .trim()
  .min(3, "Use at least 3 characters.")
  .max(120, "Use 120 characters or fewer.");

const messageBodySchema = z
  .string()
  .trim()
  .min(1, "Write a message.")
  .max(5000, "Use 5000 characters or fewer.");

const emptyToUndefined = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? undefined : value;

export const createSupportTicketSchema = z.object({
  contactName: z.preprocess(emptyToUndefined, contactNameSchema.optional()),
  contactEmail: z.preprocess(emptyToUndefined, contactEmailSchema.optional()),
  contactPhone: z.preprocess(emptyToUndefined, contactPhoneSchema.optional()),
  category: supportCategorySchema,
  subject: subjectSchema,
  message: messageBodySchema,
  orderId: z.preprocess(emptyToUndefined, z.string().trim().min(1).max(64).optional()),
});

export const supportMessageSchema = z.object({
  body: messageBodySchema,
  isInternal: z.boolean().optional().default(false),
});

export const staffSupportUpdateSchema = z
  .object({
    status: supportStatusSchema.optional(),
    priority: supportPrioritySchema.optional(),
    assignedToId: z.preprocess(
      emptyToUndefined,
      z.string().trim().min(1).max(64).nullable().optional(),
    ),
  })
  .refine(
    (value) =>
      value.status !== undefined ||
      value.priority !== undefined ||
      value.assignedToId !== undefined,
    { message: "Choose at least one change." },
  );

export const guestSupportTokenSchema = z.string().trim().min(20).max(200);

export type CreateSupportTicketValues = z.infer<typeof createSupportTicketSchema>;
