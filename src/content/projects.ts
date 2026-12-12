import type { Project } from "./types";

// PLACEHOLDER — replace with your real projects. Mark one or two as `featured`.
export const projects: Project[] = [
  {
    slug: "shop-dashboard",
    title: "Shop Dashboard",
    description: {
      uz: "Onlayn doʻkon uchun admin panel: buyurtmalar, mahsulotlar va real vaqtdagi statistika.",
      ru: "Админ-панель интернет-магазина: заказы, товары и статистика в реальном времени.",
      en: "Admin dashboard for an online store: orders, products and real-time analytics.",
    },
    image: "/projects/shop-dashboard.svg",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "TanStack Query"],
    liveUrl: "https://example.com/shop-dashboard",
    repoUrl: "https://github.com/example/shop-dashboard",
    featured: true,
  },
  {
    slug: "travel-planner",
    title: "Travel Planner",
    description: {
      uz: "Sayohat rejalashtiruvchi ilova: xarita, marshrutlar va doʻstlar bilan birga tahrirlash.",
      ru: "Планировщик путешествий: карта, маршруты и совместное редактирование с друзьями.",
      en: "Trip planner with an interactive map, routes and real-time collaboration.",
    },
    image: "/projects/travel-planner.svg",
    stack: ["React", "TypeScript", "Zustand", "Mapbox"],
    liveUrl: "https://example.com/travel-planner",
    repoUrl: "https://github.com/example/travel-planner",
    featured: true,
  },
  {
    slug: "ui-kit",
    title: "UI Kit",
    description: {
      uz: "Qayta ishlatiladigan komponentlar kutubxonasi, Storybook hujjatlari bilan.",
      ru: "Библиотека переиспользуемых компонентов с документацией в Storybook.",
      en: "Reusable component library documented in Storybook.",
    },
    image: "/projects/ui-kit.svg",
    stack: ["React", "TypeScript", "Storybook"],
    repoUrl: "https://github.com/example/ui-kit",
    featured: false,
  },
  {
    slug: "weather-app",
    title: "Weather App",
    description: {
      uz: "Ob-havo ilovasi: joylashuv boʻyicha prognoz, PWA va oflayn rejim.",
      ru: "Приложение погоды: прогноз по геолокации, PWA и офлайн-режим.",
      en: "Weather app with location-based forecasts, PWA support and offline mode.",
    },
    image: "/projects/weather-app.svg",
    stack: ["Vue", "Vite", "PWA"],
    liveUrl: "https://example.com/weather-app",
    repoUrl: "https://github.com/example/weather-app",
    featured: false,
  },
];
