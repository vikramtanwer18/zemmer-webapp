import { getPlans } from "@/lib/plans";
import { trialLine } from "@/lib/plans/trial";
import { cx } from "./cx";

/** "14-day free trial. No card needed." — always from the plans API. */
export async function TrialLine({ className }: { className?: string }) {
  const { trial } = await getPlans();
  return <p className={cx("text-small", className)}>{trialLine(trial)}</p>;
}
