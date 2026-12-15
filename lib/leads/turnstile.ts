import "server-only";
import { z } from "zod";
import { isProductionDeploy, serverEnv } from "@/lib/env.server";

const siteverifyResponse = z.object({
  success: z.boolean(),
  "error-codes": z.array(z.string()).optional(),
});

export type TurnstileResult = { ok: true; skipped?: boolean } | { ok: false; reason: string };

/**
 * Verifies a Cloudflare Turnstile token. Rules:
 * - no secret configured: allowed outside a production deploy, rejected in production
 * - Cloudflare unreachable or slow: allowed (losing a real lead is worse than a little spam)
 * - Cloudflare says the token is bad: rejected
 */
export async function verifyTurnstile(token: string | undefined, ip?: string): Promise<TurnstileResult> {
  const secret = serverEnv().TURNSTILE_SECRET_KEY;
  if (!secret) {
    if (isProductionDeploy) return { ok: false, reason: "TURNSTILE_SECRET_KEY is not set" };
    return { ok: true, skipped: true };
  }
  if (!token) return { ok: false, reason: "missing token" };

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });
    const parsed = siteverifyResponse.safeParse(await response.json().catch(() => null));
    if (!parsed.success) {
      console.warn(`[turnstile] unexpected response (HTTP ${response.status}); allowing submission`);
      return { ok: true, skipped: true };
    }
    if (!parsed.data.success) {
      return { ok: false, reason: (parsed.data["error-codes"] ?? []).join(",") || "rejected" };
    }
    return { ok: true };
  } catch (error) {
    console.warn(`[turnstile] verification unavailable, allowing submission: ${String(error)}`);
    return { ok: true, skipped: true };
  }
}
