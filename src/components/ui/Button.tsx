import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
  children: ReactNode;
}

const base =
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-[transform,box-shadow,border-color,color,background-color] duration-300 ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-grad-from)] motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] motion-safe:active:duration-100";

const variants: Record<Variant, string> = {
  primary:
    "btn-gradient btn-shine shadow-[0_8px_24px_-8px_rgba(108,71,255,0.6)] hover:shadow-[0_14px_32px_-8px_rgba(108,71,255,0.8)]",
  outline:
    "border border-border bg-surface/40 text-fg backdrop-blur-sm hover:border-[var(--text-grad-from)] hover:bg-surface",
};

export function Button({ href, variant = "primary", external, className = "", children, ...rest }: ButtonProps) {
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
