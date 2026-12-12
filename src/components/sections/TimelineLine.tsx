"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

/** Timeline rail that fills with the brand gradient as the reader scrolls through it. Full when motion is reduced. */
export function TimelineLine() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} aria-hidden className="absolute top-3 bottom-3 left-[7px] w-px bg-border">
      <motion.div
        style={{ scaleY: reduceMotion ? 1 : progress }}
        className="absolute inset-0 origin-top bg-[linear-gradient(to_bottom,var(--text-grad-from),var(--text-grad-to))]"
      />
    </div>
  );
}
