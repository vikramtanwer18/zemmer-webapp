import "server-only";
import { z } from "zod";

const serverSchema = z.object({
  PLATFORM_API_URL: z.url().optional(),
  PLANS_API_TIMEOUT_MS: z.coerce.number().int().positive().default(5000),
  REVALIDATE_SECRET: z.string().min(32).optional(),
  LEAD_MODE: z.enum(["api", "email"]).default("email"),
  LEAD_API_KEY: z.string().min(1).optional(),
  LEAD_INBOX: z.email().optional(),
  LEAD_FROM: z.string().min(3).optional(),
  RESEND_API_KEY: z.string().min(1).optional(),
  TURNSTILE_SECRET_KEY: z.string().min(1).optional(),
  WEBSITE_INGEST_URL: z.url().optional(),
  WEBSITE_INGEST_KEY: z.string().min(32).optional(),
});

export type ServerEnv = z.infer<typeof serverSchema>;

const KEYS = [
  "PLATFORM_API_URL",
  "PLANS_API_TIMEOUT_MS",
  "REVALIDATE_SECRET",
  "LEAD_MODE",
  "LEAD_API_KEY",
  "LEAD_INBOX",
  "LEAD_FROM",
  "RESEND_API_KEY",
  "TURNSTILE_SECRET_KEY",
  "WEBSITE_INGEST_URL",
  "WEBSITE_INGEST_KEY",
] as const satisfies readonly (keyof ServerEnv)[];

let cached: { raw: string; env: ServerEnv } | undefined;

/**
 * Server-only settings, parsed on first use rather than at import time, so `next build`
 * works without secrets. Throws with a readable message when a value is malformed.
 * Parsed again whenever a value changes: `next dev` reloads `.env.local` into process.env
 * without restarting, and a stale copy here would keep using the old values.
 */
export function serverEnv(): ServerEnv {
  const values = KEYS.map((key) => process.env[key]);
  const raw = JSON.stringify(values);
  if (cached?.raw === raw) return cached.env;
  // Trim stray spaces (e.g. "LEAD_FROM= Zemmer <…>") and treat blank values as unset.
  const empty = (v: string | undefined) => {
    const trimmed = v?.trim();
    return trimmed ? trimmed : undefined;
  };
  const parsed = serverSchema.safeParse(Object.fromEntries(KEYS.map((key, i) => [key, empty(values[i])])));
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    throw new Error(`Invalid server environment: ${issues}`);
  }
  cached = { raw, env: parsed.data };
  return parsed.data;
}

export const isProductionDeploy = process.env.VERCEL_ENV === "production" || process.env.DEPLOY_ENV === "production";
