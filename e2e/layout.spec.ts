import { expect, test } from "@playwright/test";
import { profile } from "@/content";

const locales = ["uz", "ru", "en"] as const;
const firstName = profile.name.split(" ")[0].toLowerCase();

test("switching locale keeps the section hash", async ({ page }) => {
  await page.goto("/uz#projects");
  await page.getByRole("banner").getByRole("link", { name: "RU", exact: true }).click();
  await expect(page).toHaveURL(/\/ru#projects$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
});

test("current locale is marked in the switcher", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("banner").getByRole("link", { name: "EN", exact: true })).toHaveAttribute(
    "aria-current",
    "true",
  );
});

test("first Tab focuses the skip link", async ({ page }) => {
  await page.goto("/en");
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveText("Skip to content");
});

test.describe("desktop header", () => {
  test.skip(({ isMobile }) => isMobile, "desktop nav is collapsed on mobile");

  test("shows section links including Experience", async ({ page }) => {
    await page.goto("/en");
    const nav = page.getByRole("banner").getByRole("navigation");
    for (const name of ["Projects", "Experience", "Skills", "Contact"]) {
      await expect(nav.getByRole("link", { name, exact: true })).toBeVisible();
    }
  });

  test("section links point at existing sections", async ({ page }) => {
    await page.goto("/en");
    const hrefs = await page.getByRole("banner").getByRole("navigation").getByRole("link").evaluateAll((links) =>
      links.map((a) => a.getAttribute("href")),
    );
    expect(hrefs).toEqual(["#projects", "#experience", "#skills", "#contact"]);
    for (const href of hrefs) await expect(page.locator(href!)).toHaveCount(1);
  });
});

test.describe("small screens", () => {
  test.skip(({ isMobile }) => isMobile, "uses its own viewport");

  test("mobile menu opens and closes", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/en");
    const menuButton = page.getByRole("button", { name: "Menu" });
    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await menuButton.click();
    await expect(menuButton).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("link", { name: "Projects", exact: true })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("link", { name: "Projects", exact: true })).toBeHidden();
  });

  test("mobile menu closes after choosing a section", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/en");
    await page.getByRole("button", { name: "Menu" }).click();
    await page.getByRole("link", { name: "Skills", exact: true }).click();
    await expect(page).toHaveURL(/#skills$/);
    await expect(page.getByRole("button", { name: "Menu" })).toHaveAttribute("aria-expanded", "false");
  });

  for (const locale of locales) {
    test(`no horizontal scroll at 320px (${locale})`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 });
      await page.goto(`/${locale}`);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      await expect(page.getByRole("button", { name: /Menu|Menyu|Меню/ })).toBeVisible();
    });
  }

  // 360px is the most common Android width; 390px is a current iPhone.
  for (const width of [360, 390]) {
    test(`logo is shown in full at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/uz");
      const logo = page.getByRole("banner").getByRole("link", { name: `<${firstName} />` });
      const clipped = await logo.evaluate((el) => el.scrollWidth > el.clientWidth);
      expect(clipped).toBe(false);
    });
  }

  test("a long first name in the logo keeps the header within 320px", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/ru");
    // The placeholder name is short; the owner's real first name may not be.
    await page.locator('header a[href="/ru"] span').first().evaluate((el) => (el.textContent = "<jamshidbek />"));
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    const menu = await page.getByRole("button", { name: "Меню" }).boundingBox();
    expect(menu!.x + menu!.width).toBeLessThanOrEqual(320);
  });
});

test("section links on a 404 page lead back to the home page", async ({ page, isMobile }) => {
  await page.goto("/uz/yoq-sahifa");
  if (isMobile) await page.getByRole("button", { name: "Menyu" }).click();
  await page.getByRole("banner").getByRole("link", { name: "Loyihalar", exact: true }).click();
  await expect(page).toHaveURL(/\/uz#projects$/);
  await expect(page.locator("#projects")).toBeInViewport();
});

test("footer shows the owner's name and rights line", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("contentinfo")).toContainText(`${profile.name}. All rights reserved.`);
});
