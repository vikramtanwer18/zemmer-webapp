import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const routes = [
  "/",
  "/pricing",
  "/product",
  "/product/members",
  "/product/billing",
  "/product/leads",
  "/member-app",
  "/solutions/independent-gyms",
  "/solutions/multi-branch",
  "/solutions/studios",
  "/blog",
  "/blog/gym-management-software-guide",
  "/blog/gym-member-renewals",
  "/why-zemmer",
  "/demo",
  "/contact",
  "/about",
  "/security",
  "/product/copilot",
  "/product/attendance",
  "/legal/privacy",
  "/legal/terms",
  "/legal/refund-cancellation",
  "/legal/cookies",
];

const axeRoutes = ["/", "/product/members", "/demo", "/contact", "/legal/privacy"];

/** Hidden until there is content (content/site.ts → sections). */
const hiddenRoutes = ["/changelog"];

async function expectNoAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  const summary = results.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    help: v.help,
    targets: v.nodes.slice(0, 5).map((n) => n.target.join(" ")),
  }));
  expect(summary, JSON.stringify(summary, null, 2)).toEqual([]);
}

test.describe("routes", () => {
  for (const route of routes) {
    test(`${route} returns 200 with one h1`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status(), `status for ${route}`).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("main")).toBeVisible();
    });
  }
});

test.describe("accessibility", () => {
  for (const route of axeRoutes) {
    test(`axe: ${route} has no violations`, async ({ page }) => {
      await page.goto(route);
      await expectNoAxeViolations(page);
    });
  }
});

test.describe("header (desktop keyboard)", () => {
  test.beforeEach(() => {
    test.skip(test.info().project.name !== "desktop", "Desktop navigation only");
  });

  test("Solutions menu opens with Enter and closes with Esc", async ({ page }) => {
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Solutions" });

    // Tab from the top of the page until the Solutions trigger has focus.
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press("Tab");
      if (await trigger.evaluate((el) => el === document.activeElement)) break;
    }
    await expect(trigger).toBeFocused();

    await page.keyboard.press("Enter");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    const menu = page.locator("#menu-solutions");
    await expect(menu).toBeVisible();

    // The next Tab moves into the menu.
    await page.keyboard.press("Tab");
    expect(await menu.evaluate((el) => el.contains(document.activeElement))).toBe(true);

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toBeFocused();
  });

  test("there is no Product menu; Features links to the home page section", async ({ page }) => {
    await page.goto("/pricing");
    await expect(page.getByRole("button", { name: "Product" })).toHaveCount(0);
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Features" }).click();
    await expect(page).toHaveURL(/\/#features$/);
    await expect(page.locator("#features")).toBeInViewport();
  });
});

test.describe("theme", () => {
  test("light by default; the toggle switches to dark and the choice is remembered", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).not.toHaveAttribute("data-theme", "dark");
    const toggle = page.getByRole("button", { name: "Dark theme" }).first();
    if (test.info().project.name === "mobile") await page.getByRole("button", { name: "Open menu" }).click();
    await (
      test.info().project.name === "mobile"
        ? page.getByRole("dialog").getByRole("button", { name: "Dark theme" })
        : toggle
    ).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expectNoAxeViolations(page);
  });
});

test.describe("header (mobile)", () => {
  test.beforeEach(() => {
    test.skip(test.info().project.name !== "mobile", "Mobile navigation only");
  });

  test("menu sheet opens and Esc closes it", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Menu" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Pricing" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });
});

test("hidden sections return 404", async ({ page }) => {
  for (const route of hiddenRoutes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(404);
  }
});

test("an unknown blog post shows the not-found page and stays out of search", async ({ page }) => {
  const response = await page.goto("/blog/not-a-real-post");
  // Next.js may start streaming an unknown dynamic path before it finds out, so 200 is possible.
  expect([200, 404]).toContain(response?.status());
  await expect(page.getByRole("heading", { name: "This page skipped leg day." })).toBeVisible();
  await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
});

test("no page says coming soon or beta for a Zemmer module", async ({ page }) => {
  for (const route of ["/", "/product", "/product/whatsapp", "/product/copilot", "/product/reports"]) {
    await page.goto(route);
    await expect(page.locator("main")).not.toContainText(/coming soon|beta/i);
  }
});

test("unknown pages return the 404 page", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByText("404").first()).toBeVisible();
  await expect(page.getByRole("link", { name: /pricing/i }).first()).toBeVisible();
});
