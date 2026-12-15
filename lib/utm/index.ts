/**
 * Attribution helpers shared with the browser, so this file stays free of Zod.
 * The server re-validates the cookie with lib/utm/schema.ts before using it.
 */

/** First-party cookie holding first-touch attribution for 30 days (CLAUDE.md §8). */
export const ATTRIBUTION_COOKIE = "zm_attr";
export const ATTRIBUTION_MAX_AGE = 60 * 60 * 24 * 30;

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
export type UtmKey = (typeof UTM_KEYS)[number];

export type Attribution = Partial<Record<UtmKey, string>> & {
  landing?: string;
  referrer?: string;
  ts?: number;
};

export function utmFromSearch(search: string | URLSearchParams): Partial<Record<UtmKey, string>> {
  const params = typeof search === "string" ? new URLSearchParams(search) : search;
  const out: Partial<Record<UtmKey, string>> = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key)?.trim();
    if (value) out[key] = value.slice(0, 120);
  }
  return out;
}

export function hasUtm(attr: Partial<Attribution> | undefined): boolean {
  return !!attr && UTM_KEYS.some((k) => !!attr[k]);
}

export function encodeAttribution(attr: Attribution): string {
  return encodeURIComponent(JSON.stringify(attr));
}

/** Reads the cookie value. Any malformed field means the whole value is ignored. */
export function decodeAttribution(raw: string | undefined | null): Attribution | undefined {
  if (!raw) return undefined;
  let data: unknown;
  try {
    data = JSON.parse(decodeURIComponent(raw));
  } catch {
    return undefined;
  }
  if (typeof data !== "object" || data === null || Array.isArray(data)) return undefined;
  const input = data as Record<string, unknown>;
  const out: Attribution = {};

  for (const key of UTM_KEYS) {
    const value = input[key];
    if (value === undefined) continue;
    if (typeof value !== "string") return undefined;
    const trimmed = value.trim();
    if (!trimmed || trimmed.length > 120) return undefined;
    out[key] = trimmed;
  }
  for (const key of ["landing", "referrer"] as const) {
    const value = input[key];
    if (value === undefined) continue;
    if (typeof value !== "string" || value.length > 300) return undefined;
    out[key] = value;
  }
  if (input.ts !== undefined) {
    if (!Number.isInteger(input.ts)) return undefined;
    out.ts = input.ts as number;
  }
  return out;
}

/**
 * Replaces the default website UTM on a signup link with the visitor's first-touch UTM.
 * Plan and period stay as they are.
 */
export function applyAttributionToUrl(href: string, attr: Attribution | undefined): string {
  if (!hasUtm(attr)) return href;
  const url = new URL(href);
  for (const key of UTM_KEYS) url.searchParams.delete(key);
  for (const key of UTM_KEYS) {
    const value = attr?.[key];
    if (value) url.searchParams.set(key, value);
  }
  return url.toString();
}
