import type { ContactLink, Profile } from "./types";

export const profile: Profile = {
  name: "Farruhbek Omonov",
  intro: {
    uz: "React va Next.js’da tez yuklanadigan, qulay va har qanday qurilmada chiroyli koʻrinadigan veb-interfeyslar yarataman. Toza kod va foydalanuvchi qulayligiga alohida ahamiyat beraman.",
    ru: "Создаю на React и Next.js быстрые и удобные веб-интерфейсы, которые отлично выглядят на любом устройстве. Особое внимание уделяю чистому коду и удобству пользователей.",
    en: "I build fast, accessible web interfaces with React and Next.js that look great on any device. I care deeply about clean code and a smooth user experience.",
  },
  openToWork: true,
  email: "algoritm1202@gmail.com",
  // One English CV for every language; add cv-uz.pdf / cv-ru.pdf to public/cv/ and point to them here when ready.
  cv: {
    uz: "/cv/cv-en.pdf",
    ru: "/cv/cv-en.pdf",
    en: "/cv/cv-en.pdf",
  },
  stack: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
};

export const contacts: ContactLink[] = [
  { kind: "email", label: "algoritm1202@gmail.com", href: "mailto:algoritm1202@gmail.com" },
  { kind: "telegram", label: "Telegram", href: "https://t.me/omonov_farruhbek" },
  { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/farruhbek-omonov" },
  { kind: "github", label: "GitHub", href: "https://github.com/omonov-farruhbek" },
];
