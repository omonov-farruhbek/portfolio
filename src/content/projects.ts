import type { Project } from "./types";

// Mark one or two projects as `featured`; they are shown first, in larger cards.
export const projects: Project[] = [
  {
    slug: "tsue-distance-learning",
    title: "TSUE Distance Learning",
    description: {
      uz: "Universitetning masofaviy taʼlim platformasi: uni yagona frontend dasturchi sifatida noldan qurdim, undan 15 000 talaba va oʻqituvchi foydalanadi. Video darslar va kurslar, onlayn test va imtihonlar, topshiriq yuborish, baholash jurnali va admin panel.",
      ru: "Платформа дистанционного обучения университета, которую я с нуля разработал как единственный frontend-разработчик; ею пользуются 15 000 студентов и преподавателей. Видеоуроки и курсы, онлайн-тесты и экзамены, сдача заданий, журнал оценок и админ-панель.",
      en: "The university’s distance learning platform, built from scratch as the sole frontend developer and used by 15,000 students and teachers. Video lessons and courses, online tests and exams, assignment submission, a grade journal and an admin panel.",
    },
    image: "/projects/tsue-distance-learning.jpg",
    stack: ["React", "TypeScript", "Zustand", "TanStack Query", "Shadcn UI"],
    featured: true,
  },
  {
    slug: "inexlynk",
    title: "iNexLynk AI",
    description: {
      uz: "Biznesni sotish va sotib olish uchun sunʼiy intellektli marketpleys, 1 000 foydalanuvchi. Ikki frontend dasturchidan iborat jamoada qidiruv va filtrli eʼlonlar, eʼlon yaratish formasi, profil va avtorizatsiya hamda WebSocket’dagi shaxsiy chatni yaratdim.",
      ru: "Маркетплейс для покупки и продажи бизнеса с интеграцией ИИ, 1 000 пользователей. В команде из двух frontend-разработчиков сделал объявления с поиском и фильтрами, форму создания объявления, профиль и авторизацию, а также личный чат на WebSocket.",
      en: "AI-powered marketplace for buying and selling businesses, with 1,000 users. In a team of two frontend developers, I built the listings with search and filters, the listing form, profiles and authentication, and a private WebSocket chat.",
    },
    image: "/projects/inexlynk.jpg",
    stack: ["Next.js", "TypeScript", "Shadcn UI", "WebSocket"],
    liveUrl: "https://inexlynk.com/en",
    featured: true,
  },
  {
    slug: "mehrli-maktab",
    title: "Mehrli maktab",
    description: {
      uz: "Shifoxonada uzoq davolanayotgan bolalarni oʻqitadigan davlat maktabining rasmiy sayti. Butun saytni yolgʻiz oʻzim yaratdim: uch tilli interfeys, yangiliklar, filiallar sahifasi, murojaat formasi va animatsiyali bosh sahifa.",
      ru: "Официальный сайт государственной школы для детей, которые проходят длительное лечение в больнице. Весь сайт сделал самостоятельно: интерфейс на трёх языках, новости, страница филиалов, форма обращения и анимированная главная.",
      en: "The official website of a state school that teaches children in long-term hospital care. I built the whole site on my own: an interface in three languages, news, a branches page, a contact form and an animated home page.",
    },
    image: "/projects/mehrli-maktab.jpg",
    stack: ["Next.js", "Tailwind CSS", "GSAP"],
    liveUrl: "https://mehrlimaktab.uz",
    featured: false,
  },
  {
    slug: "uzpin",
    title: "Uzpin",
    description: {
      uz: "Oʻyinlar uchun donat doʻkoni: PUBG Mobile, Mobile Legends, Steam, Roblox va Telegram Stars, 7 000 dan ortiq foydalanuvchi. Butun saytni yolgʻiz oʻzim yaratdim: oʻyinlar katalogi va qidiruv, Uzcard va Humo toʻlovlari, hamyon va buyurtmalar tarixi, sovgʻali baraban, blog hamda uch tilli interfeys.",
      ru: "Магазин игрового доната: PUBG Mobile, Mobile Legends, Steam, Roblox и Telegram Stars, более 7 000 пользователей. Весь сайт сделал самостоятельно: каталог игр с поиском, оплата через Uzcard и Humo, кошелёк и история заказов, колесо призов, блог и интерфейс на трёх языках.",
      en: "A game top-up store for PUBG Mobile, Mobile Legends, Steam, Roblox and Telegram Stars, with over 7,000 users. I built the whole site on my own: a searchable game catalog, Uzcard and Humo payments, a wallet and order history, a daily prize wheel, a blog and an interface in three languages.",
    },
    image: "/projects/uzpin.jpg",
    stack: ["React", "TanStack Router", "TanStack Query", "Zustand", "Tailwind CSS"],
    liveUrl: "https://uzpin.games",
    featured: false,
  },
  {
    slug: "uzpinhub",
    title: "UzpinHUB",
    description: {
      uz: "Oʻyin valyutalari, Steam, Telegram Stars va gift kartalarni ulgurji narxda sotadigan B2B reseller platformasi, 5 000 dan ortiq foydalanuvchi. Butun saytni yolgʻiz oʻzim yaratdim: reseller paneli va katalog, USDT balansi (Binance Pay, TRC20, BEP20, TON), buyurtma va tranzaksiyalar tarixi, REST API hujjatlari hamda uch tilli interfeys.",
      ru: "B2B-платформа для реселлеров: игровая валюта, Steam, Telegram Stars и подарочные карты по оптовым ценам, более 5 000 пользователей. Весь сайт сделал самостоятельно: панель реселлера и каталог, баланс в USDT (Binance Pay, TRC20, BEP20, TON), история заказов и транзакций, документация REST API и интерфейс на трёх языках.",
      en: "A B2B reseller platform for game currencies, Steam, Telegram Stars and gift cards at wholesale prices, with over 5,000 users. I built the whole site on my own: a reseller panel and catalog, a USDT balance (Binance Pay, TRC20, BEP20, TON), order and transaction history, REST API docs and an interface in three languages.",
    },
    image: "/projects/uzpinhub.jpg",
    stack: ["React", "TanStack Router", "TanStack Query", "i18next", "Tailwind CSS"],
    liveUrl: "https://www.uzpinhub.uz",
    featured: false,
  },
  {
    slug: "funway",
    title: "Funway",
    description: {
      uz: "Oʻzbekistondagi istirohat bogʻlarida kassa oldidagi navbatlarni yoʻqotadigan onlayn chipta xizmati, 1 000 dan kam foydalanuvchi. Ikki frontend dasturchidan iborat jamoada chipta xaridi, Click, Payme va Uzum toʻlovlari hamda admin panelni yaratdim.",
      ru: "Онлайн-продажа билетов в парки Узбекистана без очередей в кассу, менее 1 000 пользователей. В команде из двух frontend-разработчиков сделал покупку билетов, оплату через Click, Payme и Uzum и админ-панель.",
      en: "Online tickets for parks in Uzbekistan that end long box-office queues, with under 1,000 users. In a team of two frontend developers, I built the ticket purchase flow, Click, Payme and Uzum payments, and the admin panel.",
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
    liveUrl: "https://millionerclub.uz/en",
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
];
