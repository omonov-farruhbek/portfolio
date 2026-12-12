import { getLocale, getTranslations } from "next-intl/server";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills } from "@/content";
import { localize } from "@/lib/content";

export async function Skills() {
  const t = await getTranslations("skills");
  const locale = await getLocale();

  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-20 py-20 sm:py-28">
      <Reveal>
        <SectionHeading id="skills-title" title={t("title")} />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((group, index) => (
          <Reveal key={group.id} delay={index * 100} className="h-full">
            <div className="h-full rounded-2xl border border-border bg-surface p-6">
              <h3 className="font-mono text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                {localize(group.title, locale)}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Chip>{item}</Chip>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
