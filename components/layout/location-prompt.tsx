"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "@/components/ui/link";

/**
 * Asks visitors whether they want to share their location. The browser's own permission dialog
 * opens only after they press "Allow location" (never on page load). Whatever they choose is kept
 * in localStorage (no cookie): "No thanks" is not asked again for 30 days, and once allowed the
 * position is sent at most once a day without asking again.
 */

const KEY = "zm_location";
const ASK_AGAIN_MS = 30 * 24 * 60 * 60 * 1000;

type Choice = { choice: "allowed" | "declined"; at: number; sentDay?: string };

function readChoice(): Choice | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Choice) : null;
  } catch {
    return null;
  }
}

function saveChoice(choice: Choice) {
  try {
    localStorage.setItem(KEY, JSON.stringify(choice));
  } catch {
    // Storage blocked: we may ask again next visit; nothing breaks.
  }
}

const today = () => new Date().toISOString().slice(0, 10);

function sendPosition(path: string, onDenied: () => void) {
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const body = JSON.stringify({
        path: path.slice(0, 300),
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        accuracy: Number.isFinite(pos.coords.accuracy) ? pos.coords.accuracy : undefined,
      });
      void fetch("/api/location", {
        method: "POST",
        body,
        headers: { "content-type": "application/json" },
        keepalive: true,
      }).catch(() => undefined);
      saveChoice({ choice: "allowed", at: Date.now(), sentDay: today() });
    },
    (error) => {
      if (error.code === error.PERMISSION_DENIED) onDenied();
    },
    { enableHighAccuracy: false, timeout: 15_000, maximumAge: 10 * 60 * 1000 },
  );
}

export function LocationPrompt() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Browsers only offer location on https (and localhost).
    if (!("geolocation" in navigator) || !window.isSecureContext) return;
    const saved = readChoice();
    const decline = () => saveChoice({ choice: "declined", at: Date.now() });

    if (saved?.choice === "declined" && Date.now() - saved.at < ASK_AGAIN_MS) return;
    if (saved?.choice === "allowed") {
      if (saved.sentDay === today()) return;
      // Already allowed: send again once a day, but only if the browser still says yes.
      void navigator.permissions
        ?.query({ name: "geolocation" })
        .then((status) => {
          if (status.state === "granted") sendPosition(pathname, decline);
          else if (status.state === "prompt") setOpen(true);
        })
        .catch(() => undefined);
      return;
    }
    let cancelled = false;
    const timer = window.setTimeout(() => {
      void (navigator.permissions?.query({ name: "geolocation" }) ?? Promise.resolve(null))
        .then((status) => {
          if (cancelled) return;
          if (status?.state === "denied") return; // blocked in the browser: don't ask
          setOpen(true);
        })
        .catch(() => !cancelled && setOpen(true));
    }, 3000);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
    // Decide once per page load; later navigation doesn't re-ask.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!open) return null;

  return (
    <section
      aria-label="Share your location"
      className="shadow-lg fixed inset-x-3 bottom-3 z-50 rounded-panel border border-steel bg-paper p-4 text-ink sm:inset-x-auto sm:left-4 sm:w-[22rem]"
    >
      <p className="text-body font-semibold">Share your location?</p>
      <p className="mt-1 text-small text-graphite">
        It helps us see which cities our visitors come from. If you allow it, we save your approximate location and IP
        address with this visit.{" "}
        <Link href="/legal/privacy" className="text-link underline underline-offset-4">
          Privacy policy
        </Link>
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="inline-flex h-10 items-center rounded-control bg-plate-blue px-4 text-small font-medium text-white hover:bg-plate-blue/90"
          onClick={() => {
            setOpen(false);
            saveChoice({ choice: "allowed", at: Date.now() });
            sendPosition(pathname, () => saveChoice({ choice: "declined", at: Date.now() }));
          }}
        >
          Allow location
        </button>
        <button
          type="button"
          className="inline-flex h-10 items-center px-2 text-small font-medium text-link underline-offset-4 hover:underline"
          onClick={() => {
            setOpen(false);
            saveChoice({ choice: "declined", at: Date.now() });
          }}
        >
          No thanks
        </button>
      </div>
    </section>
  );
}
