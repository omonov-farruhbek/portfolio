import type { Localized, Project } from "@/content/types";
import type { Locale } from "@/i18n/routing";

export function localize<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}

function formatMonth(month: string, locale: Locale): string {
  const [year, monthIndex] = month.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, monthIndex - 1, 1)),
  );
}

/** `formatPeriod("2023-03", null, "en", "Present")` → `"Mar 2023 — Present"` */
export function formatPeriod(start: string, end: string | null, locale: Locale, presentLabel: string): string {
  const to = end === null ? presentLabel : formatMonth(end, locale);
  return `${formatMonth(start, locale)} — ${to}`;
}

export function splitProjects(list: Project[]): { featured: Project[]; rest: Project[] } {
  return {
    featured: list.filter((p) => p.featured),
    rest: list.filter((p) => !p.featured),
  };
}

/** File name the CV is saved under, so it is easy to find among other candidates' CVs. */
export function cvFileName(name: string): string {
  return `${name} CV.pdf`;
}
