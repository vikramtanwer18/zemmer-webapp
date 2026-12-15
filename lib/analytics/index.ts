/**
 * Cookieless analytics events (plan §8). Works with Vercel Web Analytics or Plausible,
 * whichever script the root layout loads; does nothing when neither is configured.
 */
export type AnalyticsEvent =
  "cta_click" | "plan_select" | "period_change" | "demo_submit" | "calculator_used" | "module_explorer_select";

type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    va?: (event: "event", payload: { name: string; data?: Props }) => void;
    plausible?: (event: string, options?: { props?: Props }) => void;
  }
}

export function track(event: AnalyticsEvent, props: Props = {}): void {
  if (typeof window === "undefined") return;
  try {
    window.va?.("event", { name: event, data: props });
    window.plausible?.(event, { props });
    if (process.env.NODE_ENV === "development") console.debug("[analytics]", event, props);
  } catch {
    // Analytics must never break the page.
  }
}

/** Fires an event at most once per browser tab session. */
export function trackOnce(event: AnalyticsEvent, props: Props = {}): void {
  const key = `zm_once_${event}`;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    // Storage blocked: still send the event.
  }
  track(event, props);
}
