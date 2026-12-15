import { Check, ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { featureGroups, featureOf, type FeatureGroup } from "@/lib/plans/derive";
import type { Plan, PlanFeature } from "@/lib/plans/schema";

/** Owners read limits and the core desk modules first; anything else keeps the API's order after these. */
const groupOrder = [
  "members",
  "branches",
  "staff",
  "payments",
  "classes",
  "trainers",
  "crm",
  "messaging",
  "automation",
  "fitness",
  "engagement",
  "reports",
  "ai",
  "finance",
  "pos",
];

function sortGroups(groups: FeatureGroup[]): FeatureGroup[] {
  const rank = (m: string) => {
    const i = groupOrder.indexOf(m);
    return i === -1 ? groupOrder.length : i;
  };
  return [...groups].sort((a, b) => rank(a.module) - rank(b.module));
}

function NotIncluded() {
  return (
    <>
      <span aria-hidden="true" className="text-graphite">
        —
      </span>
      <span className="sr-only">Not included</span>
    </>
  );
}

/** One cell from the API's feature value. Coming-soon platform features show the API's text, never a tick. */
function cell(f: PlanFeature | undefined): ReactNode {
  if (!f) return <NotIncluded />;
  if (f.status === "coming_soon") {
    return f.value === true ? <span className="text-micro text-graphite">{f.display}</span> : <NotIncluded />;
  }
  if (f.type === "BOOLEAN") {
    return f.value === true ? (
      <>
        <Check aria-hidden="true" strokeWidth={2.25} className="inline size-5 text-plate-green" />
        <span className="sr-only">Included</span>
      </>
    ) : (
      <NotIncluded />
    );
  }
  if (f.value === 0) return <NotIncluded />;
  return f.display;
}

/**
 * Plan comparison built from the plans API, grouped by the platform's feature modules.
 * Desktop: one table, sticky plan header. Mobile: collapsible groups, horizontal scroll,
 * first column pinned.
 */
export function ComparisonTable({ plans }: { plans: Plan[] }) {
  const groups = sortGroups(featureGroups(plans));

  return (
    <div>
      {/* Desktop */}
      <table className="hidden w-full border-collapse text-small tabular lg:table">
        <caption className="sr-only">Compare Zemmer plans</caption>
        <thead>
          <tr>
            <th
              scope="col"
              className="sticky top-16 z-10 w-[34%] border-b border-steel bg-concrete py-4 text-left font-semibold"
            >
              <span className="sr-only">Feature</span>
            </th>
            {plans.map((plan) => (
              <th
                key={plan.code}
                scope="col"
                className="sticky top-16 z-10 border-b border-steel bg-concrete px-4 py-4 text-left text-body font-semibold"
              >
                {plan.name}
              </th>
            ))}
          </tr>
        </thead>
        {groups.map((group) => (
          <tbody key={group.module}>
            <tr>
              <th scope="colgroup" colSpan={plans.length + 1} className="pt-10 pb-3 text-left text-body font-semibold">
                {group.label}
              </th>
            </tr>
            {group.keys.map((key) => (
              <tr key={key} className="border-t border-steel">
                <th scope="row" className="py-3 pr-4 text-left font-medium">
                  {group.labels[key]}
                </th>
                {plans.map((plan) => (
                  <td key={plan.code} className="px-4 py-3">
                    {cell(featureOf(plan, key))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>

      {/* Mobile */}
      <div className="lg:hidden">
        {groups.map((group) => (
          <details key={group.module} open className="group border-b border-steel">
            <summary className="flex min-h-14 items-center justify-between gap-4 text-body font-semibold">
              {group.label}
              <ChevronDown
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-5 shrink-0 text-graphite transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <div
              className="relative -mx-4 overflow-x-auto pb-4 md:-mx-6"
              tabIndex={0}
              role="group"
              aria-label={`${group.label}, by plan`}
            >
              <table className="w-full min-w-[34rem] border-collapse text-small tabular">
                <caption className="sr-only">{group.label}, by plan</caption>
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="sticky left-0 z-10 w-40 bg-concrete py-2 pr-3 pl-4 text-left font-medium text-graphite md:pl-6"
                    >
                      <span className="sr-only">Feature</span>
                    </th>
                    {plans.map((plan) => (
                      <th key={plan.code} scope="col" className="px-3 py-2 text-left font-semibold">
                        {plan.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {group.keys.map((key) => (
                    <tr key={key} className="border-t border-steel">
                      <th
                        scope="row"
                        className="sticky left-0 z-10 w-40 bg-concrete py-3 pr-3 pl-4 text-left font-medium md:pl-6"
                      >
                        {group.labels[key]}
                      </th>
                      {plans.map((plan) => (
                        <td key={plan.code} className="px-3 py-3">
                          {cell(featureOf(plan, key))}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
