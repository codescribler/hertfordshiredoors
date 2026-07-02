import { test, expect } from "@playwright/test";
import { ROUTES } from "../../lib/routes";
import { SITE } from "../../lib/site";

for (const route of ROUTES) {
  test(`smoke: ${route.path}`, async ({ page }) => {
    const res = await page.goto(route.path);
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(route.title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${SITE.url}${route.path}`);
    await expect(page.locator("h1")).toContainText(route.h1);
    const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(ld.some((s) => s.includes("HomeAndConstructionBusiness"))).toBe(true);
    if (route.noindex) {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    } else {
      await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
    }
  });
}
