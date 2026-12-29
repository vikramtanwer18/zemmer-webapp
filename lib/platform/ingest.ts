import "server-only";
import { headers } from "next/headers";
import { serverEnv } from "@/lib/env.server";

/**
 * Sends the website's own leads and page views to the Zemmer platform console
 * (POST {WEBSITE_INGEST_URL}/leads and /visits, Bearer WEBSITE_INGEST_KEY). Server to server only:
 * the key never reaches the browser. Off when either setting is missing. Never throws.
 */

const TIMEOUT_MS = 6000;

export type VisitorContext = {
  userAgent?: string;
  /** Only used by the platform to make a daily visitor hash; it doesn't store it. */
  ip?: string;
  country?: string;
  region?: string;
  city?: string;
};

/** Location from the host's geo headers (Vercel or Cloudflare), plus browser and IP. */
export async function visitorContext(): Promise<VisitorContext> {
  const h = await headers();
  const first = (...names: string[]) => {
    for (const name of names) {
      const value = h.get(name)?.trim();
      if (value) return value.slice(0, 200);
    }
    return undefined;
  };
  return {
    userAgent: first("user-agent")?.slice(0, 500),
    ip: first("cf-connecting-ip", "x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim().slice(0, 64),
    country: first("x-vercel-ip-country", "cf-ipcountry"),
    region: first("x-vercel-ip-country-region", "cf-region-code", "cf-region"),
    city: first("x-vercel-ip-city", "cf-ipcity"),
  };
}

export function ingestEnabled(): boolean {
  const env = serverEnv();
  return !!(env.WEBSITE_INGEST_URL && env.WEBSITE_INGEST_KEY);
}

export type IngestResult = { ok: true } | { ok: false; reason: string } | undefined;

export async function sendToPlatform(
  path: "leads" | "visits" | "locations",
  body: unknown,
  idempotencyKey?: string,
): Promise<IngestResult> {
  const env = serverEnv();
  if (!env.WEBSITE_INGEST_URL || !env.WEBSITE_INGEST_KEY) return undefined;
  try {
    const response = await fetch(`${env.WEBSITE_INGEST_URL.replace(/\/+$/, "")}/${path}`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${env.WEBSITE_INGEST_KEY}`,
        "content-type": "application/json",
        accept: "application/json",
        ...(idempotencyKey ? { "idempotency-key": idempotencyKey } : {}),
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
    if (!response.ok) return { ok: false, reason: `platform ${path} HTTP ${response.status}` };
    return { ok: true };
  } catch (error) {
    return { ok: false, reason: `platform ${path} ${error instanceof Error ? error.name : "error"}` };
  }
}
