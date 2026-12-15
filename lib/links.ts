import { APP_URL } from "@/lib/env";

/** Staff sign-in on the platform (apps/web/app/(staff)/(auth)/sign-in). */
export const LOGIN_URL = `${APP_URL}/sign-in`;
export const MEMBER_APP_URL = `${APP_URL}/m`;
/** The platform's trial sign-up page (zemmer-monorepo apps/web/app/(staff)/(auth)/sign-up). */
export const SIGNUP_BASE = `${APP_URL}/sign-up`;

export interface SignupLinkOptions {
  /** Where on the site the link sits, e.g. "header" or "pricing-card". Sent as utm_campaign by default. */
  location: string;
  /** Plan the visitor clicked. The sign-up page doesn't pre-select plans yet, so it's only tracked. */
  plan?: string;
}

/**
 * Trial sign-up link. Every trial starts on the platform's trial plan; the owner picks a paid
 * plan later in the app. Carries a default website UTM; the attribution script swaps in the
 * visitor's first-touch UTM before the click is followed.
 */
export function signupUrl({ location, plan }: SignupLinkOptions): string {
  const url = new URL(SIGNUP_BASE);
  url.searchParams.set("utm_source", "website");
  url.searchParams.set("utm_medium", "cta");
  url.searchParams.set("utm_campaign", location);
  if (plan) url.searchParams.set("utm_content", plan);
  return url.toString();
}
