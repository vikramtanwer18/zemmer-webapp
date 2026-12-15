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
});

export type ServerEnv = z.infer<typeof serverSchema>;

let cached: ServerEnv | undefined;

/**
 * Server-only settings, parsed on first use rather than at import time, so `next build`
 * works without secrets. Throws with a readable message when a value is malformed.
 */
export function serverEnv(): ServerEnv {
  if (cached) return cached;
  // Trim stray spaces (e.g. "LEAD_FROM= Zemmer <…>") and treat blank values as unset.
  const empty = (v: string | undefined) => {
    const trimmed = v?.trim();
    return trimmed ? trimmed : undefined;
  };
  const parsed = serverSchema.safeParse({
    PLATFORM_API_URL: empty(process.env.PLATFORM_API_URL),
    PLANS_API_TIMEOUT_MS: empty(process.env.PLANS_API_TIMEOUT_MS),
    REVALIDATE_SECRET: empty(process.env.REVALIDATE_SECRET),
    LEAD_MODE: empty(process.env.LEAD_MODE),
    LEAD_API_KEY: empty(process.env.LEAD_API_KEY),
    LEAD_INBOX: empty(process.env.LEAD_INBOX),
    LEAD_FROM: empty(process.env.LEAD_FROM),
    RESEND_API_KEY: empty(process.env.RESEND_API_KEY),
    TURNSTILE_SECRET_KEY: empty(process.env.TURNSTILE_SECRET_KEY),
  });
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    throw new Error(`Invalid server environment: ${issues}`);
  }
  cached = parsed.data;
  return cached;
}

export const isProductionDeploy = process.env.VERCEL_ENV === "production" || process.env.DEPLOY_ENV === "production";
