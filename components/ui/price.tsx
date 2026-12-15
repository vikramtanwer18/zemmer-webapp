import { formatINR } from "@/lib/plans/format";
import { cx } from "./cx";

/**
 * Formats paise as INR with tabular figures. `note` is the tax note from the plans API
 * (gstNote(): "incl. GST" when prices include tax). Big sizes use Big Shoulders; never below 24 px.
 */
export function Price({
  paise,
  size = "md",
  suffix,
  note,
  className,
}: {
  paise: number;
  size?: "md" | "lg" | "xl";
  /** e.g. "a month" */
  suffix?: string;
  note?: string;
  className?: string;
}) {
  const amount = formatINR(paise);
  const amountClass =
    size === "xl"
      ? "font-display text-h1 font-extrabold"
      : size === "lg"
        ? "font-display text-[2.5rem] leading-none font-extrabold"
        : "font-semibold";
  return (
    <span className={cx("inline-flex flex-wrap items-baseline gap-x-2 tabular", className)}>
      <span className={amountClass}>{amount}</span>
      {suffix ? <span className="text-small text-graphite">{suffix}</span> : null}
      {note ? <span className="text-small text-graphite">{note}</span> : null}
    </span>
  );
}
