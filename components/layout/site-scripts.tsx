"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";
import { SIGNUP_BASE } from "@/lib/links";
import {
  applyAttributionToUrl,
  ATTRIBUTION_COOKIE,
  ATTRIBUTION_MAX_AGE,
  decodeAttribution,
  encodeAttribution,
  hasUtm,
  utmFromSearch,
  type Attribution,
} from "@/lib/utm";

function readCookie(name: string): string | undefined {
  return document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${name}=`))
    ?.slice(name.length + 1);
}

/** Saves first-touch attribution (UTM + landing page) in a 30-day first-party cookie. */
function captureAttribution(): Attribution | undefined {
  const existing = decodeAttribution(readCookie(ATTRIBUTION_COOKIE));
  const fromUrl = utmFromSearch(window.location.search);
  // First touch wins, unless the first visit had no UTM and this one does.
  if (existing && (hasUtm(existing) || !hasUtm(fromUrl))) return existing;

  let referrer: string | undefined;
  try {
    const ref = document.referrer ? new URL(document.referrer) : undefined;
    referrer = ref && ref.host !== window.location.host ? ref.origin + ref.pathname : undefined;
  } catch {
    referrer = undefined;
  }

  const attr: Attribution = {
    ...fromUrl,
    landing: (window.location.pathname + window.location.search).slice(0, 300),
    referrer: referrer?.slice(0, 300),
    ts: Date.now(),
  };
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${ATTRIBUTION_COOKIE}=${encodeAttribution(attr)}; Max-Age=${ATTRIBUTION_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
  return attr;
}

/**
 * One small listener for the whole site:
 * - swaps first-touch UTM into signup links just before they are followed
 * - sends `cta_click` for any element with data-cta
 */
export function SiteScripts() {
  useEffect(() => {
    const attr = captureAttribution();
    // Normalise once: the browser lowercases hosts in anchor.href.
    const signupBase = new URL(SIGNUP_BASE).href;

    const onActivate = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      const ctaEl = target?.closest?.("[data-cta]") as HTMLElement | null;

      if (anchor && anchor.href.startsWith(signupBase)) {
        anchor.href = applyAttributionToUrl(anchor.href, attr);
      }
      if (ctaEl && event.type === "click") {
        track("cta_click", {
          location: ctaEl.dataset.cta ?? "unknown",
          label: (ctaEl.textContent ?? "").trim().slice(0, 60),
        });
      }
    };

    document.addEventListener("click", onActivate, true);
    document.addEventListener("auxclick", onActivate, true);
    return () => {
      document.removeEventListener("click", onActivate, true);
      document.removeEventListener("auxclick", onActivate, true);
    };
  }, []);

  return null;
}
