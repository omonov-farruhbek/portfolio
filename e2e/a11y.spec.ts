import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const locales = ["uz", "ru", "en"] as const;
const themes = ["dark", "light"] as const;

for (const locale of locales) {
  for (const theme of themes) {
    test(`no serious accessibility violations (${locale}, ${theme})`, async ({ page }) => {
      await page.addInitScript((value) => window.localStorage.setItem("theme", value), theme);
      // Reduced motion shows every reveal-on-scroll block, so axe can check their contrast too.
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(`/${locale}`);
      await expect(page.locator("html")).toHaveClass(new RegExp(theme));

      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const serious = violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      const report = serious.map((v) => ({ id: v.id, help: v.help, targets: v.nodes.map((n) => n.target.join(" ")) }));
      expect(report, JSON.stringify(report, null, 2)).toEqual([]);
    });
  }

  test(`loads without console errors (${locale})`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`/${locale}`);
    await page.waitForLoadState("networkidle");
    await page.mouse.wheel(0, 4000);
    await page.waitForTimeout(300);
    expect(errors).toEqual([]);
  });
}
