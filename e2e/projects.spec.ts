import { expect, test } from "@playwright/test";
import { projects } from "@/content";

test("projects section lists every project (uz)", async ({ page }) => {
  await page.goto("/uz");
  const section = page.locator("section#projects");
  await expect(section.getByRole("heading", { level: 2, name: "Loyihalar" })).toBeVisible();
  await expect(section.locator("article")).toHaveCount(projects.length);
  await expect(section.getByRole("link", { name: /Saytni koʻrish/ })).toHaveCount(projects.filter((p) => p.liveUrl).length);
});

test("project images load", async ({ page }) => {
  await page.goto("/en");
  const images = page.locator("section#projects article img");
  await expect(images).toHaveCount(projects.length);
  for (const img of await images.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
});
