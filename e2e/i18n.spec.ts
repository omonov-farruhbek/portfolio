import { expect, test } from "@playwright/test";

const detection = [
  { header: "ru-RU,ru;q=0.9", locale: "ru" },
  { header: "de-DE,de;q=0.9,en;q=0.8", locale: "en" },
  { header: "tr-TR", locale: "uz" },
  { header: "uz-UZ,uz;q=0.9", locale: "uz" },
];

// Checked at HTTP level: Chromium replaces a custom Accept-Language header with its own locale.
for (const { header, locale } of detection) {
  test(`Accept-Language "${header}" redirects / to /${locale}`, async ({ request, page }) => {
    const res = await request.get("/", { headers: { "Accept-Language": header }, maxRedirects: 0 });
    expect(res.status()).toBe(307);
    expect(res.headers()["location"]).toMatch(new RegExp(`/${locale}$`));

    await page.goto(`/${locale}`);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
  });
}

test("remembers the chosen locale over the browser language", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, locale: "ru-RU" });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page).toHaveURL(/\/ru$/);
  await page.goto("/en");
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
  await context.close();
});

test("unknown path is a localized 404", async ({ page }) => {
  const res = await page.goto("/en/nope");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

test("unknown locale prefix 404s", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, locale: "en-US" });
  const page = await context.newPage();
  const res = await page.goto("/fr");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await context.close();
});

test("uz 404 page is in Uzbek", async ({ page }) => {
  const res = await page.goto("/uz/yoq-sahifa");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Sahifa topilmadi" })).toBeVisible();
});
