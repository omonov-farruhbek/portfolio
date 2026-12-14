import type { Locale } from "@/i18n/routing";

export type Localized<T = string> = Record<Locale, T>;

export interface Profile {
  name: string;
  intro: Localized;
  openToWork: boolean;
  email: string;
  /** Public path of the CV per locale, e.g. `/cv/cv-uz.pdf`. Point all three at one file if you have a single CV. */
  cv: Record<Locale, string>;
  /** Main technologies shown as chips in the hero. */
  stack: string[];
  /** The strongest facts, shown under the hero intro and in its `developer.ts` card. */
  highlights: Highlight[];
}

export interface Highlight {
  /** Property name in the hero's decorative `developer.ts` card. */
  key: string;
  /** The figure itself, e.g. "2.5 years". */
  value: Localized;
  /** What the figure means, shown under it. */
  label: Localized;
  /** The value as written in the `developer.ts` card; short enough for one line. */
  code: Localized;
}

export interface Project {
  slug: string;
  title: string;
  description: Localized;
  /** Public path, e.g. `/projects/my-app.png`. */
  image: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
}

export interface ExperienceItem {
  /** Localized, because some names (e.g. universities) are translated; repeat the same name for brands. */
  company: Localized;
  role: Localized;
  /** `YYYY-MM` */
  start: string;
  /** `YYYY-MM`, or `null` for the current job. */
  end: string | null;
  achievements: Localized<string[]>;
}

export interface SkillGroup {
  id: string;
  title: Localized;
  items: string[];
}

export interface ContactLink {
  kind: "email" | "telegram" | "linkedin" | "github";
  label: string;
  href: string;
}
