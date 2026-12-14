import type { ContactLink, Profile } from "./types";

// Non-breaking space for "1 000": keeps the figure on one line in Uzbek and Russian.
const NBSP = " ";

export const profile: Profile = {
  name: "Farruhbek Omonov",
  intro: {
    uz: "React, Next.js va TypeScript’da production loyihalar qilaman. Universitetning masofaviy taʼlim platformasini yagona frontend dasturchi sifatida noldan qurdim, Upgrow’da esa ikki frontend dasturchidan iborat jamoada biznes marketpleysi va Click, Payme, Uzum toʻlovli onlayn chipta xizmatini yaratdim.",
    ru: "Делаю продакшен-проекты на React, Next.js и TypeScript. С нуля построил платформу дистанционного обучения университета как единственный frontend-разработчик, а в Upgrow в команде из двух frontend-разработчиков сделал маркетплейс бизнеса и онлайн-продажу билетов с оплатой через Click, Payme и Uzum.",
    en: "I ship production apps with React, Next.js and TypeScript. I built a university’s distance learning platform from scratch as its sole frontend developer. At Upgrow, in a team of two frontend developers, I built a business marketplace and online ticketing with Click, Payme and Uzum payments.",
  },
  openToWork: true,
  email: "algoritm1202@gmail.com",
  // Built from scripts/cv/ with `npm run cv`; each locale downloads the CV in its own language.
  cv: {
    uz: "/cv/cv-uz.pdf",
    ru: "/cv/cv-ru.pdf",
    en: "/cv/cv-en.pdf",
  },
  stack: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
  highlights: [
    {
      key: "experience",
      value: { uz: "2.5 yil", ru: "2,5 года", en: "2.5 years" },
      label: { uz: "tijorat tajribasi", ru: "коммерческого опыта", en: "of commercial experience" },
      code: { uz: "2.5 yil", ru: "2,5 года", en: "2.5 years" },
    },
    {
      key: "builtLmsFor",
      value: { uz: `15${NBSP}000`, ru: `15${NBSP}000`, en: "15,000" },
      label: {
        uz: "foydalanuvchili platforma: uni yagona frontend dasturchi sifatida qurdim",
        ru: "пользователей у платформы, которую я построил как единственный frontend-разработчик",
        en: "users on a platform I built as its sole frontend developer",
      },
      code: { uz: `15${NBSP}000 foydalanuvchi`, ru: `15${NBSP}000 пользователей`, en: "15,000 users" },
    },
    {
      key: "payments",
      value: { uz: "Click · Payme · Uzum", ru: "Click · Payme · Uzum", en: "Click · Payme · Uzum" },
      label: { uz: "toʻlov tizimlari integratsiyasi", ru: "интеграция платёжных систем", en: "payment integrations" },
      code: { uz: "Click · Payme · Uzum", ru: "Click · Payme · Uzum", en: "Click · Payme · Uzum" },
    },
  ],
};

export const contacts: ContactLink[] = [
  { kind: "email", label: "algoritm1202@gmail.com", href: "mailto:algoritm1202@gmail.com" },
  { kind: "telegram", label: "Telegram", href: "https://t.me/omonov_farruhbek" },
  { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/farruhbek-omonov" },
  { kind: "github", label: "GitHub", href: "https://github.com/omonov-farruhbek" },
];
