import type { FeatureStatus, Plate } from "@/content/types";
import { cx } from "./cx";

export const plateBg: Record<Plate, string> = {
  blue: "bg-plate-blue",
  red: "bg-plate-red",
  yellow: "bg-plate-yellow",
  green: "bg-plate-green",
};

export const plateText: Record<Plate, string> = {
  blue: "text-link",
  red: "text-plate-red",
  yellow: "text-plate-yellow",
  green: "text-plate-green",
};

export const plateBorder: Record<Plate, string> = {
  blue: "border-plate-blue",
  red: "border-plate-red",
  yellow: "border-plate-yellow",
  green: "border-plate-green",
};

/** A small bumper plate: coloured disc with a hub, like the end view of a plate on a bar. */
export function PlateDot({ plate, size = 12, className }: { plate: Plate; size?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cx("relative inline-block shrink-0 rounded-full", plateBg[plate], className)}
      style={{ width: size, height: size }}
    >
      <span
        className="absolute inset-0 m-auto rounded-full bg-white/80"
        style={{ width: Math.max(3, Math.round(size / 3.2)), height: Math.max(3, Math.round(size / 3.2)) }}
      />
    </span>
  );
}

/** Plate dot plus the module name (plan §3.3). */
export function PlateTag({
  plate,
  children,
  className,
  onDark = false,
}: {
  plate: Plate;
  children: React.ReactNode;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 text-small font-medium",
        onDark ? "text-white" : "text-ink",
        className,
      )}
    >
      <PlateDot plate={plate} size={14} />
      {children}
    </span>
  );
}

const statusLabel: Record<FeatureStatus, string> = {
  live: "Live",
  beta: "Beta",
  "coming-soon": "Coming soon",
};

const statusClass: Record<FeatureStatus, string> = {
  live: "bg-plate-green text-white",
  beta: "bg-plate-yellow text-ink-fixed",
  "coming-soon": "border border-graphite text-graphite bg-paper",
};

export function StatusBadge({ status, className }: { status: FeatureStatus; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex h-6 shrink-0 items-center rounded-control px-2 text-micro font-semibold whitespace-nowrap",
        statusClass[status],
        className,
      )}
    >
      {statusLabel[status]}
    </span>
  );
}

export { statusLabel };
