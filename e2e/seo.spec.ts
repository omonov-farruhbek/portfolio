import { expect, test } from "@playwright/test";
import { profile } from "@/content";

test("per-locale title, canonical and hreflang (en)", async ({ page }) => {
  await page.goto("/en");
  await expect(page).toHaveTitle(`${profile.name} — Frontend Developer`);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    "Frontend developer portfolio: projects, experience and skills.",
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/en$/);
  for (const locale of ["uz", "ru", "en"]) {
    await expect(page.locator(`link[rel="alternate"][hreflang="${locale}"]`)).toHaveAttribute(
      "href",
      new RegExp(`/${locale}$`),
    );
  }
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1);
});

test("russian title", async ({ page }) => {
  await page.goto("/ru");
  await expect(page).toHaveTitle(`${profile.name} — Frontend-разработчик`);
});

test("Open Graph image is served as PNG", async ({ page, request }) => {
  await page.goto("/ru");
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "ru_RU");
  const ogImage = await page.locator('meta[property="og:image"]').first().getAttribute("content");
  expect(ogImage).toBeTruthy();
  const res = await request.get(new URL(ogImage!).pathname);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/png");
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
});

test("sitemap lists every locale and robots points to it", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const locale of ["uz", "ru", "en"]) expect(sitemap).toContain(`/${locale}</loc>`);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/Sitemap: .*\/sitemap\.xml/);
});
