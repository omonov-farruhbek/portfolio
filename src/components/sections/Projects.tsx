import { getLocale, getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience, projects } from "@/content";
import { splitProjects } from "@/lib/content";
import { sectionNumber } from "@/lib/nav";
import { ProjectCard } from "./ProjectCard";

/** Stagger between neighbouring cards. */
const STAGGER_MS = 80;

/** Columns for the smaller cards that never leave a lonely gap in the last row (2 or 4 → 2 columns). */
function restColumns(count: number) {
  return count % 3 === 0 || count > 4 ? "lg:grid-cols-3" : "lg:grid-cols-2";
}

export async function Projects() {
  const t = await getTranslations("projects");
  const locale = await getLocale();
  const { featured, rest } = splitProjects(projects);

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 py-16 sm:py-20">
      <Reveal>
        <SectionHeading
          id="projects-title"
          title={t("title")}
          subtitle={t("subtitle")}
          number={sectionNumber("projects", { hasExperience: experience.length > 0 })}
        />
      </Reveal>

      {featured.length > 0 && (
        <ul className="grid gap-6 md:grid-cols-2">
          {featured.map((project, index) => (
            <li key={project.slug}>
              <Reveal delay={index * STAGGER_MS} className="h-full">
                <ProjectCard project={project} locale={locale} />
              </Reveal>
            </li>
          ))}
        </ul>
      )}

      {rest.length > 0 && (
        <ul className={`mt-6 grid gap-6 sm:grid-cols-2 ${restColumns(rest.length)}`}>
          {rest.map((project, index) => (
            <li key={project.slug}>
              <Reveal delay={index * STAGGER_MS} className="h-full">
                <ProjectCard project={project} locale={locale} />
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
