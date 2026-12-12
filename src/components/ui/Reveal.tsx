import type { CSSProperties, ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Stagger delay in milliseconds. */
  delay?: number;
  className?: string;
}

/**
 * Fades its children in when scrolled into view (see RevealObserver).
 * Hidden only when the `js` class is on <html> and the user allows motion,
 * so content is always visible without JavaScript or with reduced motion.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <div data-reveal className={className} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}
