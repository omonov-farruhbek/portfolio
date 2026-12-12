"use client";

import { useEffect } from "react";

/**
 * Mounted once: marks every `[data-reveal]` element `is-visible` when it enters the viewport.
 * Content is only hidden after this runs (it adds `reveal-ready` to <html>), so a slow or failed
 * script never leaves sections blank. Whatever is already on screen is marked visible first.
 */
export function RevealObserver() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const pending = elements.filter((el) => {
      const { top, bottom } = el.getBoundingClientRect();
      const onScreen = top < window.innerHeight && bottom > 0;
      if (onScreen) el.classList.add("is-visible");
      return !onScreen;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );

    pending.forEach((el) => observer.observe(el));
    document.documentElement.classList.add("reveal-ready");
    return () => observer.disconnect();
  }, []);

  return null;
}
