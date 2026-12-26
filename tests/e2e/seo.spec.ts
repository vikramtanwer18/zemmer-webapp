import { expect, test, type APIRequestContext } from "@playwright/test";

/**
 * SEO of every public page, read the way a crawler that doesn't run JavaScript sees it.
 * The list comes from the sitemap, so a new page is checked without touching this file.
 */
test.use({ javaScriptEnabled: false });

test.beforeEach(() => {
  test.skip(test.info().project.name !== "desktop", "The HTML is the same at every width");
});

interface JsonLdNode {
  "@type": string;
  [key: string]: unknown;
}

async function sitemapUrls(request: APIRequestContext): Promise<URL[]> {
  const xml = await (await request.get("/sitemap.xml")).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]));
}

test("every page in the sitemap has complete, unique metadata and a sound outline", async ({ page, request }) => {
  test.setTimeout(120_000);
  const urls = await sitemapUrls(request);
  expect(urls.length).toBeGreaterThan(20);
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();

  for (const url of urls) {
    const path = url.pathname;
    await test.step(path, async () => {
      const response = await page.goto(path, { waitUntil: "domcontentloaded" });
      expect(response?.status(), path).toBe(200);
      expect(response?.headers()["x-robots-tag"] ?? "", path).not.toContain("noindex");

      const attr = async (selector: string, name = "content") => {
        const found = page.locator(selector);
        await expect(found, `${path}: ${selector}`).toHaveCount(1);
        return (await found.getAttribute(name)) ?? "";
      };

      // Title and description, in <head>.
      const title = await page.locator("head > title").textContent();
      const description = await attr('head > meta[name="description"]');
      expect(title, path).toMatch(/ \| Zemmer$/);
      expect(title!.length, `${path}: title length`).toBeGreaterThanOrEqual(path === "/" ? 40 : 50);
      expect(title!.length, `${path}: title length`).toBeLessThanOrEqual(60);
      expect(description.length, `${path}: description length`).toBeGreaterThanOrEqual(140);
      expect(description.length, `${path}: description length`).toBeLessThanOrEqual(160);
      expect(titles.get(title!), `${path}: title already used`).toBeUndefined();
      expect(descriptions.get(description), `${path}: description already used`).toBeUndefined();
      titles.set(title!, path);
      descriptions.set(description, path);

      // Canonical and social cards.
      const canonical = await attr('head > link[rel="canonical"]', "href");
      expect(new URL(canonical).href, path).toBe(url.href);
      expect(new URL(await attr('head > meta[property="og:url"]')).href, path).toBe(url.href);
      expect(await attr('head > meta[property="og:title"]'), path).toBe(title);
      expect(await attr('head > meta[property="og:description"]'), path).toBe(description);
      expect(await attr('head > meta[property="og:image"]'), path).toMatch(/^https?:\/\//);
      expect((await attr('head > meta[property="og:image:alt"]')).length, path).toBeGreaterThan(10);
      expect(await attr('head > meta[name="twitter:card"]'), path).toBe("summary_large_image");
      expect(await attr('head > meta[name="twitter:title"]'), path).toBe(title);
      expect(await attr('head > meta[name="twitter:image"]'), path).toMatch(/^https?:\/\//);
      await expect(page.locator('meta[name="robots"][content*="noindex"]'), path).toHaveCount(0);

      // One h1, first in the content, and no skipped heading level.
      const levels = await page
        .locator("main :is(h1, h2, h3, h4, h5, h6)")
        .evaluateAll((els) => els.map((el) => Number(el.tagName[1])));
      expect(levels[0], `${path}: first heading`).toBe(1);
      expect(
        levels.filter((l) => l === 1),
        `${path}: h1 count`,
      ).toHaveLength(1);
      levels.slice(1).forEach((l, i) => expect(l, `${path}: heading ${i + 2}`).toBeLessThanOrEqual(levels[i] + 1));

      // Alt text on every image.
      const missingAlt = await page
        .locator("img")
        .evaluateAll((els) => els.filter((el) => !el.getAttribute("alt")).map((el) => el.getAttribute("src")));
      expect(missingAlt, `${path}: images without alt`).toEqual([]);

      // Structured data.
      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      const types = blocks.flatMap((b) => JSON.parse(b) as JsonLdNode | JsonLdNode[]).map((node) => node["@type"]);
      expect(types, path).toEqual(expect.arrayContaining(["Organization", "WebSite"]));
      if (path !== "/") expect(types, path).toContain("BreadcrumbList");
      if (path === "/" || path === "/pricing") expect(types, path).toContain("SoftwareApplication");
      expect(new Set(types).size, `${path}: repeated ${types}`).toBe(types.length);
    });
  }
});

test("the home page uses the agreed title and h1", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Best Gym Management Software in India | Zemmer");
  await expect(page.locator("h1")).toHaveText("AI-Powered Gym Management Software for India");
});

test("filtered URLs point their canonical at the clean page", async ({ page }) => {
  for (const [url, path] of [
    ["/pricing?period=yearly", "/pricing"],
    ["/demo?interest=chain", "/demo"],
  ]) {
    await page.goto(url);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(new URL(canonical!).pathname + new URL(canonical!).search).toBe(path);
  }
});

test("hidden and missing pages stay out of search", async ({ request }) => {
  const listed = (await sitemapUrls(request)).map((u) => u.pathname);
  for (const path of ["/blog", "/changelog", "/customers", "/founding-gyms", "/no-such-page"]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(404);
    expect(await response.text(), path).toMatch(/<meta name="robots" content="noindex/);
    expect(listed, path).not.toContain(path);
  }
});

test("robots.txt blocks the API and names the sitemap", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/^Disallow: \/api\/$/m);
  expect(robots).toMatch(/^Sitemap: https?:\/\/\S+\/sitemap\.xml$/m);
  // Login, sign-up and the dashboard live on the app's own domain; none belong in this sitemap.
  for (const url of await sitemapUrls(request))
    expect(url.pathname).not.toMatch(/sign-in|sign-up|dashboard|\/m$|\/api/);
});
