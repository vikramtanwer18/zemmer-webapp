import { expect, test } from "@playwright/test";

const indexable = [
  "/",
  "/solutions/studios",
  "/solutions/multi-branch",
  "/product/branches",
  "/blog",
  "/blog/gym-management-software-guide",
  "/blog/gym-member-renewals",
  "/blog/gym-billing-and-pending-dues",
  "/blog/qr-attendance-for-gyms",
  "/blog/multi-branch-gym-management",
  "/blog/move-gym-members-from-excel-to-csv",
];

test("Google ownership verification file and title metadata", async ({ page, request }) => {
  const verification = await request.get("/googlefda6701f4c5d8c54.html");
  expect(verification.status()).toBe(200);
  expect((await verification.text()).trim()).toBe("google-site-verification: googlefda6701f4c5d8c54.html");

  await page.goto("/");
  await expect(page.locator('meta[name="google-site-verification"]')).toHaveAttribute(
    "content",
    "Dj_gOFJRX36SXeqsvWfN0qYDM1sGTVLBOlqiicJHJIo",
  );
  await expect(page).toHaveTitle("Best Gym Management Software in India | Zemmer");
  await expect(page.locator("h1")).toContainText("Gym Management Software");
});

test("all new SEO URLs are indexable and have unique marketing metadata", async ({ page, request }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Verify metadata once");
  test.setTimeout(120_000);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml).not.toContain("/solutions/gym-management-software-jaipur");
  const titles = new Set<string>();

  for (const path of indexable) {
    const canonical = path === "/" ? "https://zemmer.in" : `https://zemmer.in${path}`;
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    const actualCanonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(actualCanonical?.replace(/\/$/, "")).toBe(canonical);
    expect(xml).toContain(actualCanonical!);
    const title = await page.title();
    expect(title).toContain("Zemmer");
    expect(titles.has(title), path).toBe(false);
    titles.add(title);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description && description.length).toBeGreaterThan(0);
    expect(description!.length).toBeLessThanOrEqual(155);
    const robots = await page.locator('meta[name="robots"]').all();
    for (const element of robots) expect(await element.getAttribute("content")).not.toContain("noindex");
  }
});

test("www redirect preserves the path and tracking query", async ({ request }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop" || !!process.env.PLAYWRIGHT_BASE_URL, "Local redirect check");
  const response = await request.get("/pricing?utm_source=seo-test", {
    headers: { Host: "www.zemmer.in" },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(308);
  expect(response.headers()["location"]).toBe("https://zemmer.in/pricing?utm_source=seo-test");
});

test("homepage schema and national solution page fit the viewport", async ({ page }) => {
  await page.goto("/");
  const structuredData = await page.locator('script[type="application/ld+json"]').allTextContents();
  const types = structuredData.flatMap((script) => {
    const value = JSON.parse(script);
    return (Array.isArray(value) ? value : [value]).map((item) => item["@type"]);
  });
  expect(types).toContain("WebSite");
  expect(types).toContain("Organization");

  for (const route of ["/", "/solutions/studios", "/blog"]) {
    await page.goto(route);
    await expect(page.locator("h1")).toBeVisible();
    const noOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
    expect(noOverflow, route).toBe(true);
  }
});

test("removed city-specific page is not served or linked", async ({ page }) => {
  const response = await page.goto("/solutions/gym-management-software-jaipur");
  // A cold streamed dynamic not-found response may use HTTP 200. Next renders its 404 UI
  // and injects noindex regardless of whether the response has begun streaming.
  expect([200, 404]).toContain(response?.status());
  await expect(page.getByRole("heading", { name: "This page skipped leg day." })).toBeVisible();
  await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toHaveAttribute("content", /noindex/);
  await page.goto("/");
  await expect(page.locator('a[href="/solutions/gym-management-software-jaipur"]')).toHaveCount(0);
});
