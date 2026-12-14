"use client";

import { Menu, X } from "lucide-react";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState, useSyncExternalStore } from "react";
import { getPathname, Link, usePathname } from "@/i18n/navigation";
import { buildNavItems, type SectionId } from "@/lib/nav";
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

/** The section crossing the middle of the viewport, or null (e.g. while the hero is in view). */
function useActiveSection(ids: SectionId[]) {
  const [active, setActive] = useState<SectionId | null>(null);
  const key = ids.join(",");

  useEffect(() => {
    const sections = key
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          setActive((current) => (entry.isIntersecting ? id : current === id ? null : current));
        }
      },
      // A thin band across the middle of the screen: whichever section covers it is "current".
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [key]);

  return active;
}

interface HeaderProps {
  /** Shown as the `<firstname />` logo. */
  name: string;
  hasExperience: boolean;
}

export function Header({ name, hasExperience }: HeaderProps) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const onHome = usePathname() === "/";
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  // Off the home page (e.g. on a 404) the sections aren't here, so the links lead back to them.
  const items = buildNavItems({ hasExperience, homeHref: onHome ? "" : getPathname({ href: "/", locale }) });
  const active = useActiveSection(items.map((item) => item.id));
  const logo = name.split(" ")[0].toLowerCase();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });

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
    <MotionConfig reducedMotion="user">
      <header
        className={`sticky top-0 z-40 transition-[background-color,border-color] duration-300 ${
          solid ? "border-b border-border bg-bg/75 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
          <Link
            href="/"
            className="group min-w-0 truncate rounded font-mono text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-grad-from)]"
          >
            <span className="text-gradient">&lt;{logo} /&gt;</span>
          </Link>

          <nav className="hidden items-center gap-1 text-sm md:flex">
            {items.map((item) => {
              const current = active === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={current ? "true" : undefined}
                  className={`relative isolate rounded-full px-3.5 py-1.5 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-grad-from)] ${
                    current ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {current && (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden
                      className="absolute inset-0 -z-10 rounded-full border border-border bg-surface"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {t(item.id)}
                </a>
              );
            })}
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
              className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-fg transition-colors hover:bg-surface md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-grad-from)]"
            >
              <span key={String(open)} className="icon-pop inline-flex">
                {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
              </span>
            </button>
          </div>
        </div>

        {/* Reading progress along the header's bottom edge. */}
        <motion.div
          aria-hidden
          style={{ scaleX: progress, opacity: scrolled ? 1 : 0 }}
          className="absolute inset-x-0 -bottom-px h-px origin-left bg-[linear-gradient(90deg,var(--text-grad-from),var(--text-grad-to))] transition-opacity duration-300"
        />

        <MobileMenu id={MENU_ID} open={open} items={items} active={active} onNavigate={() => setOpen(false)} />
      </header>
    </MotionConfig>
  );
}
