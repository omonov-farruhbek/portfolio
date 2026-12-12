import { Download, Mail } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { ContactIcon } from "@/components/layout/ContactIcon";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { contacts, profile } from "@/content";
import { cvFileName } from "@/lib/content";
import { CopyEmailButton } from "./CopyEmailButton";

export async function Contact() {
  const t = await getTranslations();
  const locale = await getLocale();
  const socials = contacts.filter((contact) => contact.kind !== "email");

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 py-20 sm:py-28">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-3xl border border-border bg-surface px-6 py-12 sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="absolute -bottom-40 -left-24 -z-10 h-[420px] w-[520px] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]"
          />

          <h2 id="contact-title" className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            {t("contact.title")}
          </h2>
          <p className="mt-4 max-w-xl text-muted">{t("contact.text")}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 text-lg font-semibold break-all underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-grad-from)]"
            >
              <Mail className="size-5 shrink-0" aria-hidden />
              {profile.email}
            </a>
            <CopyEmailButton email={profile.email} />
          </div>

          <ul className="mt-8 flex flex-wrap gap-3">
            {socials.map((contact) => (
              <li key={contact.kind}>
                <a
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm transition-colors hover:border-[var(--text-grad-from)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-grad-from)]"
                >
                  <ContactIcon kind={contact.kind} className="size-4" />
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
      </Reveal>
    </section>
  );
}
