import { expect, test } from "vitest";
import { buildNavItems, sectionNumber } from "./nav";

test("all sections when there is experience", () => {
  const items = buildNavItems({ hasExperience: true });
  expect(items.map((i) => i.id)).toEqual(["projects", "experience", "skills", "contact"]);
  expect(items.map((i) => i.href)).toEqual(["#projects", "#experience", "#skills", "#contact"]);
});

test("off the home page, section links lead back to it", () => {
  const items = buildNavItems({ hasExperience: true, homeHref: "/uz" });
  expect(items.map((i) => i.href)).toEqual(["/uz#projects", "/uz#experience", "/uz#skills", "/uz#contact"]);
});

test("experience is left out when empty", () => {
  expect(buildNavItems({ hasExperience: false }).map((i) => i.id)).toEqual(["projects", "skills", "contact"]);
});

test("section numbers follow the menu order without gaps", () => {
  expect(sectionNumber("projects", { hasExperience: true })).toBe("01");
  expect(sectionNumber("skills", { hasExperience: true })).toBe("03");
  expect(sectionNumber("skills", { hasExperience: false })).toBe("02");
  expect(sectionNumber("contact", { hasExperience: false })).toBe("03");
});
