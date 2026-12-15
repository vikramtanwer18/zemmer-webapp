"use client";

import { useId, useState } from "react";
import { trackOnce } from "@/lib/analytics";
import { formatINR } from "@/lib/plans/format";

interface Props {
  resultLabel: string;
  note: string;
}

const limits = {
  members: { min: 0, max: 100000, step: 10 },
  feeRupees: { min: 0, max: 100000, step: 100 },
  latePercent: { min: 0, max: 100, step: 1 },
};

type Key = keyof typeof limits;

function clamp(value: number, key: Key) {
  if (!Number.isFinite(value)) return 0;
  return Math.min(limits[key].max, Math.max(limits[key].min, value));
}

/** members × fee × rate. Uses only the visitor's own numbers (CLAUDE.md §4). */
export function revenueAtRiskPaise(members: number, feeRupees: number, latePercent: number) {
  return Math.round(
    clamp(members, "members") * clamp(feeRupees, "feeRupees") * 100 * (clamp(latePercent, "latePercent") / 100),
  );
}

/** Starts empty: the result only ever reflects the visitor's own numbers. */
export function LeakageCalculator({ resultLabel, note }: Props) {
  const id = useId();
  const [values, setValues] = useState<Record<Key, string>>({
    members: "",
    feeRupees: "",
    latePercent: "",
  });

  const num = (key: Key) => (values[key].trim() === "" ? 0 : Number(values[key]));
  const result = revenueAtRiskPaise(num("members"), num("feeRupees"), num("latePercent"));

  const onChange = (key: Key, raw: string) => {
    setValues((v) => ({ ...v, [key]: raw.replace(/[^\d]/g, "").slice(0, 6) }));
    trackOnce("calculator_used");
  };

  const fields: { key: Key; label: string; prefix?: string; suffix?: string; hint: string }[] = [
    { key: "members", label: "Active members", hint: "Members with a running plan" },
    { key: "feeRupees", label: "Average monthly fee", prefix: "₹", hint: "In rupees, before GST" },
    { key: "latePercent", label: "Renew late or not at all", suffix: "%", hint: "Your best guess for a typical month" },
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <form className="grid content-start gap-5 lg:col-span-5" onSubmit={(e) => e.preventDefault()}>
        {fields.map((f) => (
          <div key={f.key}>
            <label htmlFor={`${id}-${f.key}`} className="block text-body font-semibold text-white">
              {f.label}
            </label>
            <p id={`${id}-${f.key}-hint`} className="text-small text-fog">
              {f.hint}
            </p>
            <div className="mt-2 flex h-12 max-w-[16rem] items-center rounded-control border border-fog bg-rubber px-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-plate-yellow">
              {f.prefix ? <span className="mr-1 text-fog">{f.prefix}</span> : null}
              <input
                id={`${id}-${f.key}`}
                aria-describedby={`${id}-${f.key}-hint`}
                inputMode="numeric"
                autoComplete="off"
                value={values[f.key]}
                onChange={(e) => onChange(f.key, e.target.value)}
                className="w-full bg-transparent text-body text-white tabular outline-none"
              />
              {f.suffix ? <span className="ml-1 text-fog">{f.suffix}</span> : null}
            </div>
          </div>
        ))}
      </form>
      <div className="lg:col-span-7">
        <p className="text-body text-fog" id={`${id}-result-label`}>
          {resultLabel}
        </p>
        <output
          aria-live="polite"
          aria-labelledby={`${id}-result-label`}
          htmlFor={`${id}-members ${id}-feeRupees ${id}-latePercent`}
          className="mt-2 block font-display text-display font-extrabold [overflow-wrap:anywhere] text-plate-yellow tabular"
        >
          {formatINR(result)}
        </output>
        <p className="mt-3 text-small text-fog">{note}</p>
      </div>
    </div>
  );
}
