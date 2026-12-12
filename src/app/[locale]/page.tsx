import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/content";

export default async function HomePage() {
  const t = await getTranslations();

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <h1 className="py-24 text-4xl font-bold">{t("hero.role")}</h1>

      <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 py-20">
        <SectionHeading id="projects-title" title={t("projects.title")} subtitle={t("projects.subtitle")} />
      </section>

      {experience.length > 0 && (
        <section id="experience" aria-labelledby="experience-title" className="scroll-mt-20 py-20">
          <SectionHeading id="experience-title" title={t("experience.title")} />
        </section>
      )}

      <section id="skills" aria-labelledby="skills-title" className="scroll-mt-20 py-20">
        <SectionHeading id="skills-title" title={t("skills.title")} />
      </section>

      <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 py-20">
        <SectionHeading id="contact-title" title={t("contact.title")} />
      </section>
    </div>
  );
}
