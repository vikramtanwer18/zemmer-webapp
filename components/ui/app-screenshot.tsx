import { getScreenshot } from "@/content/screenshots";
import { cx } from "./cx";

/* WebP files and their responsive variants are already compressed in public/screenshots. */
/* eslint-disable @next/next/no-img-element */

export function AppScreenshot({
  id,
  frame = "desktop",
  priority = false,
  expandable = true,
  className,
}: {
  id: string;
  frame?: "desktop" | "phone";
  /** Load straight away (above the fold) instead of lazily. */
  priority?: boolean;
  /** Disable inside a card whose entire surface already links to a module. */
  expandable?: boolean;
  className?: string;
}) {
  const shot = getScreenshot(id);
  if (!shot) return null;

  const sizes =
    frame === "phone" ? "17.25rem" : id === "dashboard" ? "min(100vw - 2rem, 68rem)" : "min(100vw - 2rem, 40rem)";
  const picture = (
    <img
      src={shot.src}
      srcSet={shot.srcSet}
      sizes={sizes}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className="block h-auto w-full"
    />
  );

  const content = expandable ? (
    <a
      href={shot.src}
      target="_blank"
      rel="noopener"
      aria-label={`Open full-size screenshot in a new tab. ${shot.alt}`}
      className="block cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-link"
    >
      {picture}
    </a>
  ) : (
    picture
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
