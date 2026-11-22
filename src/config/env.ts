import { z } from "zod";

/**
 * Server environment validation (D-031 / security.md).
 * Required values are optional at Phase 1 so the app can build without secrets;
 * features that need them must fail fast when they are actually used.
 */
const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),

  DATABASE_URL: z.string().min(1).optional(),
  DIRECT_URL: z.string().min(1).optional(),

  AUTH_SECRET: z.string().optional(),
  AUTH_URL: z.string().url().optional(),
  OTP_PROVIDER: z.enum(["msg91", "twilio"]).optional(),
  OTP_API_KEY: z.string().optional(),
  OTP_SENDER_ID: z.string().optional(),

  RAZORPAY_KEY_ID: z.string().optional(),
  RAZORPAY_KEY_SECRET: z.string().optional(),
  RAZORPAY_WEBHOOK_SECRET: z.string().optional(),

  IMAGEKIT_PUBLIC_KEY: z.string().optional(),
  IMAGEKIT_PRIVATE_KEY: z.string().optional(),
  IMAGEKIT_URL_ENDPOINT: z.string().url().optional(),

  ZEPTOMAIL_API_URL: z.string().url().optional(),
  ZEPTOMAIL_SEND_TOKEN: z.string().optional(),
  MAIL_FROM: z.string().optional(),
  MAIL_ADMIN_TO: z.string().optional(),

  NEXT_PUBLIC_GA_ID: z.string().optional(),
  SENTRY_DSN: z.string().optional(),
});

export type Env = z.infer<typeof envSchema>;

export const env: Env = envSchema.parse(process.env);
