import { getFeature } from "@/content/features";
import { getScreenshot } from "@/content/screenshots";
import type { Plate } from "@/content/types";
import { cx } from "./cx";
import { ScreenPlaceholder } from "./screen-placeholder";

/* Plain <img>: screenshots are already sized and compressed, and this works on any Node host. */
/* eslint-disable @next/next/no-img-element */

/** Accent colour for a slot: the module's plate, green for member-app screens, else brand blue. */
function plateFor(id: string): Plate {
  if (id.startsWith("member-")) return "green";
  return getFeature(id)?.plate ?? "blue";
}

/**
 * A screenshot of the Zemmer app from content/screenshots.ts, in a desktop panel or a drawn phone
 * frame. Slots marked `placeholder` show a skeleton screen until the real image is added; slots
 * with no entry render nothing, so callers can show text instead.
 */
export function AppScreenshot({
  id,
  frame = "desktop",
  priority = false,
  className,
}: {
  id: string;
  frame?: "desktop" | "phone";
  /** Load straight away (above the fold) instead of lazily. */
  priority?: boolean;
  className?: string;
}) {
  const shot = getScreenshot(id);
  if (!shot) return null;

  const content =
    "placeholder" in shot ? (
      <ScreenPlaceholder layout={shot.placeholder} plate={plateFor(id)} frame={frame} label={shot.alt} />
    ) : (
      <img
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className="block h-auto w-full"
      />
    );

  if (frame === "phone") {
    return (
      <figure className={cx("mx-auto w-full max-w-[18.5rem] rounded-device bg-rubber p-2.5 shadow-float", className)}>
        <div className="overflow-hidden rounded-device-inner bg-paper">{content}</div>
      </figure>
    );
  }

  return (
    <figure className={cx("overflow-hidden rounded-panel border border-steel bg-paper shadow-float", className)}>
      {content}
    </figure>
  );
}

export function hasScreenshot(id: string): boolean {
  return !!getScreenshot(id);
}
