import { expect, test } from "vitest";
import { buildNavItems } from "./nav";

test("all sections when there is experience", () => {
  const items = buildNavItems({ hasExperience: true });
  expect(items.map((i) => i.id)).toEqual(["projects", "experience", "skills", "contact"]);
  expect(items.map((i) => i.href)).toEqual(["#projects", "#experience", "#skills", "#contact"]);
});

test("experience is left out when empty", () => {
  expect(buildNavItems({ hasExperience: false }).map((i) => i.id)).toEqual(["projects", "skills", "contact"]);
});
