import type { PlanFeature } from "@/lib/plans/schema";

/** "Active members" → "active members", but keeps "AI …" and "WhatsApp …" as written. */
export function lowerLabel(label: string): string {
  const first = label.split(" ")[0] ?? "";
  if (/[A-Z]/.test(first.slice(1))) return label;
  return label.charAt(0).toLowerCase() + label.slice(1);
}

/** "Branches" with a value of 1 → "branch". Only the first word changes. */
function singular(label: string): string {
  const [first, ...rest] = label.split(" ");
  const one = /(ch|sh|x|ss)es$/i.test(first) ? first.slice(0, -2) : first.replace(/s$/i, "");
  return [one, ...rest].join(" ");
}

/** A quota as a card line: "300 active members", "Unlimited branches", "1 branch". */
export function limitText(feature: PlanFeature): string {
  const label = lowerLabel(feature.label);
  if (feature.value === null) return `Unlimited ${label}`;
  return `${feature.display} ${feature.value === 1 ? singular(label) : label}`;
}
