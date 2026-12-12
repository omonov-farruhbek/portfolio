import { describe, expect, test } from "vitest";
import type { Project } from "@/content/types";
import { formatPeriod, localize, splitProjects } from "./content";

const project = (slug: string, featured: boolean): Project => ({
  slug,
  title: slug,
  description: { uz: slug, ru: slug, en: slug },
  image: `/projects/${slug}.svg`,
  stack: [],
  featured,
});

describe("localize", () => {
  test("picks the value for the requested locale", () => {
    expect(localize({ uz: "a", ru: "b", en: "c" }, "ru")).toBe("b");
  });

  test("works for non-string values", () => {
    expect(localize({ uz: ["x"], ru: ["y"], en: ["z"] }, "en")).toEqual(["z"]);
  });
});

describe("formatPeriod", () => {
  test("open-ended period ends with the present label", () => {
    expect(formatPeriod("2023-03", null, "en", "Present")).toBe("Mar 2023 — Present");
  });

  test("closed period shows both months", () => {
    expect(formatPeriod("2021-06", "2023-02", "en", "Present")).toBe("Jun 2021 — Feb 2023");
  });

  test("uses the locale's month names", () => {
    expect(formatPeriod("2023-03", null, "ru", "По настоящее время")).toMatch(/2023.* — По настоящее время$/);
    expect(formatPeriod("2023-03", null, "ru", "x")).not.toContain("Mar");
  });
});

describe("splitProjects", () => {
  test("separates featured projects and keeps order", () => {
    const { featured, rest } = splitProjects([project("f1", true), project("r1", false), project("f2", true)]);
    expect(featured.map((p) => p.slug)).toEqual(["f1", "f2"]);
    expect(rest.map((p) => p.slug)).toEqual(["r1"]);
  });
});
