import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { Chip } from "@/components/ui/Chip";
import type { Project } from "@/content/types";
import type { Locale } from "@/i18n/routing";
import { localize } from "@/lib/content";

const linkClass =
  "inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-fg transition-colors hover:text-[var(--text-grad-to)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-grad-from)]";

export function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const t = useTranslations("projects");
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-[border-color,box-shadow] duration-300 hover:border-[color-mix(in_srgb,var(--text-grad-from)_55%,var(--border))] hover:shadow-[0_0_0_1px_color-mix(in_srgb,var(--text-grad-from)_25%,transparent),0_20px_50px_-20px_rgba(108,71,255,0.45)]">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes={project.featured ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          unoptimized={project.image.endsWith(".svg")}
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div>
          {project.featured && (
            <p className="text-gradient mb-2 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase">
              {t("featured")}
            </p>
          )}
          <h3 className={`font-semibold tracking-tight ${project.featured ? "text-xl sm:text-2xl" : "text-lg"}`}>
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{localize(project.description, locale)}</p>
        </div>

        <ul className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech}>
              <Chip>{tech}</Chip>
            </li>
          ))}
        </ul>

        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-auto flex flex-wrap gap-5 pt-1">
            {project.liveUrl && (
              <a href={project.liveUrl} {...external} className={linkClass}>
                {t("live")}
                <span className="sr-only"> — {project.title}</span>
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} {...external} className={linkClass}>
                <GithubIcon className="size-4" aria-hidden />
                {t("code")}
                <span className="sr-only"> — {project.title}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
