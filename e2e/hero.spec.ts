import { expect, test, type Page } from "@playwright/test";
import { profile } from "@/content";

const cvLabel = { uz: "CV yuklab olish", ru: "Скачать CV", en: "Download CV" } as const;

async function revealOpacities(page: Page) {
  return page.locator("[data-reveal]").evaluateAll((els) => els.map((el) => getComputedStyle(el).opacity));
}

for (const locale of ["uz", "ru", "en"] as const) {
  test(`hero shows name, role and a working CV link (${locale})`, async ({ page, request }) => {
    await page.goto(`/${locale}`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(profile.name);
    const cv = page.getByRole("link", { name: cvLabel[locale] }).first();
    await expect(cv).toHaveAttribute("href", profile.cv[locale]);
    const res = await request.get(profile.cv[locale]);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("application/pdf");
  });
}

test("CV downloads under the owner's name", async ({ page }) => {
  await page.goto("/en");
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("link", { name: "Download CV" }).first().click(),
  ]);
  expect(download.suggestedFilename()).toBe(`${profile.name} CV.pdf`);
});

test("content stays visible when the JavaScript bundle fails to load", async ({ page }) => {
  await page.route("**/_next/static/**/*.js", (route) => route.abort());
  await page.goto("/en");
  await page.waitForTimeout(800);
  const opacities = await revealOpacities(page);
  expect(opacities.length).toBeGreaterThan(0);
  expect(opacities.every((o) => o === "1")).toBe(true);
});

test("printing shows every section, even ones never scrolled to", async ({ page }) => {
  await page.emulateMedia({ media: "print" });
  await page.goto("/en");
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(800);
  const opacities = await revealOpacities(page);
  expect(opacities.every((o) => o === "1")).toBe(true);
});

test("hero heading is fully opaque from the first paint (LCP)", async ({ page }) => {
  await page.goto("/en", { waitUntil: "commit" });
  const h1 = page.getByRole("heading", { level: 1 });
  await h1.waitFor({ state: "attached" });
  // Sample immediately: an opacity fade-in would read below 1 here.
  const opacity = await h1.evaluate((el) => getComputedStyle(el).opacity);
  expect(opacity).toBe("1");
});

test("hero leads with the highlights, not the email (uz)", async ({ page }) => {
  await page.goto("/uz");
  const hero = page.locator("section").first();
  for (const highlight of profile.highlights) {
    await expect(hero.getByText(highlight.value.uz, { exact: true })).toBeVisible();
  }
  await expect(hero.getByText(profile.email)).toHaveCount(0);
});

test("open-to-work badge is shown", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByText("Open to new opportunities", { exact: true })).toBeVisible();
});

test("Get in touch goes to the contact section", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("link", { name: "Get in touch" }).click();
  await expect(page).toHaveURL(/#contact$/);
});

test("content is visible without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/en");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const opacities = await revealOpacities(page);
  expect(opacities.length).toBeGreaterThan(0);
  expect(opacities.every((o) => o === "1")).toBe(true);
  await context.close();
});

test("content is visible with reduced motion, without scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  const opacities = await revealOpacities(page);
  expect(opacities.length).toBeGreaterThan(0);
  expect(opacities.every((o) => o === "1")).toBe(true);
});

test("below-the-fold content fades in once scrolled into view", async ({ page }) => {
  await page.goto("/en");
  const target = page.locator("#contact [data-reveal]").first();
  await expect(target).not.toHaveClass(/is-visible/);
  await target.scrollIntoViewIfNeeded();
  await expect(target).toHaveClass(/is-visible/);
  await expect.poll(() => target.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
});
