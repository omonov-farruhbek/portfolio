"use client";

import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Link } from "@/i18n/navigation";
import { buildNavItems } from "@/lib/nav";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

const MENU_ID = "mobile-menu";

function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function useScrolled() {
  return useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > 8,
    () => false,
  );
}

interface HeaderProps {
  /** Shown as the `<firstname />` logo. */
  name: string;
  hasExperience: boolean;
}

export function Header({ name, hasExperience }: HeaderProps) {
  const t = useTranslations("nav");
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const items = buildNavItems({ hasExperience });
  const logo = name.split(" ")[0].toLowerCase();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        solid ? "border-b border-border bg-bg/75 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <Link
          href="/"
          className="min-w-0 truncate font-mono text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-grad-from)]"
        >
          <span className="text-gradient">&lt;{logo} /&gt;</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm md:flex">
          {items.map((item) => (
            <a key={item.id} href={item.href} className="text-muted transition-colors hover:text-fg">
              {t(item.id)}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <LocaleSwitcher />
          <ThemeToggle />
          <button
            type="button"
            aria-label={t("menu")}
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-fg md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-grad-from)]"
          >
            {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
          </button>
        </div>
      </div>

      <MobileMenu id={MENU_ID} open={open} items={items} onNavigate={() => setOpen(false)} />
    </header>
  );
}
