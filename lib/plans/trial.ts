import type { PlansData } from "./schema";

/**
 * "14-day free trial. No card needed." Days come from the plans API. The platform's sign-up
 * never asks for a card (zemmer-monorepo apps/web sign-up and onboarding), so that part is fixed.
 */
export function trialLine(trial: PlansData["trial"]): string {
  return trial ? `${trial.days}-day free trial. No card needed.` : "";
}
