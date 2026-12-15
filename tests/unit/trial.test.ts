import { describe, expect, it } from "vitest";
import { signupUrl } from "@/lib/links";
import { trialLine } from "@/lib/plans/trial";

describe("trialLine", () => {
  it("builds the line from the API's trial days", () => {
    expect(trialLine({ days: 14, planCode: "starter" })).toBe("14-day free trial. No card needed.");
  });

  it("is empty when the platform has trials off", () => {
    expect(trialLine(null)).toBe("");
  });
});

describe("signupUrl", () => {
  it("goes to the platform's sign-up page with website UTM and the plan as utm_content", () => {
    const url = new URL(signupUrl({ location: "pricing-card", plan: "growth" }));
    expect(url.pathname).toBe("/sign-up");
    expect(url.searchParams.get("utm_source")).toBe("website");
    expect(url.searchParams.get("utm_medium")).toBe("cta");
    expect(url.searchParams.get("utm_campaign")).toBe("pricing-card");
    expect(url.searchParams.get("utm_content")).toBe("growth");
  });

  it("leaves utm_content out when no plan is given", () => {
    expect(new URL(signupUrl({ location: "header" })).searchParams.has("utm_content")).toBe(false);
  });
});
