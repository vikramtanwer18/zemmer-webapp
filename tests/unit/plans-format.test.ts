import { describe, expect, it } from "vitest";
import { formatCount, formatINR, formatLimit } from "@/lib/plans/format";

describe("formatINR", () => {
  it("formats whole rupees without paise", () => {
    expect(formatINR(149900)).toBe("₹1,499");
    expect(formatINR(0)).toBe("₹0");
  });

  it("uses Indian digit grouping", () => {
    expect(formatINR(12345600)).toBe("₹1,23,456");
    expect(formatINR(1798800)).toBe("₹17,988");
    expect(formatINR(1234567800)).toBe("₹1,23,45,678");
  });

  it("shows paise when the amount has them", () => {
    expect(formatINR(48650)).toBe("₹486.50");
    expect(formatINR(637201)).toBe("₹6,372.01");
  });

  it("rejects non-numbers", () => {
    expect(() => formatINR(Number.NaN)).toThrow();
  });
});

describe("formatCount and formatLimit", () => {
  it("groups counts the Indian way", () => {
    expect(formatCount(123456)).toBe("1,23,456");
  });

  it("treats null as unlimited", () => {
    expect(formatLimit(null, "branch", "branches")).toBe("Unlimited branches");
  });

  it("pluralises", () => {
    expect(formatLimit(1, "branch", "branches")).toBe("1 branch");
    expect(formatLimit(1000, "active member")).toBe("1,000 active members");
  });
});
