import { expect, test } from "@playwright/test";

const MAX_PAGES = 150;

/** Internal hrefs from an HTML document: same-site paths only, without hash or query. */
function internalLinks(html: string): string[] {
  const out = new Set<string>();
  for (const match of html.matchAll(/href="([^"]+)"/g)) {
    const raw = match[1].replace(/&amp;/g, "&");
    if (!raw.startsWith("/") || raw.startsWith("//")) continue;
    const path = raw.split("#")[0].split("?")[0];
    if (!path || path.startsWith("/_next") || path.startsWith("/api/")) continue;
    // Skip static assets (icons, images, fonts); pages have no file extension.
    if (/\.[a-z0-9]{2,5}$/i.test(path)) continue;
    out.add(path);
  }
  return [...out];
}

test("every internal link resolves", async ({ request }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Crawl once");
  test.setTimeout(180_000);

  const queue = ["/"];
  const seen = new Set(queue);
  const broken: { path: string; status: number; from: string }[] = [];
  const foundOn = new Map<string, string>([["/", "(start)"]]);

  while (queue.length && seen.size <= MAX_PAGES) {
    const path = queue.shift()!;
    const response = await request.get(path, { maxRedirects: 5 });
    if (response.status() >= 400) {
      broken.push({ path, status: response.status(), from: foundOn.get(path) ?? "?" });
      continue;
    }
    if (!(response.headers()["content-type"] ?? "").includes("text/html")) continue;
    for (const link of internalLinks(await response.text())) {
      if (seen.has(link)) continue;
      seen.add(link);
      foundOn.set(link, path);
      queue.push(link);
    }
  }

  expect(broken, JSON.stringify(broken, null, 2)).toEqual([]);
});
