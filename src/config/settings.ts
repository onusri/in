import { z } from "zod";

/**
 * Settings registry — code defaults + typed validation (D-031).
 * Admin overrides live in the `Setting` table; never hardcode these values in components.
 */

export type SettingGroup =
  | "store"
  | "tax"
  | "shipping"
  | "cod"
  | "payments"
  | "commerce"
  | "content"
  | "seo"
  | "notifications"
  | "system";

export type SettingPermission = "owner" | "staff";

export interface SettingDefinition<T> {
  key: string;
  group: SettingGroup;
  schema: z.ZodType<T>;
  defaultValue: T;
  label: string;
  description?: string;
  permission: SettingPermission;
  isPublic?: boolean;
  adminEditable?: boolean;
  input?: "text" | "textarea" | "date";
}

const define = <T>(definition: SettingDefinition<T>): SettingDefinition<T> => definition;

const calendarDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((value) => {
    const [yearPart = "", monthPart = "", dayPart = ""] = value.split("-");
    const year = Number(yearPart);
    const month = Number(monthPart);
    const day = Number(dayPart);
    const date = new Date(Date.UTC(year, month - 1, day));
    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );
  });

export const settingDefinitions = {
  "store.name": define({
    key: "store.name",
    group: "store",
    schema: z.string().min(1),
    defaultValue: "Onusri",
    label: "Store name",
    description: "The brand name is fixed by the supplied wordmark.",
    permission: "owner",
    isPublic: true,
    adminEditable: false,
  }),
  "store.currency": define({
    key: "store.currency",
    group: "store",
    schema: z.literal("INR"),
    defaultValue: "INR" as const,
    label: "Currency",
    description: "India-only, INR, fixed for v1.",
    permission: "owner",
    isPublic: true,
    adminEditable: false,
  }),
  "store.contactEmail": define({
    key: "store.contactEmail",
    group: "store",
    schema: z.union([z.literal(""), z.string().email()]),
    defaultValue: "",
    label: "Contact email",
    description: "No public email is published (D-088); reserved for future use.",
    permission: "owner",
    isPublic: true,
    adminEditable: false,
  }),
  "tax.inclusive": define({
    key: "tax.inclusive",
    group: "tax",
    schema: z.boolean(),
    defaultValue: true,
    label: "Prices include GST",
    description: "Tax-inclusive pricing is fixed for v1 (D-017).",
    permission: "owner",
    adminEditable: false,
  }),
  "tax.defaultRatePct": define({
    key: "tax.defaultRatePct",
    group: "tax",
    schema: z.number().min(0).max(28),
    defaultValue: 5,
    label: "Default GST rate (%)",
    description: "Applied at checkout; provisional until the CA rate/HSN table is provided.",
    permission: "owner",
    isPublic: false,
  }),
  "commerce.freeShippingThresholdPaise": define({
    key: "commerce.freeShippingThresholdPaise",
    group: "commerce",
    schema: z.number().int().nonnegative(),
    defaultValue: 199900,
    label: "Free shipping above (₹)",
    description: "Orders at or above this subtotal ship free.",
    permission: "owner",
    isPublic: true,
  }),
  "commerce.flatShippingPaise": define({
    key: "commerce.flatShippingPaise",
    group: "commerce",
    schema: z.number().int().nonnegative(),
    defaultValue: 9900,
    label: "Flat shipping rate (₹)",
    description: "Charged below the free-shipping threshold.",
    permission: "owner",
    isPublic: true,
  }),
  "cod.enabled": define({
    key: "cod.enabled",
    group: "cod",
    schema: z.boolean(),
    defaultValue: true,
    label: "Cash on Delivery enabled",
    description: "Assam and the Northeast only. Disabling removes COD at checkout.",
    permission: "owner",
    isPublic: true,
  }),
  "cod.capPaise": define({
    key: "cod.capPaise",
    group: "cod",
    schema: z.number().int().nonnegative(),
    defaultValue: 1000000,
    label: "COD order cap (₹)",
    description: "Orders above this total must prepay.",
    permission: "owner",
    isPublic: true,
  }),
  "seo.defaultTitle": define({
    key: "seo.defaultTitle",
    group: "seo",
    schema: z.string().min(1),
    defaultValue: "Onusri",
    label: "Default SEO title",
    description: "Reserved until root metadata reads it.",
    permission: "owner",
    isPublic: true,
    adminEditable: false,
  }),
  "seo.defaultDescription": define({
    key: "seo.defaultDescription",
    group: "seo",
    schema: z.string().min(1),
    defaultValue: "Traditional Assamese jewellery, designed in Duliajan, Assam.",
    label: "Default SEO description",
    description: "Reserved until root metadata reads it.",
    permission: "owner",
    isPublic: true,
    adminEditable: false,
  }),
  "system.announcement": define({
    key: "system.announcement",
    group: "system",
    schema: z.string(),
    defaultValue: "",
    label: "Announcement bar text",
    description: "Shown in the utility bar and home band until the end date.",
    permission: "staff",
    isPublic: true,
  }),
  "system.announcementEndsAt": define({
    key: "system.announcementEndsAt",
    group: "system",
    schema: z.union([z.literal(""), calendarDate]),
    defaultValue: "",
    label: "Announcement ends on",
    description: "India Standard Time. Leave blank to keep it until removed.",
    permission: "staff",
    isPublic: true,
    input: "date",
  }),
  "system.maintenanceMode": define({
    key: "system.maintenanceMode",
    group: "system",
    schema: z.boolean(),
    defaultValue: false,
    label: "Maintenance mode",
    description: "Reserved until a maintenance page is wired.",
    permission: "owner",
    adminEditable: false,
  }),
} as const;

export type SettingKey = keyof typeof settingDefinitions;
export type SettingValue<K extends SettingKey> = (typeof settingDefinitions)[K]["defaultValue"];
