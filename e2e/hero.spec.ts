import { expect, test, type Page } from "@playwright/test";

const cvLabel = { uz: "CV yuklab olish", ru: "Скачать CV", en: "Download CV" } as const;

async function revealOpacities(page: Page) {
  return page.locator("[data-reveal]").evaluateAll((els) => els.map((el) => getComputedStyle(el).opacity));
}

for (const locale of ["uz", "ru", "en"] as const) {
  test(`hero shows name, role and a working CV link (${locale})`, async ({ page, request }) => {
    await page.goto(`/${locale}`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Ism Familiya");
    const cv = page.getByRole("link", { name: cvLabel[locale] }).first();
    await expect(cv).toHaveAttribute("href", `/cv/cv-${locale}.pdf`);
    const res = await request.get(`/cv/cv-${locale}.pdf`);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("application/pdf");
  });
}

test("hero heading is fully opaque from the first paint (LCP)", async ({ page }) => {
  await page.goto("/en", { waitUntil: "commit" });
  const h1 = page.getByRole("heading", { level: 1 });
  await h1.waitFor({ state: "attached" });
  // Sample immediately: an opacity fade-in would read below 1 here.
  const opacity = await h1.evaluate((el) => getComputedStyle(el).opacity);
  expect(opacity).toBe("1");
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
