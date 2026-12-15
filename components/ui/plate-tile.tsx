import { ModuleIcon } from "@/components/icons/modules";
import type { Plate } from "@/content/types";
import { cx } from "./cx";
import { plateBg } from "./plate";

/** Plate-coloured tile holding a module glyph. Ink on yellow, white on the other plates. */
export function PlateTile({ plate, slug, size = 32 }: { plate: Plate; slug: string; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "inline-flex shrink-0 items-center justify-center rounded-control",
        plateBg[plate],
        plate === "yellow" ? "text-ink-fixed" : "text-white",
      )}
      style={{ width: size, height: size }}
    >
      <ModuleIcon slug={slug} width={Math.round(size * 0.62)} height={Math.round(size * 0.62)} />
    </span>
  );
}
