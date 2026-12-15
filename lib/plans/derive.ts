import type { Cycle, Plan, PlanFeature, PlansData, Price } from "./schema";

/** Billing periods in the order owners read them, with the labels the site uses. */
export const cycleOrder: Cycle[] = ["MONTHLY", "HALF_YEARLY", "YEARLY"];

export const cycleLabel: Record<Cycle, string> = {
  MONTHLY: "Monthly",
  HALF_YEARLY: "6 months",
  YEARLY: "Yearly",
};

/** URL form of a cycle, for ?period= on the pricing page. */
export const cycleSlug: Record<Cycle, string> = {
  MONTHLY: "monthly",
  HALF_YEARLY: "half-yearly",
  YEARLY: "yearly",
};

export function cycleFromSlug(slug: string | null | undefined): Cycle | undefined {
  return cycleOrder.find((c) => cycleSlug[c] === slug);
}

/** Every billing period offered by at least one plan, monthly first. */
export function availableCycles(plans: Plan[]): Cycle[] {
  const offered = new Set(plans.flatMap((p) => p.prices.map((x) => x.cycle)));
  return cycleOrder.filter((c) => offered.has(c));
}

export function priceFor(plan: Plan, cycle: Cycle): Price | undefined {
  return plan.prices.find((p) => p.cycle === cycle);
}

/** The largest saving any plan offers for a period, from the platform's own savingsPercent. */
export function maxSavingPercent(plans: Plan[], cycle: Cycle): number {
  return plans.reduce((max, plan) => Math.max(max, priceFor(plan, cycle)?.savingsPercent ?? 0), 0);
}

/** Lowest monthly-billed price: what "Plans from ₹X a month" means without a commitment. */
export function lowestMonthlyMinor(plans: Plan[]): number | undefined {
  const values = plans.map((p) => priceFor(p, "MONTHLY")?.amountMinor).filter((v): v is number => v !== undefined);
  return values.length ? Math.min(...values) : undefined;
}

export function billedLabel(price: Price): string {
  if (price.months === 1) return "billed monthly";
  if (price.months === 12) return "billed yearly";
  return `billed every ${price.months} months`;
}

export function gstNote(data: Pick<PlansData, "taxInclusive">): string {
  return data.taxInclusive ? "incl. GST" : "+ 18% GST";
}

/** Readable names for the platform's feature modules; unknown modules get a tidy version of the key. */
const moduleLabels: Record<string, string> = {
  ai: "AI copilot",
  automation: "Automation",
  branches: "Branches",
  classes: "Classes",
  crm: "Leads and CRM",
  engagement: "Member engagement",
  finance: "Finance",
  fitness: "Workouts and nutrition",
  members: "Members",
  messaging: "WhatsApp",
  payments: "Payments",
  pos: "Point of sale",
  reports: "Reports",
  staff: "Staff",
  trainers: "Personal training",
};

export function moduleLabel(module: string): string {
  if (moduleLabels[module]) return moduleLabels[module];
  const words = module.replace(/[_.-]+/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export interface FeatureGroup {
  module: string;
  label: string;
  /** Feature keys in API order. */
  keys: string[];
  /** Label per key, from the first plan that lists it. */
  labels: Record<string, string>;
}

/** Groups features by module, keeping the platform's order (every plan lists the same features). */
export function featureGroups(plans: Plan[]): FeatureGroup[] {
  const groups = new Map<string, FeatureGroup>();
  for (const plan of plans) {
    for (const f of plan.features) {
      let g = groups.get(f.module);
      if (!g) {
        g = { module: f.module, label: moduleLabel(f.module), keys: [], labels: {} };
        groups.set(f.module, g);
      }
      if (!g.labels[f.key]) {
        g.keys.push(f.key);
        g.labels[f.key] = f.label;
      }
    }
  }
  return [...groups.values()];
}

export function featureOf(plan: Plan, key: string): PlanFeature | undefined {
  return plan.features.find((f) => f.key === key);
}

/** A feature counts as included when it's available and true, or a quota above zero (or unlimited). */
export function isIncluded(f: PlanFeature | undefined): boolean {
  if (!f || f.status !== "available") return false;
  if (f.type === "BOOLEAN") return f.value === true;
  return f.value === null || (typeof f.value === "number" && f.value > 0);
}

/** Quotas such as active members or branches, shown as the plan's limits. */
export function planLimits(plan: Plan): PlanFeature[] {
  return plan.features.filter((f) => f.type === "QUOTA" && f.status === "available");
}

export interface PlanHighlights {
  /** "Everything in Starter, plus:" when the plan builds on the cheaper one. */
  basedOn?: string;
  items: { key: string; label: string }[];
}

/**
 * Up to `max` included features for a plan card. The cheapest plan lists what it includes;
 * the others list what they add over the plan before them.
 */
export function planHighlights(plans: Plan[], index: number, max = 6): PlanHighlights {
  const plan = plans[index];
  const previous = index > 0 ? plans[index - 1] : undefined;
  const items: PlanHighlights["items"] = [];
  for (const f of plan.features) {
    if (f.type !== "BOOLEAN" || !isIncluded(f)) continue;
    if (previous && isIncluded(featureOf(previous, f.key))) continue;
    items.push({ key: f.key, label: f.label });
    if (items.length >= max) break;
  }
  return { basedOn: previous?.name, items };
}
