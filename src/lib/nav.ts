export type SectionId = "projects" | "experience" | "skills" | "contact";

export interface NavItem {
  id: SectionId;
  href: `#${SectionId}`;
}

export function buildNavItems({ hasExperience }: { hasExperience: boolean }): NavItem[] {
  const ids: SectionId[] = hasExperience
    ? ["projects", "experience", "skills", "contact"]
    : ["projects", "skills", "contact"];
  return ids.map((id) => ({ id, href: `#${id}` }));
}

/** Two-digit position of a section in the menu ("01", "02"…), so numbering stays gapless when Experience is hidden. */
export function sectionNumber(id: SectionId, { hasExperience }: { hasExperience: boolean }): string {
  const index = buildNavItems({ hasExperience }).findIndex((item) => item.id === id);
  return String(index + 1).padStart(2, "0");
}
