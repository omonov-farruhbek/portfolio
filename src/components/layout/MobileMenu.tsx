"use client";

import { AnimatePresence, motion, type Variants } from "motion/react";
import { useTranslations } from "next-intl";
import type { NavItem, SectionId } from "@/lib/nav";

interface MobileMenuProps {
  id: string;
  open: boolean;
  items: NavItem[];
  active: SectionId | null;
  onNavigate: () => void;
}

// Enter decelerates with a short stagger; exit is quicker and all at once.
const panel: Variants = {
  closed: { opacity: 0, y: -8, transition: { duration: 0.14, ease: "easeIn" } },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.04, delayChildren: 0.03 },
  },
};

const row: Variants = {
  closed: { opacity: 0, x: -10 },
  open: { opacity: 1, x: 0, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } },
};

/** Reduced motion is honoured by the MotionConfig in Header. */
export function MobileMenu({ id, open, items, active, onNavigate }: MobileMenuProps) {
  const t = useTranslations("nav");

  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          id={id}
          aria-label={t("menu")}
          variants={panel}
          initial="closed"
          animate="open"
          exit="closed"
          className="border-t border-border bg-bg/95 px-5 py-4 backdrop-blur md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {items.map((item) => {
              const current = active === item.id;
              return (
                <motion.li key={item.id} variants={row}>
                  <a
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={current ? "true" : undefined}
                    className={`flex items-center justify-between rounded-lg px-3 py-3 text-base text-fg transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-[var(--text-grad-from)] ${
                      current ? "bg-surface" : ""
                    }`}
                  >
                    {t(item.id)}
                    {current && (
                      <span
                        aria-hidden
                        className="size-1.5 rounded-full bg-[linear-gradient(135deg,var(--text-grad-from),var(--text-grad-to))]"
                      />
                    )}
                  </a>
                </motion.li>
              );
            })}
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
