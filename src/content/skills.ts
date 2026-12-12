import type { SkillGroup } from "./types";

// PLACEHOLDER — replace with your real skills.
export const skills: SkillGroup[] = [
  {
    id: "core",
    title: { uz: "Asosiy", ru: "Основное", en: "Core" },
    items: ["JavaScript", "TypeScript", "React", "Next.js", "HTML"],
  },
  {
    id: "styling",
    title: { uz: "Stil", ru: "Стили", en: "Styling" },
    items: ["CSS", "Tailwind CSS", "Sass", "Motion"],
  },
  {
    id: "tooling",
    title: { uz: "Vositalar", ru: "Инструменты", en: "Tooling" },
    items: ["Git", "Vite", "Vitest", "Playwright", "Figma"],
  },
];
