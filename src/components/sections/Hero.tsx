import { ArrowRight, Download } from "lucide-react";
import type { CSSProperties } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { profile } from "@/content";
import { cvFileName, localize } from "@/lib/content";
import { HeroGlow } from "./HeroGlow";

/** CSS-only entrance (no JS needed, so the LCP heading is never held back by hydration). */
const enter = (delay: number) => ({ style: { "--delay": `${delay}ms` } as CSSProperties });

export async function Hero() {
  const t = await getTranslations("hero");
  const locale = await getLocale();

  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="bg-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
      />
      <HeroGlow />

      <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-24 sm:px-8 sm:pt-28 sm:pb-32">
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
          className="hero-rise mt-6 max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-6xl"
        >
          {t("greeting", { name: profile.name })}
          <br />
          <span className="text-gradient">{t("role")}</span>
        </h1>

        <p {...enter(160)} className="hero-in mt-6 max-w-xl text-base text-muted sm:text-lg">
          {localize(profile.intro, locale)}
        </p>

        <div {...enter(240)} className="hero-in mt-8 flex flex-wrap gap-3">
          <Button href={profile.cv[locale]} download={cvFileName(profile.name)}>
            <Download className="size-4" aria-hidden />
            {t("cv")}
          </Button>
          <Button href="#contact" variant="outline">
            {t("contact")}
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </div>

        <ul {...enter(320)} className="hero-in mt-10 flex flex-wrap gap-2">
          {profile.stack.map((tech) => (
            <li key={tech}>
              <Chip>{tech}</Chip>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
