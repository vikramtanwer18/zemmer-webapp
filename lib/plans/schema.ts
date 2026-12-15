import { z } from "zod";

/**
 * GET {PLATFORM_API_URL}/public/v1/plans, as served by zemmer-monorepo
 * (packages/core/src/saas-billing/public-plans.ts, docs/API_DESIGN.md).
 * Money is integer paise; prices include GST when `taxInclusive` is true.
 */

export const cycleSchema = z.enum(["MONTHLY", "HALF_YEARLY", "YEARLY"]);
export type Cycle = z.infer<typeof cycleSchema>;

const paise = z.number().int().nonnegative();

export const priceSchema = z.object({
  cycle: cycleSchema,
  months: z.number().int().positive(),
  amountMinor: paise,
  display: z.string(),
  /** The cycle price spread per month. */
  monthlyEquivalentMinor: paise,
  monthlyEquivalentDisplay: z.string(),
  /** Saving against paying monthly for the same months, whole percent. */
  savingsPercent: z.number().int().min(0).max(100),
});
export type Price = z.infer<typeof priceSchema>;

export const featureSchema = z.object({
  key: z.string().min(1),
  label: z.string().min(1),
  module: z.string().min(1),
  type: z.enum(["BOOLEAN", "QUOTA"]),
  /** BOOLEAN: true/false. QUOTA: a number, or null for unlimited. */
  value: z.union([z.boolean(), z.number(), z.null()]),
  display: z.string(),
  status: z.enum(["available", "coming_soon"]),
});
export type PlanFeature = z.infer<typeof featureSchema>;

export const planSchema = z.object({
  code: z.string().regex(/^[a-z0-9_-]+$/),
  name: z.string().min(1),
  description: z.string().nullable(),
  currency: z.string().length(3),
  prices: z.array(priceSchema).min(1),
  features: z.array(featureSchema),
});
export type Plan = z.infer<typeof planSchema>;

export const plansResponseSchema = z.object({
  plans: z.array(planSchema).min(1),
  taxInclusive: z.boolean(),
  trial: z.object({ days: z.number().int().positive(), planCode: z.string() }).nullable(),
  generatedAt: z.iso.datetime({ offset: true }),
});

export type PlansData = z.infer<typeof plansResponseSchema>;

/** Where the data on the page came from. Shown nowhere publicly; useful in logs and tests. */
export type PlansSource = "live" | "snapshot";
