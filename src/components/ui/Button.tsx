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
  "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-[transform,box-shadow,border-color,color] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-grad-from)] motion-safe:hover:-translate-y-0.5";

const variants: Record<Variant, string> = {
  primary: "btn-gradient shadow-[0_8px_24px_-8px_rgba(108,71,255,0.6)] hover:shadow-[0_12px_28px_-8px_rgba(108,71,255,0.75)]",
  outline: "border border-border text-fg hover:border-[var(--text-grad-from)]",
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
