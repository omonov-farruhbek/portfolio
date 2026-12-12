import { expect, test } from "@playwright/test";
import { experience, profile, skills } from "@/content";

test("experience timeline (ru)", async ({ page }) => {
  await page.goto("/ru");
  const section = page.locator("section#experience");
  await expect(section.getByRole("heading", { level: 2, name: "Опыт работы" })).toBeVisible();
  const items = section.locator("ol > li");
  await expect(items).toHaveCount(experience.length);
  await expect(items.first()).toContainText("По настоящее время");
  await expect(items.first()).toContainText("Frontend-разработчик");
});

test("skills are grouped (en)", async ({ page }) => {
  await page.goto("/en");
  const section = page.locator("section#skills");
  for (const name of skills.map((group) => group.title.en)) {
    await expect(section.getByRole("heading", { level: 3, name })).toBeVisible();
  }
  await expect(section.getByText("TypeScript", { exact: true })).toBeVisible();
});

test("contact section offers email, socials and the CV (ru)", async ({ page }) => {
  await page.goto("/ru");
  const section = page.locator("section#contact");
  await expect(section.getByRole("heading", { level: 2, name: "Давайте работать вместе" })).toBeVisible();
  await expect(section.getByRole("link", { name: profile.email })).toHaveAttribute(
    "href",
    `mailto:${profile.email}`,
  );
  await expect(section.getByRole("button", { name: "Скопировать email" })).toBeVisible();
  for (const name of ["Telegram", "LinkedIn", "GitHub"]) {
    await expect(section.getByRole("link", { name })).toHaveAttribute("target", "_blank");
  }
  await expect(section.getByRole("link", { name: "Скачать CV" })).toHaveAttribute("href", profile.cv.ru);
});

test.describe("desktop navigation", () => {
  test.skip(({ isMobile }) => isMobile, "desktop nav is collapsed on mobile");

  test("each header link scrolls its section into view (ru)", async ({ page }) => {
    await page.goto("/ru");
    const nav = page.getByRole("banner").getByRole("navigation");
    for (const [name, id] of [
      ["Проекты", "projects"],
      ["Опыт", "experience"],
      ["Навыки", "skills"],
      ["Контакты", "contact"],
    ]) {
      await nav.getByRole("link", { name, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`section#${id} h2`)).toBeInViewport();
    }
  });
});
