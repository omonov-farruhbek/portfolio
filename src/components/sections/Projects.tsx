import { getLocale, getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/content";
import { splitProjects } from "@/lib/content";
import { ProjectCard } from "./ProjectCard";

export async function Projects() {
  const t = await getTranslations("projects");
  const locale = await getLocale();
  const { featured, rest } = splitProjects(projects);

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 py-20 sm:py-28">
      <Reveal>
        <SectionHeading id="projects-title" title={t("title")} subtitle={t("subtitle")} />
      </Reveal>

      {featured.length > 0 && (
        <ul className="grid gap-6 md:grid-cols-2">
          {featured.map((project, index) => (
            <li key={project.slug}>
              <Reveal delay={index * 100} className="h-full">
                <ProjectCard project={project} locale={locale} />
              </Reveal>
            </li>
          ))}
        </ul>
      )}

      {rest.length > 0 && (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, index) => (
            <li key={project.slug}>
              <Reveal delay={index * 100} className="h-full">
                <ProjectCard project={project} locale={locale} />
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
