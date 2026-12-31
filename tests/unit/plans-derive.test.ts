import { describe, expect, it } from "vitest";
import { limitText, lowerLabel } from "@/components/pricing/limit-text";
import {
  availableCycles,
  billedLabel,
  cycleFromSlug,
  cycleOrder,
  cycleSlug,
  featureGroups,
  featureOf,
  gstNote,
  isIncluded,
  lowestMonthlyMinor,
  maxSavingPercent,
  planHighlights,
  planLimits,
  priceFor,
} from "@/lib/plans/derive";
import { plansFixture } from "./fixtures";

const data = plansFixture();
const [starter, growth, pro] = data.plans;

describe("billing periods", () => {
  it("lists offered cycles monthly first", () => {
    expect(availableCycles(data.plans)).toEqual(["MONTHLY", "HALF_YEARLY", "YEARLY"]);
    const onlyYearly = plansFixture().plans.map((p) => ({
      ...p,
      prices: p.prices.filter((x) => x.cycle === "YEARLY"),
    }));
    expect(availableCycles(onlyYearly)).toEqual(["YEARLY"]);
  });

  it("round-trips URL slugs", () => {
    for (const c of cycleOrder) expect(cycleFromSlug(cycleSlug[c])).toBe(c);
    expect(cycleFromSlug("annual")).toBeUndefined();
    expect(cycleFromSlug(null)).toBeUndefined();
  });

  it("uses the platform's savings", () => {
    expect(maxSavingPercent(data.plans, "YEARLY")).toBe(17);
    expect(maxSavingPercent(data.plans, "HALF_YEARLY")).toBe(10);
    expect(maxSavingPercent(data.plans, "MONTHLY")).toBe(0);
  });

  it("finds the lowest monthly price", () => {
    // Compared with the plan itself, not a typed amount, so a price change doesn't break it.
    const cheapest = priceFor(starter, "MONTHLY")!.amountMinor;
    expect(cheapest).toBeLessThan(priceFor(growth, "MONTHLY")!.amountMinor);
    expect(lowestMonthlyMinor([...data.plans].reverse())).toBe(cheapest);
    expect(lowestMonthlyMinor([])).toBeUndefined();
  });

  it("labels the billing", () => {
    expect(billedLabel(priceFor(growth, "MONTHLY")!)).toBe("billed monthly");
    expect(billedLabel(priceFor(growth, "HALF_YEARLY")!)).toBe("billed every 6 months");
    expect(billedLabel(priceFor(growth, "YEARLY")!)).toBe("billed yearly");
  });

  it("states the tax as the API says", () => {
    expect(gstNote({ taxInclusive: true })).toBe("incl. GST");
    expect(gstNote({ taxInclusive: false })).toBe("+ 18% GST");
  });
});

describe("features", () => {
  it("groups by module in the API's order, each key once", () => {
    const groups = featureGroups(data.plans);
    expect(groups[0].module).toBe("ai");
    const messaging = groups.find((g) => g.module === "messaging")!;
    expect(messaging.label).toBe("WhatsApp");
    expect(messaging.keys).toEqual(["whatsapp.enabled", "whatsapp.monthly_messages"]);
    const allKeys = groups.flatMap((g) => g.keys);
    expect(new Set(allKeys).size).toBe(allKeys.length);
    expect(allKeys).toHaveLength(starter.features.length);
  });

  it("never counts a coming-soon feature as included", () => {
    const expenses = featureOf(pro, "expenses.enabled");
    expect(expenses?.value).toBe(true);
    expect(isIncluded(expenses)).toBe(false);
  });

  it("treats unlimited quotas as included and zero as not", () => {
    expect(isIncluded(featureOf(pro, "members.max"))).toBe(true);
    expect(isIncluded(featureOf(starter, "whatsapp.monthly_messages"))).toBe(false);
  });

  it("lists quotas as limits", () => {
    expect(planLimits(starter).map((f) => f.key)).toEqual([
      "ai.monthly_queries",
      "branches.max",
      "members.max",
      "whatsapp.monthly_messages",
      "staff.max",
    ]);
  });

  it("highlights what each plan adds over the cheaper one", () => {
    const first = planHighlights(data.plans, 0);
    expect(first.basedOn).toBeUndefined();
    expect(first.items.map((i) => i.key)).toEqual(["classes.enabled", "online_payments.enabled"]);

    const second = planHighlights(data.plans, 1);
    expect(second.basedOn).toBe("Starter");
    const keys = second.items.map((i) => i.key);
    expect(keys).toContain("crm.enabled");
    expect(keys).toContain("ai.copilot");
    expect(keys).not.toContain("classes.enabled");
    expect(keys.length).toBeLessThanOrEqual(6);

    const third = planHighlights(data.plans, 2).items.map((i) => i.key);
    // Pro adds only bigger limits over Growth (shown in its limits list) and coming-soon modules,
    // which are never highlighted as included.
    expect(third).toEqual([]);
  });
});

describe("limit lines", () => {
  it("reads naturally", () => {
    expect(limitText(featureOf(starter, "members.max")!)).toBe("150 active members");
    expect(limitText(featureOf(starter, "branches.max")!)).toBe("1 branch");
    expect(limitText(featureOf(pro, "branches.max")!)).toBe("10 branches");
    expect(limitText(featureOf(growth, "whatsapp.monthly_messages")!)).toBe("2,000 WhatsApp messages per month");
  });

  it("keeps brand and acronym capitals", () => {
    expect(lowerLabel("AI copilot questions per month")).toBe("AI copilot questions per month");
    expect(lowerLabel("WhatsApp messages per month")).toBe("WhatsApp messages per month");
    expect(lowerLabel("Active members")).toBe("active members");
  });
});
