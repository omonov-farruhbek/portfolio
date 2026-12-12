import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(routing.locales.map((locale) => [locale, `${siteConfig.url}/${locale}`]));

  return routing.locales.map((locale) => ({
    url: `${siteConfig.url}/${locale}`,
    alternates: { languages },
    changeFrequency: "monthly",
    priority: 1,
  }));
}
