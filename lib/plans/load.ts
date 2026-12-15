import snapshot from "@/content/plans.snapshot.json";
import { plansResponseSchema, type PlansData, type PlansSource } from "./schema";

export interface LoadPlansOptions {
  /** e.g. https://platform.zemmer.in/api (production) or http://localhost:3001/api (development). */
  apiUrl?: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  /** Overridable in tests. */
  snapshotData?: unknown;
  log?: (message: string) => void;
}

export interface LoadedPlans {
  data: PlansData;
  source: PlansSource;
}

export function plansEndpoint(apiUrl: string) {
  return `${apiUrl.replace(/\/+$/, "")}/public/v1/plans?currency=INR`;
}

function fromSnapshot(snapshotData: unknown, reason: string, log: (m: string) => void): LoadedPlans {
  log(`[plans] using snapshot: ${reason}`);
  const parsed = plansResponseSchema.safeParse(snapshotData);
  if (!parsed.success) {
    // Never deploy an empty pricing page (plan §4.2): fail loudly instead.
    throw new Error(
      `[plans] API unavailable (${reason}) and content/plans.snapshot.json is invalid: ${parsed.error.message}`,
    );
  }
  return { data: parsed.data, source: "snapshot" };
}

/**
 * Loads plans without any Next.js caching, so it can be unit tested.
 * Order: the platform API (timeout + Zod validation) → the committed snapshot of its last good response.
 */
export async function loadPlans(options: LoadPlansOptions): Promise<LoadedPlans> {
  const log = options.log ?? ((m: string) => console.warn(m));
  const snapshotData = options.snapshotData ?? snapshot;

  if (!options.apiUrl) {
    return fromSnapshot(snapshotData, "PLATFORM_API_URL is not set", log);
  }

  const fetchImpl = options.fetchImpl ?? fetch;
  try {
    const response = await fetchImpl(plansEndpoint(options.apiUrl), {
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(options.timeoutMs ?? 5000),
    });
    if (!response.ok) {
      return fromSnapshot(snapshotData, `HTTP ${response.status}`, log);
    }
    const parsed = plansResponseSchema.safeParse(await response.json());
    if (!parsed.success) {
      return fromSnapshot(snapshotData, `invalid response: ${parsed.error.message}`, log);
    }
    return { data: parsed.data, source: "live" };
  } catch (error) {
    const reason = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
    return fromSnapshot(snapshotData, reason, log);
  }
}
