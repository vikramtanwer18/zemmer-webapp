"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { utmFromSearch } from "@/lib/utm";

/**
 * Counts one page view per page (also on client-side navigation) by posting to /api/visit.
 * Cookieless and anonymous; the server adds location and device from request headers.
 */
export function VisitBeacon() {
  const pathname = usePathname();
  const last = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || last.current === pathname) return;
    const firstView = last.current === null;
    last.current = pathname;
    try {
      const utm = utmFromSearch(window.location.search);
      const body = JSON.stringify({
        path: pathname.slice(0, 300),
        // The outside referrer belongs to the first page only; later views are internal clicks.
        referrer: firstView && document.referrer ? document.referrer.slice(0, 500) : undefined,
        utm: {
          source: utm.utm_source,
          medium: utm.utm_medium,
          campaign: utm.utm_campaign,
        },
      });
      const blob = new Blob([body], { type: "application/json" });
      if (!navigator.sendBeacon?.("/api/visit", blob)) {
        void fetch("/api/visit", { method: "POST", body, keepalive: true }).catch(() => undefined);
      }
    } catch {
      // Counting visits must never break the page.
    }
  }, [pathname]);

  return null;
}
