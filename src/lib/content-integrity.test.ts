import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { contacts, experience, profile, projects } from "@/content";
import { routing } from "@/i18n/routing";
import { cv } from "../../scripts/cv/content";

const publicFile = (href: string) => existsSync(join(process.cwd(), "public", href));
const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

describe("content integrity", () => {
  test("project slugs are unique", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  test("one or two featured projects", () => {
    const count = projects.filter((p) => p.featured).length;
    expect(count).toBeGreaterThanOrEqual(1);
    expect(count).toBeLessThanOrEqual(2);
  });

  test("every project image exists in public/", () => {
    for (const p of projects) expect(publicFile(p.image), p.image).toBe(true);
  });

  test("a CV file exists for every locale", () => {
    for (const locale of routing.locales) expect(publicFile(profile.cv[locale]), profile.cv[locale]).toBe(true);
  });

  test("each locale has its own CV file", () => {
    const files = routing.locales.map((locale) => profile.cv[locale]);
    expect(new Set(files).size).toBe(files.length);
  });

  test("every CV project is a project on the site", () => {
    const slugs = projects.map((p) => p.slug);
    for (const entry of cv.projects) expect(slugs, entry.slug).toContain(entry.slug);
  });

  test("project links are https", () => {
    for (const p of projects) {
      for (const url of [p.liveUrl, p.repoUrl].filter(Boolean)) expect(url).toMatch(/^https:\/\//);
    }
  });

  test("contact links use the right scheme", () => {
    for (const c of contacts) {
      expect(c.href).toMatch(c.kind === "email" ? /^mailto:/ : /^https:\/\//);
    }
  });

  test("the profile email matches the email contact", () => {
    expect(contacts.find((c) => c.kind === "email")?.href).toBe(`mailto:${profile.email}`);
  });

  test("experience dates are YYYY-MM and ordered", () => {
    for (const item of experience) {
      expect(item.start).toMatch(MONTH);
      if (item.end !== null) {
        expect(item.end).toMatch(MONTH);
        expect(item.start <= item.end).toBe(true);
      }
    }
  });
});
