import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

/**
 * Pricing page. Runs against the plans API or its committed snapshot, so it checks behaviour
 * (prices change, URL updates, links go to sign-up with UTM) rather than exact amounts.
 */

test.describe("pricing", () => {
  test("period switch updates prices and the URL", async ({ page }) => {
    await page.goto("/pricing");
    const firstPrice = page.locator('[data-testid^="price-"]').first();
    await expect(firstPrice).toBeVisible();
    const before = (await firstPrice.innerText()).trim();

    await page.getByRole("radio", { name: /Yearly/ }).check({ force: true });

    await expect(page).toHaveURL(/[?&]period=yearly\b/);
    await expect.poll(async () => (await firstPrice.innerText()).trim()).not.toBe(before);
    await expect(page.getByText(/billed yearly/).first()).toBeVisible();
  });

  test("a shared ?period=yearly link opens on yearly prices", async ({ page }) => {
    await page.goto("/pricing?period=yearly");
    await expect(page.getByRole("radio", { name: /Yearly/ })).toBeChecked();
    await expect(page.getByText(/billed yearly/).first()).toBeVisible();
  });

  test("signup links go to the platform's sign-up page with UTM", async ({ page }) => {
    await page.goto("/pricing");
    const links = page.locator('a[data-cta="pricing-card"]');
    expect(await links.count()).toBeGreaterThan(0);
    const href = await links.first().getAttribute("href");
    expect(href).toBeTruthy();
    const url = new URL(href!);
    expect(url.pathname).toBe("/sign-up");
    expect(url.searchParams.get("utm_source")).toBeTruthy();
    expect(url.searchParams.get("utm_content")).toBeTruthy();
  });

  test("every price shows the tax note", async ({ page }) => {
    await page.goto("/pricing");
    const prices = page.locator('[data-testid^="price-"]');
    const count = await prices.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      await expect(prices.nth(i)).toContainText("incl. GST");
    }
  });

  test("has no axe violations", async ({ page }) => {
    await page.goto("/pricing");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
