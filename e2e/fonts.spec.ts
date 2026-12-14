import { expect, test } from "@playwright/test";

/** Latin Inter + Cyrillic Inter + Latin JetBrains Mono come to ~108 KB; the old list preloaded ~221 KB. */
const PRELOAD_BUDGET_BYTES = 120_000;

test("preloaded fonts stay within budget", async ({ page, request }) => {
  await page.goto("/uz");
  const hrefs = await page
    .locator('link[rel="preload"][as="font"]')
    .evaluateAll((links) => links.map((link) => (link as HTMLLinkElement).href));
  expect(hrefs.length).toBeGreaterThan(0);

  let total = 0;
  for (const href of hrefs) total += (await (await request.get(href)).body()).length;
  expect(total).toBeLessThanOrEqual(PRELOAD_BUDGET_BYTES);
});

// Subsets that are not preloaded must still be served, or these glyphs would fall back to system fonts.
for (const { locale, sample } of [
  { locale: "uz", sample: "oʻgʻ" },
  { locale: "ru", sample: "Жж" },
]) {
  test(`${locale} glyphs have a web font in both families`, async ({ page }) => {
    await page.goto(`/${locale}`);
    const faces = await page.evaluate(
      (text) =>
        Promise.all(
          ["Inter", '"JetBrains Mono"'].map(async (family) => (await document.fonts.load(`16px ${family}`, text)).length),
        ),
      sample,
    );
    expect(faces.every((count) => count > 0), `font faces per family: ${faces}`).toBe(true);
  });
}
