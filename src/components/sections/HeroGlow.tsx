"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

const GLOW_W = 620;
const GLOW_H = 520;

/** Soft brand glow resting top-right; on precise pointers it follows the cursor inside the hero. */
export function HeroGlow() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 60, damping: 20 });
  const springY = useSpring(y, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const hero = ref.current?.parentElement;
    if (!hero || reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (event: PointerEvent) => {
      const glow = ref.current?.firstElementChild?.getBoundingClientRect();
      if (!glow) return;
      // Offset from the glow's resting centre (current position minus current translation).
      const restX = glow.left + glow.width / 2 - springX.get();
      const restY = glow.top + glow.height / 2 - springY.get();
      x.set(event.clientX - restX);
      y.set(event.clientY - restY);
    };
    const onLeave = () => {
      x.set(0);
      y.set(0);
    };

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, [reduceMotion, x, y, springX, springY]);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        style={{ x: springX, y: springY, width: GLOW_W, height: GLOW_H }}
        className="absolute -top-40 -right-32 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]"
      />
    </div>
  );
}
