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
