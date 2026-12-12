import type { ExperienceItem } from "./types";

// PLACEHOLDER — replace with your real experience, newest first.
// Leave the array empty to hide the Experience section and its menu link.
export const experience: ExperienceItem[] = [
  {
    company: "Example Tech",
    role: {
      uz: "Frontend dasturchi",
      ru: "Frontend-разработчик",
      en: "Frontend Developer",
    },
    start: "2023-03",
    end: null,
    achievements: {
      uz: [
        "Mahsulotning asosiy sahifalarini Next.js’ga koʻchirdim, yuklanish vaqti 40% qisqardi.",
        "Jamoa uchun umumiy UI komponentlar kutubxonasini yaratdim.",
      ],
      ru: [
        "Перевёл ключевые страницы продукта на Next.js — время загрузки сократилось на 40%.",
        "Создал общую библиотеку UI-компонентов для команды.",
      ],
      en: [
        "Migrated the product’s key pages to Next.js, cutting load time by 40%.",
        "Built a shared UI component library for the team.",
      ],
    },
  },
  {
    company: "Example Studio",
    role: {
      uz: "Kichik frontend dasturchi",
      ru: "Младший frontend-разработчик",
      en: "Junior Frontend Developer",
    },
    start: "2021-06",
    end: "2023-02",
    achievements: {
      uz: [
        "Mijozlar uchun 10 dan ortiq moslashuvchan landing sahifalar yaratdim.",
        "Formalar va kirish imkoniyatini (a11y) yaxshiladim.",
      ],
      ru: [
        "Сверстал более 10 адаптивных лендингов для клиентов.",
        "Улучшил формы и доступность (a11y).",
      ],
      en: ["Built 10+ responsive landing pages for clients.", "Improved forms and accessibility (a11y)."],
    },
  },
];
