"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

/** Timeline rail that fills with the brand gradient as the reader scrolls through it. Full when motion is reduced. */
export function TimelineLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} aria-hidden className="absolute top-3 bottom-3 left-[7px] w-px bg-border">
      {/* The server can't know the motion preference, so the inline scale is always rendered
          (keeping hydration in sync) and reduced motion overrides it in CSS to show the full line. */}
      <motion.div
        style={{ scaleY: progress }}
        className="absolute inset-0 origin-top bg-[linear-gradient(to_bottom,var(--text-grad-from),var(--text-grad-to))] motion-reduce:transform-none!"
      />
    </div>
  );
}
