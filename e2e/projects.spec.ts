import { expect, test } from "@playwright/test";

test("projects section lists every sample project (uz)", async ({ page }) => {
  await page.goto("/uz");
  const section = page.locator("section#projects");
  await expect(section.getByRole("heading", { level: 2, name: "Loyihalar" })).toBeVisible();
  await expect(section.locator("article")).toHaveCount(4);
  await expect(section.getByRole("link", { name: /Saytni koʻrish/ })).toHaveCount(3);
});

test("project images load", async ({ page }) => {
  await page.goto("/en");
  const images = page.locator("section#projects article img");
  await expect(images).toHaveCount(4);
  for (const img of await images.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
});
