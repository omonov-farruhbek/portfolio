interface SectionHeadingProps {
  id: string;
  title: string;
  subtitle?: string;
}

/** Section title; the `id` goes on the heading so the section can label itself with aria-labelledby. */
export function SectionHeading({ id, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-10">
      {subtitle && <p className="mb-2 font-mono text-xs uppercase tracking-[0.16em] text-muted">{subtitle}</p>}
      <h2 id={id} className="text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}
