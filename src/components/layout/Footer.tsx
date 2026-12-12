import { getTranslations } from "next-intl/server";
import { contacts, profile } from "@/content";
import { ContactIcon } from "./ContactIcon";

async function getBuildYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const t = await getTranslations("footer");
  const year = await getBuildYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
        <p>
          © {year} {profile.name}. {t("rights")}
        </p>
        <ul className="flex items-center gap-2">
          {contacts.map((contact) => (
            <li key={contact.kind}>
              <a
                href={contact.href}
                aria-label={contact.label}
                title={contact.label}
                {...(contact.kind === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                className="inline-flex size-10 items-center justify-center rounded-lg transition-[color,background-color,transform] duration-300 hover:bg-surface hover:text-fg focus-visible:outline-2 focus-visible:outline-[var(--text-grad-from)] motion-safe:hover:-translate-y-0.5"
              >
                <ContactIcon kind={contact.kind} className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
