import { getLocale, getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/content";
import { formatPeriod, localize } from "@/lib/content";
import { sectionNumber } from "@/lib/nav";
import { TimelineLine } from "./TimelineLine";

export async function Experience() {
  if (experience.length === 0) return null;

  const t = await getTranslations("experience");
  const locale = await getLocale();

  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-20 py-16 sm:py-20">
      <Reveal>
        <SectionHeading
          id="experience-title"
          title={t("title")}
          subtitle={t("subtitle")}
          number={sectionNumber("experience", { hasExperience: true })}
        />
      </Reveal>

      <div className="relative">
        <TimelineLine />
        <ol className="space-y-6">
          {experience.map((item, index) => {
            const current = item.end === null;
            return (
              <li key={`${item.company.en}-${item.start}`} className="relative pl-9 sm:pl-12">
                <span aria-hidden className="absolute top-7 left-0 flex size-[15px]">
                  {current && (
                    <span className="absolute inline-flex size-full rounded-full bg-[var(--text-grad-from)] opacity-50 motion-safe:animate-ping" />
                  )}
                  <span className="relative inline-flex size-[15px] rounded-full border-[3px] border-bg bg-[linear-gradient(135deg,var(--text-grad-from),var(--text-grad-to))]" />
                </span>
                <Reveal delay={index * 80}>
                  <div
                    data-spotlight
                    className="spotlight rounded-2xl border border-border bg-surface/60 p-5 transition-colors duration-300 hover:border-[color-mix(in_srgb,var(--text-grad-from)_35%,var(--border))] sm:p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                      <h3 className="text-lg font-semibold tracking-tight">
                        {localize(item.role, locale)} <span className="text-muted">· {localize(item.company, locale)}</span>
                      </h3>
                      <p
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-xs ${
                          current ? "border-success/30 bg-success/10 text-success" : "border-border text-muted"
                        }`}
                      >
                        {formatPeriod(item.start, item.end, locale, t("present"))}
                      </p>
                    </div>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                      {localize(item.achievements, locale).map((achievement) => (
                        <li key={achievement} className="flex gap-3">
                          <span
                            aria-hidden
                            className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-[var(--text-grad-from)] opacity-70"
                          />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
