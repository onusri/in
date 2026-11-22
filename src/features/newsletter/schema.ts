import { z } from "zod";

export const NEWSLETTER_SOURCE = "footer";
export const NEWSLETTER_RATE_WINDOW_MS = 10 * 60 * 1000;
export const NEWSLETTER_RATE_MAX = 5;

export const newsletterEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email("Enter a valid email address.")
  .max(254, "Email address is too long.");

export const newsletterTokenSchema = z.string().trim().regex(/^[a-z0-9]{20,40}$/i);
