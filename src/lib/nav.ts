export type SectionId = "projects" | "experience" | "skills" | "contact";

export interface NavItem {
  id: SectionId;
  /** `#projects` on the home page, `/uz#projects` elsewhere. */
  href: string;
}

interface NavOptions {
  hasExperience: boolean;
  /**
   * Path of the home page when the menu is shown on another page (e.g. a 404), so the links lead
   * back to the sections there. Leave empty on the home page itself.
   */
  homeHref?: string;
}

export function buildNavItems({ hasExperience, homeHref = "" }: NavOptions): NavItem[] {
  const ids: SectionId[] = hasExperience
    ? ["projects", "experience", "skills", "contact"]
    : ["projects", "skills", "contact"];
  return ids.map((id) => ({ id, href: `${homeHref}#${id}` }));
}

/** Two-digit position of a section in the menu ("01", "02"…), so numbering stays gapless when Experience is hidden. */
export function sectionNumber(id: SectionId, { hasExperience }: { hasExperience: boolean }): string {
  const index = buildNavItems({ hasExperience }).findIndex((item) => item.id === id);
  return String(index + 1).padStart(2, "0");
}
