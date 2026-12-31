import { describe, expect, it } from "vitest";
import { PLAN_EXTRAS, planExtras } from "@/content/plan-extras";
import snapshot from "@/content/plans.snapshot.json";

describe("plan card extras", () => {
  it("covers every plan the platform sells, and nothing else", () => {
    const codes = snapshot.plans.map((p) => p.code).sort();
    expect(Object.keys(PLAN_EXTRAS).sort()).toEqual(codes);
  });

  it("uses keys that can't clash with API feature keys or each other", () => {
    const keys = Object.values(PLAN_EXTRAS).flatMap((list) => list.map((x) => x.key));
    expect(new Set(keys).size).toBe(keys.length);
    for (const key of keys) expect(key.startsWith("extra.")).toBe(true);
  });

  it("returns nothing for an unknown plan", () => {
    expect(planExtras("enterprise")).toEqual([]);
    expect(planExtras("pro").map((x) => x.label)).toContain("Priority customer support");
  });
});
