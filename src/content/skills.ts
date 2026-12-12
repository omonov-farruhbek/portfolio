import type { SkillGroup } from "./types";

// The section is a three-column grid: keep the number of groups a multiple of three.
export const skills: SkillGroup[] = [
  {
    id: "core",
    title: { uz: "Asosiy", ru: "Основное", en: "Core" },
    items: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "TypeScript", "React", "Next.js"],
  },
  {
    id: "libraries",
    title: { uz: "Kutubxonalar", ru: "Библиотеки", en: "Libraries" },
    items: [
      "Zustand",
      "TanStack Query",
      "TanStack Router",
      "TanStack Table",
      "Shadcn UI",
      "Redux Toolkit",
      "Material UI",
      "Chakra UI",
      "Ant Design",
    ],
  },
  {
    id: "tooling",
    title: { uz: "Vositalar va yondashuvlar", ru: "Инструменты и подходы", en: "Tools & practices" },
    items: ["Git", "WebSocket", "Feature-Sliced Design", "SEO", "Click · Payme · Uzum"],
  },
];
