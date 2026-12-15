import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { serverEnv } from "@/lib/env.server";
import { loadPlans } from "./load";
import type { PlansData } from "./schema";

export const PLANS_TAG = "plans";

/**
 * The only way components read plans (CLAUDE.md §7). Cached for an hour and tagged
 * `plans`, so POST /api/revalidate refreshes it when the platform changes a plan.
 */
export async function getPlans(): Promise<PlansData> {
  "use cache";
  cacheLife("hours");
  cacheTag(PLANS_TAG);

  const env = serverEnv();
  const { data } = await loadPlans({ apiUrl: env.PLATFORM_API_URL, timeoutMs: env.PLANS_API_TIMEOUT_MS });
  return data;
}

export type { PlansData, Plan, Price, Cycle, PlanFeature } from "./schema";
