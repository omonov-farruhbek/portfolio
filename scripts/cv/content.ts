import type { Localized } from "../../src/content/types";

/**
 * What the CV says beyond the site's own content. Experience bullets and project descriptions
 * come from src/content, so the CV and the portfolio always tell the same story.
 * Rebuild the PDFs with `npm run cv` after editing either.
 */

const NBSP = " ";

export interface CvProject {
  /** Slug of a project in src/content/projects.ts. */
  slug: string;
  company: string;
  /** `YYYY-MM` */
  start: string;
  /** `YYYY-MM` */
  end: string;
  /** Overrides the project's own live link; `null` prints no link. */
  url?: string | null;
}

export const cv = {
  phone: "+998 (88) 416 20 02",
  linkedin: "linkedin.com/in/farruhbek-omonov",
  github: "github.com/omonov-farruhbek",
  location: { uz: "Toshkent, Oʻzbekiston", ru: "Ташкент, Узбекистан", en: "Tashkent, Uzbekistan" } as Localized,
  headline: {
    uz: "Frontend dasturchi: React, Next.js, TypeScript",
    ru: "Frontend-разработчик: React, Next.js, TypeScript",
    en: "Frontend Developer: React, Next.js, TypeScript",
  } as Localized,
  headings: {
    summary: { uz: "Qisqacha", ru: "О себе", en: "Summary" },
    experience: { uz: "Ish tajribasi", ru: "Опыт работы", en: "Work experience" },
    projects: { uz: "Loyihalar", ru: "Проекты", en: "Projects" },
    education: { uz: "Taʼlim", ru: "Образование", en: "Education" },
    skills: { uz: "Koʻnikmalar", ru: "Навыки", en: "Skills" },
    languages: { uz: "Tillar", ru: "Языки", en: "Languages" },
  } satisfies Record<string, Localized>,
  present: { uz: "Hozirgacha", ru: "По настоящее время", en: "Present" } as Localized,
  summary: {
    uz: `React, Next.js va TypeScript boʻyicha qariyb 2.5 yillik tijorat tajribasiga ega frontend dasturchi. Hozir Toshkent davlat iqtisodiyot universitetida ishlayman: universitetning masofaviy taʼlim platformasini yagona frontend dasturchi sifatida noldan qurdim, undan 1${NBSP}000 dan ortiq talaba va oʻqituvchi foydalanadi. Avval Upgrow’da 10 dan ortiq loyihada ishladim, jumladan ikki frontend dasturchidan iborat jamoada iNexLynk AI (1${NBSP}000 foydalanuvchi) va Funway (1${NBSP}000 dan kam foydalanuvchi) loyihalarini qildim.`,
    ru: `Frontend-разработчик с коммерческим опытом около 2,5 лет на React, Next.js и TypeScript. Сейчас работаю в Ташкентском государственном экономическом университете, где с нуля построил платформу дистанционного обучения как единственный frontend-разработчик; ею пользуются более 1${NBSP}000 студентов и преподавателей. До этого в Upgrow работал над 10+ проектами, в том числе в команде из двух frontend-разработчиков над iNexLynk AI (1${NBSP}000 пользователей) и Funway (менее 1${NBSP}000 пользователей).`,
    en: "Frontend Developer with about 2.5 years of commercial experience in React, Next.js and TypeScript. Currently at Tashkent State University of Economics, where I built the university’s distance learning platform from scratch as the sole frontend developer; 1,000+ students and teachers use it. Previously worked on 10+ projects at Upgrow, including iNexLynk AI (1,000 users) and Funway (under 1,000 users), both in a team of two frontend developers.",
  } as Localized,
  projects: [
    { slug: "inexlynk", company: "Upgrow", start: "2025-06", end: "2025-12" },
    // funway.uz is down, so the CV names the project without a link.
    { slug: "funway", company: "Upgrow", start: "2025-02", end: "2025-06", url: null },
    { slug: "millioooner-club", company: "Upgrow", start: "2025-02", end: "2025-06", url: "https://millionerclub.uz/en" },
  ] satisfies CvProject[],
  education: [
    {
      title: {
        uz: "Telekommunikatsiyalar bakalavri",
        ru: "Бакалавр телекоммуникаций",
        en: "Bachelor of Telecommunications",
      },
      school: {
        uz: "Toshkent axborot texnologiyalari universiteti",
        ru: "Ташкентский университет информационных технологий",
        en: "Tashkent University of Information Technologies",
      },
      start: "2020-09",
      end: "2024-05",
    },
    {
      title: { uz: "Frontend dasturchi kursi", ru: "Курс frontend-разработки", en: "Frontend Developer course" },
      school: { uz: "Najot Taʼlim", ru: "Najot Taʼlim", en: "Najot Taʼlim" },
      start: "2022-09",
      end: "2023-03",
    },
  ] satisfies { title: Localized; school: Localized; start: string; end: string }[],
  skills: [
    {
      label: { uz: "Asosiy", ru: "Основные", en: "Proficient" },
      items: {
        uz: "HTML/CSS, Tailwind CSS, JavaScript, TypeScript, React, Next.js, Zustand, TanStack (Query, Router, Table), Shadcn UI",
        ru: "HTML/CSS, Tailwind CSS, JavaScript, TypeScript, React, Next.js, Zustand, TanStack (Query, Router, Table), Shadcn UI",
        en: "HTML/CSS, Tailwind CSS, JavaScript, TypeScript, React, Next.js, Zustand, TanStack (Query, Router, Table), Shadcn UI",
      },
    },
    {
      label: { uz: "Avval ishlatganman", ru: "Опыт использования", en: "Prior experience" },
      items: {
        uz: "Redux Toolkit, Chakra UI, Material UI, Ant Design",
        ru: "Redux Toolkit, Chakra UI, Material UI, Ant Design",
        en: "Redux Toolkit, Chakra UI, Material UI, Ant Design",
      },
    },
    {
      label: { uz: "Vositalar va yondashuvlar", ru: "Инструменты и подходы", en: "Tools & concepts" },
      items: {
        uz: "Git, WebSocket, Feature-Sliced Design, SEO meta teglari, toʻlov integratsiyasi (Click, Payme, Uzum)",
        ru: "Git, WebSocket, Feature-Sliced Design, SEO-метатеги, интеграция платежей (Click, Payme, Uzum)",
        en: "Git, WebSocket, Feature-Sliced Design, SEO meta tags, payment integration (Click, Payme, Uzum)",
      },
    },
  ] satisfies { label: Localized; items: Localized }[],
  languages: {
    uz: "Oʻzbek (ona tili), rus (B1), ingliz (B1)",
    ru: "Узбекский (родной), русский (B1), английский (B1)",
    en: "Uzbek (native), Russian (B1), English (B1)",
  } as Localized,
};
