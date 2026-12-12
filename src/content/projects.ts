import type { Project } from "./types";

// Mark one or two projects as `featured`; they are shown first, in larger cards.
export const projects: Project[] = [
  {
    slug: "tsue-distance-learning",
    title: "TSUE Distance Learning",
    description: {
      uz: "Universitetning masofaviy taʼlim platformasi: uni yagona frontend dasturchi sifatida noldan qurdim, undan 1000 dan ortiq talaba va oʻqituvchi foydalanadi. Video darslar va kurslar, onlayn test va imtihonlar, topshiriq yuborish, baholash jurnali va admin panel.",
      ru: "Платформа дистанционного обучения университета, которую я с нуля разработал как единственный frontend-разработчик; ею пользуются более 1000 студентов и преподавателей. Видеоуроки и курсы, онлайн-тесты и экзамены, сдача заданий, журнал оценок и админ-панель.",
      en: "The university’s distance learning platform, built from scratch as the sole frontend developer and used by 1,000+ students and teachers. Video lessons and courses, online tests and exams, assignment submission, a grade journal and an admin panel.",
    },
    image: "/projects/tsue-distance-learning.svg",
    stack: ["React", "TypeScript", "Zustand", "TanStack Query", "Shadcn UI"],
    featured: true,
  },
  {
    slug: "inexlynk",
    title: "iNexLynk AI",
    description: {
      uz: "Biznesni sotish va sotib olish uchun sunʼiy intellektli marketpleys, 1000 foydalanuvchi. Qidiruv va filtrli eʼlonlar, eʼlon yaratish formasi, profil va avtorizatsiya hamda WebSocket’dagi shaxsiy chatni yaratdim.",
      ru: "Маркетплейс для покупки и продажи бизнеса с интеграцией ИИ, 1000 пользователей. Сделал объявления с поиском и фильтрами, форму создания объявления, профиль и авторизацию, а также личный чат на WebSocket.",
      en: "AI-powered marketplace for buying and selling businesses, with 1,000 users. I built the listings with search and filters, the listing form, profiles and authentication, and a private WebSocket chat.",
    },
    image: "/projects/inexlynk.jpg",
    stack: ["Next.js", "TypeScript", "Shadcn UI", "WebSocket"],
    liveUrl: "https://inexlynk.com/en",
    featured: true,
  },
  {
    slug: "funway",
    title: "Funway",
    description: {
      uz: "Oʻzbekistondagi istirohat bogʻlarida kassa oldidagi navbatlarni yoʻqotadigan onlayn chipta xizmati, 3000 foydalanuvchi. Chipta xaridi, Click, Payme va Uzum toʻlovlari hamda admin panelni yaratdim.",
      ru: "Онлайн-продажа билетов в парки Узбекистана без очередей в кассу, 3000 пользователей. Сделал покупку билетов, оплату через Click, Payme и Uzum и админ-панель.",
      en: "Online tickets for parks in Uzbekistan that end long box-office queues, with 3,000 users. I built the ticket purchase flow, Click, Payme and Uzum payments, and the admin panel.",
    },
    image: "/projects/funway.svg",
    stack: ["Next.js", "TypeScript", "Shadcn UI", "Click · Payme · Uzum"],
    featured: false,
  },
  {
    slug: "millioooner-club",
    title: "Millioooner Club",
    description: {
      uz: "Audio va video podkastlar orqali pul topishni oʻrgatadigan platforma. Butun frontendni — podkast pleyeri, kurs va kontent sahifalarini yaratdim va sayt Google’da chiqishi uchun SEO’ni sozladim.",
      ru: "Платформа, которая учит зарабатывать, с аудио- и видеоподкастами. Сделал весь фронтенд — плеер подкастов, страницы курсов и контента — и настроил SEO, чтобы сайт находился в Google.",
      en: "A platform that teaches people how to make money through audio and video podcasts. I built the entire frontend — the podcast player, course and content pages — and the SEO that gets it found on Google.",
    },
    image: "/projects/millioooner-club.svg",
    stack: ["Next.js", "TypeScript", "SEO"],
    featured: false,
  },
  {
    slug: "woltify",
    title: "Woltify",
    description: {
      uz: "Onlayn doʻkon startapi, unda yagona frontend dasturchi boʻldim: katalog va qidiruv, savat, buyurtma va shaxsiy kabinetli mijozlar sayti hamda grafiklar, rollar va filtrli jadvallarga ega admin panel.",
      ru: "Стартап интернет-магазина, где я был единственным frontend-разработчиком: клиентский сайт с каталогом и поиском, корзиной, оформлением заказа и личным кабинетом, а также админ-панель с графиками, ролями и таблицами с фильтрами.",
      en: "An online store startup where I was the sole frontend developer: a customer site with catalog search, cart, checkout and accounts, plus an admin dashboard with charts, roles and filterable data tables.",
    },
    image: "/projects/woltify.svg",
    stack: ["React", "JavaScript", "Redux Toolkit", "Material UI", "Chakra UI"],
    featured: false,
  },
  {
    slug: "portfolio",
    title: "Portfolio",
    description: {
      uz: "Shu sayt: uch tilli portfolio, qorongʻi va yorugʻ rejim, silliq animatsiyalar, unit, e2e va accessibility testlari, Lighthouse’da 100 ball.",
      ru: "Этот сайт: портфолио на трёх языках с тёмной и светлой темой, плавной анимацией, unit-, e2e- и a11y-тестами и оценкой 100 в Lighthouse.",
      en: "This site: a trilingual portfolio with dark and light themes, smooth motion, unit, end-to-end and accessibility tests, and a Lighthouse score of 100.",
    },
    image: "/projects/portfolio.jpg",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "next-intl", "Motion"],
    repoUrl: "https://github.com/omonov-farruhbek/portfolio",
    featured: false,
  },
];
