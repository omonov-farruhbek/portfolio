import { Download, Mail } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { ContactIcon } from "@/components/layout/ContactIcon";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { contacts, experience, profile } from "@/content";
import { cvFileName } from "@/lib/content";
import { sectionNumber } from "@/lib/nav";
import { CopyEmailButton } from "./CopyEmailButton";

export async function Contact() {
  const t = await getTranslations();
  const locale = await getLocale();
  const socials = contacts.filter((contact) => contact.kind !== "email");

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 py-16 sm:py-20">
      <Reveal>
        {/* The 1px padding shows the frame's rotating gradient as the card's border. */}
        <div className="beam-frame rounded-3xl p-px">
          <div className="relative isolate overflow-hidden rounded-[calc(1.5rem-1px)] bg-surface px-6 py-14 text-center sm:px-12 sm:py-20">
            <div
              aria-hidden
              className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_100%,black,transparent)]"
            />
            <div
              aria-hidden
              className="absolute -bottom-48 left-1/2 -z-10 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]"
            />

            <div className="flex justify-center">
              <Eyebrow number={sectionNumber("contact", { hasExperience: experience.length > 0 })}>
                {t("nav.contact")}
              </Eyebrow>
            </div>
            <h2
              id="contact-title"
              className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-5xl"
            >
              {t("contact.title")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-muted sm:text-lg">{t("contact.text")}</p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-md text-lg font-semibold break-all underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-grad-from)] sm:text-xl"
              >
                <Mail className="size-5 shrink-0" aria-hidden />
                {profile.email}
              </a>
              <CopyEmailButton email={profile.email} />
            </div>

            <ul className="mt-8 flex flex-wrap justify-center gap-3">
              {socials.map((contact) => (
                <li key={contact.kind}>
                  <a
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-bg/40 px-4 py-2 text-sm transition-[border-color,background-color,transform] duration-300 ease-[var(--ease-out)] hover:border-[var(--text-grad-from)] hover:bg-bg/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-grad-from)] motion-safe:hover:-translate-y-0.5"
                  >
                    <ContactIcon
                      kind={contact.kind}
                      className="size-4 transition-transform duration-300 motion-safe:group-hover:scale-110"
                    />
                    {contact.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Button href={profile.cv[locale]} download={cvFileName(profile.name)}>
                <Download className="size-4" aria-hidden />
                {t("hero.cv")}
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
