import { getTranslations } from "next-intl/server";
import { Hero } from "@/components/sections/Hero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/content";

export default async function HomePage() {
  const t = await getTranslations();

  return (
    <>
      <Hero />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 py-20">
          <Reveal>
            <SectionHeading id="projects-title" title={t("projects.title")} subtitle={t("projects.subtitle")} />
          </Reveal>
        </section>

        {experience.length > 0 && (
          <section id="experience" aria-labelledby="experience-title" className="scroll-mt-20 py-20">
            <Reveal>
              <SectionHeading id="experience-title" title={t("experience.title")} />
            </Reveal>
          </section>
        )}

        <section id="skills" aria-labelledby="skills-title" className="scroll-mt-20 py-20">
          <Reveal>
            <SectionHeading id="skills-title" title={t("skills.title")} />
          </Reveal>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 py-20">
          <Reveal>
            <SectionHeading id="contact-title" title={t("contact.title")} />
          </Reveal>
        </section>
      </div>
    </>
  );
}
