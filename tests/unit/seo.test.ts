import { describe, expect, it } from "vitest";
import { features } from "@/content/features";
import { pageSeo, type PageSeo } from "@/content/seo";
import { site } from "@/content/site";
import { solutions, solutionsForModule } from "@/content/solutions";
import { SITE_URL } from "@/lib/env";
import { absoluteUrl, routeMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, organizationJsonLd, softwareJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import { budgetFaq, pricingDescription } from "@/lib/seo/pricing";
import { plansFixture } from "./fixtures";

const entries: [string, PageSeo][] = Object.entries(pageSeo);
const fullTitle = (title: string) => `${title} | ${site.name}`;

/** Every keyword the site targets, and the one page responsible for it. */
const targets: Record<string, string> = {
  "gym management software": "/",
  "gym management software India": "/",
  "best gym management software in India": "/",
  "AI gym management software": "/",
  "gym billing software": "/product/billing",
  "gym membership management software": "/product/members",
  "gym attendance software": "/product/attendance",
  "gym CRM software": "/product/leads",
  "gym WhatsApp automation software": "/product/whatsapp",
  "affordable gym management software": "/pricing",
  "gym management software under ₹500": "/pricing",
  "fitness studio management software": "/solutions/studios",
};

describe("SEO registry", () => {
  it("covers every module and solution page", () => {
    for (const f of features) expect(pageSeo).toHaveProperty([`/product/${f.slug}`]);
    for (const s of solutions) expect(pageSeo).toHaveProperty([`/solutions/${s.slug}`]);
  });

  it.each(entries)("%s has a title and description of the right length", (path, seo) => {
    const length = fullTitle(seo.title).length;
    // The home title was set by Zemmer and is a little shorter.
    expect(length).toBeGreaterThanOrEqual(path === "/" ? 40 : 50);
    expect(length).toBeLessThanOrEqual(60);
    expect(seo.description.length).toBeGreaterThanOrEqual(140);
    expect(seo.description.length).toBeLessThanOrEqual(155);
  });

  it("never repeats a title, a description or a keyword across pages", () => {
    const unique = (values: string[]) => expect(new Set(values).size).toBe(values.length);
    unique(entries.map(([, s]) => s.title.toLowerCase()));
    unique(entries.map(([, s]) => s.description.toLowerCase()));
    unique(entries.flatMap(([, s]) => [s.keywords.primary, ...s.keywords.secondary]).map((k) => k.toLowerCase()));
  });

  it.each(Object.entries(targets))("targets “%s” on %s", (keyword, path) => {
    const owners = entries.filter(([, s]) => [s.keywords.primary, ...s.keywords.secondary].includes(keyword));
    expect(owners.map(([p]) => p)).toEqual([path]);
  });

  it("never types a price or a trial length", () => {
    for (const [, s] of entries) expect(`${s.title} ${s.description}`).not.toMatch(/₹|\bRs\b|\d+-day/);
  });
});

describe("routeMetadata", () => {
  it("uses the home page title and description Zemmer chose", () => {
    const meta = routeMetadata("/");
    expect(meta.title).toEqual({ absolute: "Best Gym Management Software in India | Zemmer" });
    expect(meta.description).toBe(
      "Manage gym memberships, attendance, billing, CRM and WhatsApp automation with Zemmer. Start your free trial with AI-powered gym management software.",
    );
    expect(meta.alternates?.canonical).toBe(SITE_URL);
  });

  it("sets canonical, Open Graph and Twitter from the same entry", () => {
    const meta = routeMetadata("/product/billing");
    const title = fullTitle(pageSeo["/product/billing"].title);
    expect(meta.alternates?.canonical).toBe(`${SITE_URL}/product/billing`);
    expect(meta.openGraph).toMatchObject({ title, url: `${SITE_URL}/product/billing`, locale: "en_IN" });
    expect(meta.twitter).toMatchObject({ card: "summary_large_image", title });
    expect(meta.robots).toBeUndefined();
  });

  it("marks a page noindex when asked", () => {
    expect(routeMetadata("/customers", { noindex: true }).robots).toEqual({ index: false, follow: true });
  });
});

describe("pricing copy", () => {
  it("quotes the lowest monthly price from the plans", () => {
    const data = plansFixture();
    data.plans[0].prices[0].amountMinor = 45_000;
    const description = pricingDescription(data);
    expect(description).toContain("from ₹450 a month incl. GST");
    expect(description.length).toBeGreaterThanOrEqual(140);
    expect(description.length).toBeLessThanOrEqual(155);
  });

  it("falls back to copy without a price when no plan is billed monthly", () => {
    const data = plansFixture();
    for (const p of data.plans) p.prices = p.prices.filter((x) => x.cycle !== "MONTHLY");
    expect(pricingDescription(data)).toBe(pageSeo["/pricing"].description);
    expect(budgetFaq(data)).toEqual([]);
  });

  it("answers the under-₹500 question only while a plan costs less, GST included", () => {
    const cheap = plansFixture();
    cheap.plans[0].prices[0].amountMinor = 49_900;
    const [item] = budgetFaq(cheap);
    expect(item.q).toBe("Is there gym management software under ₹500 a month?");
    expect(item.a).toContain(`${cheap.plans[0].name} plan is ₹499 a month incl. GST`);

    const atLimit = plansFixture();
    for (const p of atLimit.plans) for (const x of p.prices) x.amountMinor = 50_000;
    expect(budgetFaq(atLimit)).toEqual([]);

    expect(budgetFaq({ ...cheap, taxInclusive: false })).toEqual([]);
  });
});

describe("structured data", () => {
  it("describes the organisation with the details in content/site.ts", () => {
    const org = organizationJsonLd();
    expect(org.telephone).toBe(site.contact.phone);
    const { street, city, region } = site.company.postalAddress;
    for (const part of [street, city, region]) expect(site.company.address).toContain(part);
    // An empty sameAs is noise: it appears once social links exist.
    expect("sameAs" in org).toBe(site.social.length > 0);
    expect(websiteJsonLd().publisher["@id"]).toBe(org["@id"]);
  });

  it("builds one offer per plan and billing period from the plans, with no invented rating", () => {
    const data = plansFixture();
    const app = softwareJsonLd(data);
    expect(app.offers).toHaveLength(data.plans.reduce((n, p) => n + p.prices.length, 0));
    expect(app.offers[0]).toMatchObject({
      price: (data.plans[0].prices[0].amountMinor / 100).toFixed(2),
      priceCurrency: "INR",
    });
    expect(app.featureList).toContain("Billing, GST & payments");
    expect(app).not.toHaveProperty("aggregateRating");
    expect(app).not.toHaveProperty("review");
  });

  it("numbers breadcrumbs from the home page with absolute URLs", () => {
    const crumbs = breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Pricing", path: "/pricing" },
    ]);
    expect(crumbs.itemListElement.map((i) => [i.position, i.item])).toEqual([
      [1, SITE_URL],
      [2, absoluteUrl("/pricing")],
    ]);
  });
});

it("links each module to the solution pages that use it", () => {
  expect(solutionsForModule("classes").map((s) => s.slug)).toContain("studios");
  expect(solutionsForModule("branches").map((s) => s.slug)).toEqual(["multi-branch"]);
  expect(solutionsForModule("nope")).toEqual([]);
});
