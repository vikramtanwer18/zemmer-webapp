import { describe, expect, it, vi } from "vitest";
import { loadPlans, plansEndpoint } from "@/lib/plans/load";
import { rawFixture } from "./fixtures";

const silent = () => {};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

/** The fixture with a recognisable generatedAt, so tests can tell live data from the snapshot. */
function payload(generatedAt: string) {
  return { ...rawFixture(), generatedAt };
}

const LIVE = "2026-11-21T10:00:00.000Z";
const SNAP = "2026-01-01T00:00:00.000Z";

describe("plansEndpoint", () => {
  it("builds the public plans URL", () => {
    expect(plansEndpoint("https://platform.zemmer.in/api/")).toBe(
      "https://platform.zemmer.in/api/public/v1/plans?currency=INR",
    );
  });
});

describe("loadPlans", () => {
  it("returns live data when the API answers with a valid payload", async () => {
    const fetchImpl = vi.fn(async () => jsonResponse(payload(LIVE)));
    const result = await loadPlans({
      apiUrl: "https://api.test",
      fetchImpl: fetchImpl as unknown as typeof fetch,
      snapshotData: payload(SNAP),
      log: silent,
    });
    expect(result.source).toBe("live");
    expect(result.data.generatedAt).toBe(LIVE);
    expect(fetchImpl).toHaveBeenCalledWith(
      "https://api.test/public/v1/plans?currency=INR",
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
  });

  it("falls back to the snapshot on HTTP 500", async () => {
    const result = await loadPlans({
      apiUrl: "https://api.test",
      fetchImpl: (async () => jsonResponse({ error: { code: "INTERNAL" } }, 500)) as typeof fetch,
      snapshotData: payload(SNAP),
      log: silent,
    });
    expect(result.source).toBe("snapshot");
    expect(result.data.generatedAt).toBe(SNAP);
  });

  it("falls back to the snapshot when the payload fails validation", async () => {
    const result = await loadPlans({
      apiUrl: "https://api.test",
      fetchImpl: (async () => jsonResponse({ plans: "nope" })) as typeof fetch,
      snapshotData: payload(SNAP),
      log: silent,
    });
    expect(result.source).toBe("snapshot");
  });

  it("falls back to the snapshot when the body isn't JSON", async () => {
    const result = await loadPlans({
      apiUrl: "https://api.test",
      fetchImpl: (async () => new Response("<html>Bad gateway</html>", { status: 200 })) as typeof fetch,
      snapshotData: payload(SNAP),
      log: silent,
    });
    expect(result.source).toBe("snapshot");
  });

  it("falls back to the snapshot when the API times out", async () => {
    // A fetch that never answers but honours AbortSignal, like the real one.
    const hangingFetch = ((_url: string, init?: RequestInit) =>
      new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => reject(init.signal?.reason ?? new Error("aborted")));
      })) as typeof fetch;

    const started = Date.now();
    const result = await loadPlans({
      apiUrl: "https://api.test",
      timeoutMs: 50,
      fetchImpl: hangingFetch,
      snapshotData: payload(SNAP),
      log: silent,
    });
    expect(result.source).toBe("snapshot");
    expect(Date.now() - started).toBeLessThan(2000);
  });

  it("falls back to the snapshot when the network fails or no URL is set", async () => {
    const failing = await loadPlans({
      apiUrl: "https://api.test",
      fetchImpl: (async () => {
        throw new TypeError("fetch failed");
      }) as typeof fetch,
      snapshotData: payload(SNAP),
      log: silent,
    });
    expect(failing.source).toBe("snapshot");

    const noUrl = await loadPlans({ snapshotData: payload(SNAP), log: silent });
    expect(noUrl.source).toBe("snapshot");
  });

  it("throws when the API is down and the snapshot is invalid, so the build fails", async () => {
    await expect(
      loadPlans({
        apiUrl: "https://api.test",
        fetchImpl: (async () => jsonResponse({}, 503)) as typeof fetch,
        snapshotData: { plans: [] },
        log: silent,
      }),
    ).rejects.toThrow(/snapshot\.json is invalid/);
  });

  it("uses the committed snapshot by default", async () => {
    const result = await loadPlans({ log: silent });
    expect(result.source).toBe("snapshot");
    expect(result.data.plans.map((p) => p.code)).toEqual(["starter", "growth", "pro"]);
  });

  it("logs why it fell back", async () => {
    const log = vi.fn();
    await loadPlans({
      apiUrl: "https://api.test",
      fetchImpl: (async () => jsonResponse({}, 502)) as typeof fetch,
      snapshotData: payload(SNAP),
      log,
    });
    expect(log).toHaveBeenCalledWith(expect.stringContaining("HTTP 502"));
  });
});
