"use client";

import { useLocale, useTranslations } from "next-intl";
import { Fragment } from "react";
import { getPathname, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/**
 * Plain links (a full navigation is needed anyway because the root layout changes per locale).
 * The current `#section` is appended on click so the reader stays where they were.
 */
export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("locale");

  return (
    <div role="group" aria-label={t("label")} className="flex items-center gap-1 font-mono text-xs">
      {routing.locales.map((target, index) => {
        const href = getPathname({ href: pathname, locale: target });
        const current = target === locale;
        return (
          <Fragment key={target}>
            {/* Dropped on phones: the ~22px they take is what lets the logo show in full at 360px. */}
            {index > 0 && (
              <span aria-hidden className="hidden text-border sm:inline">
                ·
              </span>
            )}
            <a
              href={href}
              hrefLang={target}
              lang={target}
              aria-current={current ? "true" : undefined}
              onClick={(event) => {
                event.currentTarget.href = href + window.location.hash;
              }}
              className={`rounded px-1.5 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-[var(--text-grad-from)] ${
                current ? "text-fg" : "text-muted hover:text-fg"
              }`}
            >
              {target.toUpperCase()}
            </a>
          </Fragment>
        );
      })}
    </div>
  );
}
