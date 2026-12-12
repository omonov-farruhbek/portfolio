import { expect, test } from "@playwright/test";

test("dark by default even when the OS prefers light", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en");
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("toggles to light and persists across reloads", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveClass(/light/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/light/);
  await expect(page.getByRole("button", { name: "Switch to dark theme" })).toBeVisible();
});

test("dark theme paints the brand background", async ({ page }) => {
  await page.goto("/en");
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe("rgb(9, 9, 13)");
});
