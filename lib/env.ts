/**
 * Public settings only: this file is imported by client components, so it must stay free
 * of secrets and of Zod. Server settings live in lib/env.server.ts.
 *
 */
export const DOMAIN = "zemmer.in";

const trimSlash = (value: string) => value.replace(/\/+$/, "");

export const SITE_URL = trimSlash(process.env.NEXT_PUBLIC_SITE_URL || `https://${DOMAIN}`);
export const APP_URL = trimSlash(process.env.NEXT_PUBLIC_APP_URL || `https://admin.${DOMAIN}`);
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
export const ANALYTICS_PROVIDER = (process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER || "none") as
  "vercel" | "plausible" | "none";
export const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || DOMAIN;
