import snapshot from "@/content/plans.snapshot.json";
import type { PlansData } from "@/lib/plans/schema";

/** A deep copy of the committed snapshot (the platform's last good response), safe to mutate. */
export function plansFixture(): PlansData {
  return structuredClone(snapshot) as PlansData;
}

export function rawFixture(): Record<string, unknown> {
  return structuredClone(snapshot) as unknown as Record<string, unknown>;
}
