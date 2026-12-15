"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { cx } from "@/components/ui/cx";
import { THEME_STORAGE_KEY } from "./theme-script";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const getTheme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

export function ThemeToggle({ className, withLabel = false }: { className?: string; withLabel?: boolean }) {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light");
  const isDark = theme === "dark";

  const toggle = () => {
    const root = document.documentElement;
    const next = isDark ? "light" : "dark";
    root.classList.add("theme-switching");
    if (next === "dark") root.dataset.theme = "dark";
    else delete root.dataset.theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage blocked: the choice lasts for this page only.
    }
    window.setTimeout(() => root.classList.remove("theme-switching"), 250);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isDark}
      aria-label={withLabel ? undefined : "Dark theme"}
      className={cx(
        "inline-flex h-10 items-center justify-center gap-2 rounded-control text-ink hover:bg-paper",
        withLabel ? "px-3" : "w-10",
        className,
      )}
    >
      {isDark ? (
        <Sun aria-hidden="true" strokeWidth={1.75} className="size-5" />
      ) : (
        <Moon aria-hidden="true" strokeWidth={1.75} className="size-5" />
      )}
      {withLabel ? <span className="text-body font-medium">Dark theme</span> : null}
    </button>
  );
}
