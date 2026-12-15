import { describe, expect, it } from "vitest";
import { plansResponseSchema } from "@/lib/plans/schema";
import { rawFixture } from "./fixtures";

type Mutable = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

describe("plansResponseSchema", () => {
  it("accepts the platform's response", () => {
    const parsed = plansResponseSchema.safeParse(rawFixture());
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.plans.map((p) => p.code)).toEqual(["starter", "growth", "pro"]);
      expect(parsed.data.taxInclusive).toBe(true);
      expect(parsed.data.trial).toEqual({ days: 14, planCode: "starter" });
    }
  });

  it("drops fields it doesn't know", () => {
    const raw = rawFixture() as Mutable;
    raw.internal = "secret";
    const parsed = plansResponseSchema.safeParse(raw);
    expect(parsed.success).toBe(true);
    expect(parsed.success && "internal" in parsed.data).toBe(false);
  });

  it("rejects a negative amount", () => {
    const raw = rawFixture() as Mutable;
    raw.plans[0].prices[0].amountMinor = -100;
    expect(plansResponseSchema.safeParse(raw).success).toBe(false);
  });

  it("rejects an unknown billing cycle", () => {
    const raw = rawFixture() as Mutable;
    raw.plans[0].prices[0].cycle = "WEEKLY";
    expect(plansResponseSchema.safeParse(raw).success).toBe(false);
  });

  it("rejects a response with no plans", () => {
    const raw = rawFixture() as Mutable;
    raw.plans = [];
    expect(plansResponseSchema.safeParse(raw).success).toBe(false);
    delete raw.plans;
    expect(plansResponseSchema.safeParse(raw).success).toBe(false);
  });

  it("rejects an unknown feature type or status", () => {
    const raw = rawFixture() as Mutable;
    raw.plans[0].features[0].type = "TEXT";
    expect(plansResponseSchema.safeParse(raw).success).toBe(false);
    const raw2 = rawFixture() as Mutable;
    raw2.plans[0].features[0].status = "beta";
    expect(plansResponseSchema.safeParse(raw2).success).toBe(false);
  });

  it("accepts a null trial (trials switched off)", () => {
    const raw = rawFixture() as Mutable;
    raw.trial = null;
    expect(plansResponseSchema.safeParse(raw).success).toBe(true);
  });
});
