interface EyebrowProps {
  /** Two-digit section number ("01"), decorative. */
  number?: string;
  children: string;
}

/** Small mono label above a heading: `01 ── Selected work`. */
export function Eyebrow({ number, children }: EyebrowProps) {
  return (
    <p className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-muted uppercase">
      {number && (
        <>
          <span aria-hidden className="text-gradient font-semibold">
            {number}
          </span>
          <span
            aria-hidden
            className="h-px w-8 bg-[linear-gradient(90deg,var(--text-grad-from),transparent)]"
          />
        </>
      )}
      {children}
    </p>
  );
}

interface SectionHeadingProps {
  id: string;
  title: string;
  subtitle?: string;
  number?: string;
}

/** Section title; the `id` goes on the heading so the section can label itself with aria-labelledby. */
export function SectionHeading({ id, title, subtitle, number }: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-12">
      {subtitle && <Eyebrow number={number}>{subtitle}</Eyebrow>}
      <h2 id={id} className="text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}
