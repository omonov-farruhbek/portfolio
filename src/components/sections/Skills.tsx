import { CodeXml, Layers, Palette, Wrench, type LucideIcon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience, skills } from "@/content";
import { localize } from "@/lib/content";
import { sectionNumber } from "@/lib/nav";

/** Icons for the sample group ids; any other group gets a neutral one. */
const groupIcons: Record<string, LucideIcon> = { core: CodeXml, styling: Palette, tooling: Wrench };

export async function Skills() {
  const t = await getTranslations("skills");
  const locale = await getLocale();

  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-20 py-16 sm:py-20">
      <Reveal>
        <SectionHeading
          id="skills-title"
          title={t("title")}
          subtitle={t("subtitle")}
          number={sectionNumber("skills", { hasExperience: experience.length > 0 })}
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((group, index) => {
          const Icon = groupIcons[group.id] ?? Layers;
          return (
            <Reveal key={group.id} delay={index * 80} className="h-full">
              <div
                data-spotlight
                className="spotlight group h-full rounded-2xl border border-border bg-surface p-6 shadow-[var(--card-shadow)] transition-[border-color,transform] duration-500 ease-[var(--ease-out)] hover:border-[color-mix(in_srgb,var(--text-grad-from)_35%,var(--border))] motion-safe:hover:-translate-y-1"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="flex size-10 items-center justify-center rounded-xl border border-border bg-[linear-gradient(135deg,color-mix(in_srgb,var(--text-grad-from)_18%,transparent),color-mix(in_srgb,var(--text-grad-to)_12%,transparent))] text-[var(--text-grad-from)] transition-transform duration-500 ease-[var(--ease-out)] motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-6"
                  >
                    <Icon className="size-5" />
                  </span>
                  <h3 className="font-mono text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                    {localize(group.title, locale)}
                  </h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Chip>{item}</Chip>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
