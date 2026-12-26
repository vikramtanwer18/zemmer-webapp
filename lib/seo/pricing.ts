import { limitText } from "@/components/pricing/limit-text";
import { pageSeo } from "@/content/seo";
import type { FaqItem } from "@/content/types";
import { gstNote, isIncluded, planLimits, priceFor } from "@/lib/plans/derive";
import { formatINR } from "@/lib/plans/format";
import type { Plan, PlansData } from "@/lib/plans/schema";

/**
 * Search copy that quotes a price. It is built from the plans API, so a price change on the
 * platform changes it too, and a claim that stops being true disappears.
 */

/** "Gym management software under ₹500" is a real search; the page answers it only while a plan qualifies. */
const BUDGET_MINOR = 50_000;

function cheapestMonthly(plans: Plan[]): { plan: Plan; amountMinor: number } | undefined {
  return plans
    .flatMap((plan) => {
      const price = priceFor(plan, "MONTHLY");
      return price ? [{ plan, amountMinor: price.amountMinor }] : [];
    })
    .sort((a, b) => a.amountMinor - b.amountMinor)[0];
}

export function pricingDescription(data: PlansData): string {
  const cheapest = cheapestMonthly(data.plans);
  if (!cheapest) return pageSeo["/pricing"].description;
  const price = `${formatINR(cheapest.amountMinor)} a month ${gstNote(data)}`;
  return `Affordable gym management software from ${price}. Compare Zemmer plans by members, branches and features, then start a free trial.`;
}

/** The under-₹500 question for the pricing FAQ, or nothing when no plan costs less than that. */
export function budgetFaq(data: PlansData): FaqItem[] {
  const cheapest = cheapestMonthly(data.plans);
  // A price before tax isn't what the owner pays, so it can't support an "under ₹500" answer.
  if (!cheapest || !data.taxInclusive || cheapest.amountMinor >= BUDGET_MINOR) return [];
  const { plan, amountMinor } = cheapest;
  const limits = planLimits(plan)
    .filter(isIncluded)
    .map((f) => limitText(f).replace(/\s*\(.*\)$/, ""));
  const includes = limits.length ? ` It includes ${new Intl.ListFormat("en-GB").format(limits)}.` : "";
  return [
    {
      q: `Is there gym management software under ${formatINR(BUDGET_MINOR)} a month?`,
      a: `Yes. Zemmer's ${plan.name} plan is ${formatINR(amountMinor)} a month ${gstNote(data)}, billed monthly.${includes} Compare the plans above to see what the bigger ones add.`,
    },
  ];
}
