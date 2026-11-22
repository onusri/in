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
}

const define = <T>(definition: SettingDefinition<T>): SettingDefinition<T> => definition;

export const settingDefinitions = {
  "store.name": define({
    key: "store.name",
    group: "store",
    schema: z.string().min(1),
    defaultValue: "Onusri",
    label: "Store name",
    permission: "owner",
    isPublic: true,
  }),
  "store.currency": define({
    key: "store.currency",
    group: "store",
    schema: z.literal("INR"),
    defaultValue: "INR" as const,
    label: "Currency",
    permission: "owner",
    isPublic: true,
  }),
  "store.contactEmail": define({
    key: "store.contactEmail",
    group: "store",
    schema: z.union([z.literal(""), z.string().email()]),
    defaultValue: "",
    label: "Contact email",
    permission: "owner",
    isPublic: true,
  }),
  "tax.inclusive": define({
    key: "tax.inclusive",
    group: "tax",
    schema: z.boolean(),
    defaultValue: true,
    label: "Prices include GST",
    permission: "owner",
  }),
  "tax.defaultRatePct": define({
    key: "tax.defaultRatePct",
    group: "tax",
    schema: z.number().min(0).max(28),
    defaultValue: 5,
    label: "Default GST rate (%)",
    description: "Provisional until the CA rate/HSN table is provided.",
    permission: "owner",
    isPublic: false,
  }),
  "commerce.freeShippingThresholdPaise": define({
    key: "commerce.freeShippingThresholdPaise",
    group: "commerce",
    schema: z.number().int().nonnegative(),
    defaultValue: 199900,
    label: "Free shipping above (paise)",
    permission: "owner",
    isPublic: true,
  }),
  "commerce.flatShippingPaise": define({
    key: "commerce.flatShippingPaise",
    group: "commerce",
    schema: z.number().int().nonnegative(),
    defaultValue: 9900,
    label: "Flat shipping rate (paise)",
    permission: "owner",
    isPublic: true,
  }),
  "cod.enabled": define({
    key: "cod.enabled",
    group: "cod",
    schema: z.boolean(),
    defaultValue: true,
    label: "Cash on Delivery enabled",
    permission: "owner",
    isPublic: true,
  }),
  "cod.capPaise": define({
    key: "cod.capPaise",
    group: "cod",
    schema: z.number().int().nonnegative(),
    defaultValue: 1000000,
    label: "COD order cap (paise)",
    permission: "owner",
    isPublic: true,
  }),
  "seo.defaultTitle": define({
    key: "seo.defaultTitle",
    group: "seo",
    schema: z.string().min(1),
    defaultValue: "Onusri",
    label: "Default SEO title",
    permission: "owner",
    isPublic: true,
  }),
  "seo.defaultDescription": define({
    key: "seo.defaultDescription",
    group: "seo",
    schema: z.string().min(1),
    defaultValue:
      "Traditional Assamese jewellery and Mekhela Sador, handcrafted in Duliajan, Assam.",
    label: "Default SEO description",
    permission: "owner",
    isPublic: true,
  }),
  "system.announcement": define({
    key: "system.announcement",
    group: "system",
    schema: z.string(),
    defaultValue: "",
    label: "Announcement bar text",
    permission: "staff",
    isPublic: true,
  }),
  "system.maintenanceMode": define({
    key: "system.maintenanceMode",
    group: "system",
    schema: z.boolean(),
    defaultValue: false,
    label: "Maintenance mode",
    permission: "owner",
  }),
} as const;

export type SettingKey = keyof typeof settingDefinitions;
export type SettingValue<K extends SettingKey> = (typeof settingDefinitions)[K]["defaultValue"];
