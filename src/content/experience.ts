import type { ExperienceItem } from "./types";

// Newest first. Leave the array empty to hide the Experience section and its menu link.
export const experience: ExperienceItem[] = [
  {
    company: {
      uz: "Toshkent davlat iqtisodiyot universiteti",
      ru: "Ташкентский государственный экономический университет",
      en: "Tashkent State University of Economics",
    },
    role: {
      uz: "Frontend dasturchi",
      ru: "Frontend-разработчик",
      en: "Frontend Developer",
    },
    start: "2026-03",
    end: null,
    achievements: {
      uz: [
        "Universitetning masofaviy taʼlim platformasi frontendini backend jamoasi bilan ishlagan yagona frontend dasturchi sifatida noldan qurdim; undan 1 000 dan ortiq talaba va oʻqituvchi foydalanadi.",
        "Video darslar va kurslar, onlayn test va imtihonlar, topshiriq yuborish, baholash jurnali va admin panelni yaratdim (React, TypeScript, Zustand, TanStack Query, Shadcn UI).",
        "Universitetning asosiy sayti hamda fakultet va kafedra saytlari uchun yangi saytlar yarataman, mavjudlarini qoʻllab-quvvatlayman va qayta dizayn qilaman.",
      ],
      ru: [
        "С нуля разработал фронтенд платформы дистанционного обучения университета как единственный frontend-разработчик в связке с backend-командой; ею пользуются более 1 000 студентов и преподавателей.",
        "Сделал видеоуроки и курсы, онлайн-тесты и экзамены, сдачу заданий, журнал оценок и админ-панель (React, TypeScript, Zustand, TanStack Query, Shadcn UI).",
        "Создаю новые сайты, поддерживаю и редизайню существующие: главный сайт университета, сайты факультетов и кафедр.",
      ],
      en: [
        "Built the frontend of the university’s distance learning platform from scratch as the sole frontend developer working with the backend team; 1,000+ students and teachers use it.",
        "Built video lessons and courses, online tests and exams, assignment submission, the grade journal and the admin panel (React, TypeScript, Zustand, TanStack Query, Shadcn UI).",
        "Build new websites and maintain and redesign existing ones: the university’s main site and its faculty and department sites.",
      ],
    },
  },
  {
    company: { uz: "Upgrow", ru: "Upgrow", en: "Upgrow" },
    role: {
      uz: "Frontend dasturchi",
      ru: "Frontend-разработчик",
      en: "Frontend Developer",
    },
    start: "2024-12",
    end: "2026-01",
    achievements: {
      uz: [
        "Dasturchilar jamoasi tarkibida 10 dan ortiq loyihada ishladim: admin panellar va CRM tizimlari, landing va korporativ saytlar, e-commerce va marketpleys platformalari.",
        "Frontend kod bazalarini Feature-Sliced Design (FSD) arxitekturasi asosida tuzdim.",
        "TypeScript va Next.js’ni ish jarayonida oʻzlashtirib, ularni production loyihalarda, jumladan Funway va iNexLynk AI’da qoʻlladim.",
      ],
      ru: [
        "Работал над 10+ проектами в составе команды: админ-панели и CRM-системы, лендинги и корпоративные сайты, e-commerce и маркетплейсы.",
        "Выстраивал структуру фронтенд-кода по архитектуре Feature-Sliced Design (FSD).",
        "Освоил TypeScript и Next.js в процессе работы и применял их в продакшене, в том числе в Funway и iNexLynk AI.",
      ],
      en: [
        "Worked on 10+ projects as part of a development team: admin panels and CRM systems, landing and corporate websites, e-commerce and marketplace platforms.",
        "Structured frontend codebases with the Feature-Sliced Design (FSD) architecture.",
        "Picked up TypeScript and Next.js on the job and used them in production, including Funway and iNexLynk AI.",
      ],
    },
  },
  {
    company: { uz: "Udevs", ru: "Udevs", en: "Udevs" },
    role: {
      uz: "Frontend dasturchi",
      ru: "Frontend-разработчик",
      en: "Frontend Developer",
    },
    start: "2024-03",
    end: "2024-08",
    achievements: {
      uz: [
        "Ilk jamoam bilan Woltify onlayn doʻkon startapini yagona frontend dasturchi sifatida ishga tushirdim.",
        "Mijozlar uchun butun saytni yaratdim: qidiruvli mahsulot katalogi, savat va buyurtmani rasmiylashtirish, shaxsiy kabinet va avtorizatsiya.",
        "React’da admin panel yaratdim: kontentni boshqarish, statistika va grafiklar, foydalanuvchilar va rollarni boshqarish, filtr va qidiruvli jadvallar.",
        "Backend API’larini frontendga ulab chiqdim (React, JavaScript, Redux Toolkit, Material UI, Chakra UI).",
      ],
      ru: [
        "Запустил стартап интернет-магазина Woltify вместе с моей первой командой как единственный frontend-разработчик.",
        "Сделал весь клиентский сайт: каталог товаров с поиском, корзину и оформление заказа, личный кабинет и авторизацию.",
        "Разработал админ-панель на React: управление контентом, статистика и графики, управление пользователями и ролями, таблицы с фильтрами и поиском.",
        "Интегрировал backend API во фронтенд (React, JavaScript, Redux Toolkit, Material UI, Chakra UI).",
      ],
      en: [
        "Launched the Woltify online store startup with my first team, as the sole frontend developer.",
        "Built the entire customer-facing site: product catalog with search, cart and checkout, user profile and authentication.",
        "Built a React admin dashboard with content management, statistics and charts, user and role management, and data tables with filtering and search.",
        "Integrated the backend APIs into the frontend (React, JavaScript, Redux Toolkit, Material UI, Chakra UI).",
      ],
    },
  },
];
