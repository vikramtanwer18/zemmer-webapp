import "server-only";
import { cookies, headers } from "next/headers";
import { ATTRIBUTION_COOKIE, decodeAttribution, type Attribution } from "@/lib/utm";
import { attributionSchema } from "@/lib/utm/schema";

/** Reads first-touch attribution from the zm_attr cookie set by components/layout/site-scripts. */
export async function readAttribution(): Promise<Attribution | undefined> {
  const store = await cookies();
  const raw = store.get(ATTRIBUTION_COOKIE)?.value;
  if (!raw) return undefined;
  // The cookie may arrive already URL-decoded; try both forms.
  const decoded = decodeAttribution(raw) ?? decodeAttribution(encodeURIComponent(raw));
  const parsed = attributionSchema.safeParse(decoded);
  return parsed.success ? parsed.data : undefined;
}

/** Visitor IP for Turnstile's optional remoteip check. */
export async function clientIp(): Promise<string | undefined> {
  const h = await headers();
  return (
    h.get("cf-connecting-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? h.get("x-real-ip") ?? undefined
  );
}
