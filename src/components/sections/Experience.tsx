import { getLocale, getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/content";
import { formatPeriod, localize } from "@/lib/content";

export async function Experience() {
  if (experience.length === 0) return null;

  const t = await getTranslations("experience");
  const locale = await getLocale();

  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-20 py-20 sm:py-28">
      <Reveal>
        <SectionHeading id="experience-title" title={t("title")} />
      </Reveal>

      <ol className="relative ml-2 border-l border-border">
        {experience.map((item, index) => (
          <li key={`${item.company}-${item.start}`} className="relative pb-12 pl-8 last:pb-0">
            <span
              aria-hidden
              className="absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 border-bg bg-[linear-gradient(135deg,var(--text-grad-from),var(--text-grad-to))]"
            />
            <Reveal delay={index * 100}>
              <p className="font-mono text-xs text-muted">
                {formatPeriod(item.start, item.end, locale, t("present"))}
              </p>
              <h3 className="mt-2 text-lg font-semibold tracking-tight">
                {localize(item.role, locale)} <span className="text-muted">· {item.company}</span>
              </h3>
              <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-border">
                {localize(item.achievements, locale).map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
