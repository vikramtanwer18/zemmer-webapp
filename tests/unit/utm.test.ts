import { describe, expect, it } from "vitest";
import { applyAttributionToUrl, decodeAttribution, encodeAttribution, hasUtm, utmFromSearch } from "@/lib/utm";

describe("utmFromSearch", () => {
  it("picks UTM keys and ignores the rest", () => {
    expect(utmFromSearch("?utm_source=google&utm_medium=cpc&gclid=abc&utm_campaign=pune")).toEqual({
      utm_source: "google",
      utm_medium: "cpc",
      utm_campaign: "pune",
    });
  });

  it("skips empty values and trims long ones", () => {
    const out = utmFromSearch(new URLSearchParams({ utm_source: " ", utm_term: "x".repeat(300) }));
    expect(out.utm_source).toBeUndefined();
    expect(out.utm_term).toHaveLength(120);
  });
});

describe("attribution cookie", () => {
  it("round-trips through encode and decode", () => {
    const attr = { utm_source: "instagram", landing: "/pricing?x=1", ts: 1730000000000 };
    expect(decodeAttribution(encodeAttribution(attr))).toEqual(attr);
  });

  it("returns undefined for garbage", () => {
    expect(decodeAttribution(undefined)).toBeUndefined();
    expect(decodeAttribution("%E0%A4%A")).toBeUndefined();
    expect(decodeAttribution("not-json")).toBeUndefined();
    expect(decodeAttribution(encodeURIComponent(JSON.stringify({ utm_source: 42 })))).toBeUndefined();
  });

  it("knows when UTM values are present", () => {
    expect(hasUtm({ landing: "/" })).toBe(false);
    expect(hasUtm({ utm_medium: "email" })).toBe(true);
  });
});

describe("applyAttributionToUrl", () => {
  const href =
    "https://app.example.in/signup?plan=growth&period=annual&utm_source=website&utm_medium=cta&utm_campaign=pricing-card";

  it("keeps plan and period and swaps in the visitor's UTM", () => {
    const url = new URL(applyAttributionToUrl(href, { utm_source: "google", utm_campaign: "diwali" }));
    expect(url.searchParams.get("plan")).toBe("growth");
    expect(url.searchParams.get("period")).toBe("annual");
    expect(url.searchParams.get("utm_source")).toBe("google");
    expect(url.searchParams.get("utm_campaign")).toBe("diwali");
    expect(url.searchParams.get("utm_medium")).toBeNull();
  });

  it("leaves the link alone without UTM", () => {
    expect(applyAttributionToUrl(href, { landing: "/" })).toBe(href);
    expect(applyAttributionToUrl(href, undefined)).toBe(href);
  });
});
