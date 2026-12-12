import type { ContactLink, Profile } from "./types";

// PLACEHOLDER — replace with your real details.
export const profile: Profile = {
  name: "Ism Familiya",
  intro: {
    uz: "Tez ishlaydigan, chiroyli va qulay veb-interfeyslar yarataman. Quyida eng yaxshi loyihalarim.",
    ru: "Создаю быстрые, красивые и удобные веб-интерфейсы. Ниже — мои лучшие проекты.",
    en: "I build fast, beautiful and accessible web interfaces. Here are some of my best projects.",
  },
  openToWork: true,
  email: "hello@example.com",
  cv: {
    uz: "/cv/cv-uz.pdf",
    ru: "/cv/cv-ru.pdf",
    en: "/cv/cv-en.pdf",
  },
  stack: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
};

export const contacts: ContactLink[] = [
  { kind: "email", label: "hello@example.com", href: "mailto:hello@example.com" },
  { kind: "telegram", label: "Telegram", href: "https://t.me/example" },
  { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/example" },
  { kind: "github", label: "GitHub", href: "https://github.com/example" },
];
