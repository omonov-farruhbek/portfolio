"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useTranslations } from "next-intl";
import type { NavItem } from "@/lib/nav";

interface MobileMenuProps {
  id: string;
  open: boolean;
  items: NavItem[];
  onNavigate: () => void;
}

export function MobileMenu({ id, open, items, onNavigate }: MobileMenuProps) {
  const t = useTranslations("nav");

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          <motion.nav
            id={id}
            aria-label={t("menu")}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="border-t border-border bg-bg/95 px-5 py-4 backdrop-blur md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={onNavigate}
                    className="block rounded-lg px-3 py-3 text-base text-fg hover:bg-surface focus-visible:outline-2 focus-visible:outline-[var(--text-grad-from)]"
                  >
                    {t(item.id)}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
