import { expect, test } from "vitest";
import { buildNavItems, sectionNumber } from "./nav";

test("all sections when there is experience", () => {
  const items = buildNavItems({ hasExperience: true });
  expect(items.map((i) => i.id)).toEqual(["projects", "experience", "skills", "contact"]);
  expect(items.map((i) => i.href)).toEqual(["#projects", "#experience", "#skills", "#contact"]);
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
