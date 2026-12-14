import { ArrowRight, Download } from "lucide-react";
import type { CSSProperties } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { profile } from "@/content";
import { cvFileName, localize } from "@/lib/content";
import { HeroCode } from "./HeroCode";
import { HeroGlow } from "./HeroGlow";

/** CSS-only entrance (no JS needed, so the LCP heading is never held back by hydration). */
const enter = (delay: number) => ({ style: { "--delay": `${delay}ms` } as CSSProperties });

export async function Hero() {
  const t = await getTranslations("hero");
  const locale = await getLocale();

  return (
    // Pulled up under the transparent sticky header so the grid and glow start at the very top.
    <section className="relative isolate -mt-16 overflow-hidden pt-16">
      <div
        aria-hidden
        className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_90%_80%_at_50%_0%,black_45%,transparent)]"
      />
      <div
        aria-hidden
        className="aurora pointer-events-none absolute -bottom-48 -left-40 -z-10 h-[480px] w-[640px] rounded-full bg-[radial-gradient(closest-side,var(--glow-2),transparent)]"
      />
      {/* Fades the backdrop into the page so the hero never ends on a hard edge. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-[linear-gradient(to_bottom,transparent,var(--bg))]"
      />
      <HeroGlow />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 pt-20 pb-24 sm:px-8 sm:pt-28 sm:pb-32 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,1fr)_25rem] lg:py-20">
        <div>
          {profile.openToWork && (
            <p
              {...enter(0)}
              className="hero-in inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-medium text-success"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-success opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-success" />
              </span>
              {t("badge")}
            </p>
          )}

          <h1
            {...enter(80)}
            className="hero-rise mt-6 text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-6xl lg:text-[3.5rem]"
          >
            {t("greeting", { name: profile.name })}
            <br />
            <span className="text-gradient">{t("role")}</span>
          </h1>

          <p {...enter(160)} className="hero-in mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {localize(profile.intro, locale)}
          </p>

          <dl
            {...enter(240)}
            className="hero-in mt-8 grid max-w-xl gap-x-6 gap-y-5 border-t border-border pt-6 sm:grid-cols-[0.8fr_1fr_1.3fr]"
          >
            {profile.highlights.map((highlight) => (
              // The figure reads first on screen; the label stays the term for assistive tech.
              <div key={highlight.key} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-sm leading-snug text-muted">{localize(highlight.label, locale)}</dt>
                <dd className="text-lg font-semibold tracking-tight whitespace-nowrap text-fg">{localize(highlight.value, locale)}</dd>
              </div>
            ))}
          </dl>

          <div {...enter(320)} className="hero-in mt-8 flex flex-wrap gap-3">
            <Button href={profile.cv[locale]} download={cvFileName(profile.name)}>
              <Download className="size-4" aria-hidden />
              {t("cv")}
            </Button>
            <Button href="#contact" variant="outline">
              {t("contact")}
              <ArrowRight
                className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5"
                aria-hidden
              />
            </Button>
          </div>

          <ul {...enter(400)} className="hero-in mt-8 flex flex-wrap gap-2">
            {profile.stack.map((tech) => (
              <li key={tech}>
                <Chip>{tech}</Chip>
              </li>
            ))}
          </ul>
        </div>

        <div {...enter(480)} className="hero-in hidden lg:block">
          <HeroCode locale={locale} />
        </div>
      </div>

      <a
        href="#projects"
        aria-label={t("scroll")}
        className="no-print absolute bottom-6 left-1/2 hidden -translate-x-1/2 rounded-full p-1 text-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-grad-from)] lg:block"
      >
        <span className="flex h-9 w-6 justify-center rounded-full border-2 border-current pt-2">
          <span className="scroll-cue-dot size-1.5 rounded-full bg-current" />
        </span>
      </a>
    </section>
  );
}
