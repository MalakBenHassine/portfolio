import Image from "next/image";
import { NEW_TAB_HINT_ID } from "@/components/ui/NewTabHint";
import { ExternalLinkIcon } from "@/components/ui/icons/ExternalLinkIcon";
import { GithubIcon } from "@/components/ui/icons/GithubIcon";
import type { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
  const headingId = `project-${project.slug}`;

  return (
    <article aria-labelledby={headingId} className="card flex h-full flex-col p-6">
      {project.image ? (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width ?? 1280}
          height={project.image.height ?? 800}
          sizes="(min-width: 768px) 460px, 100vw"
          className="mb-5 w-full rounded-lg border border-line object-cover"
        />
      ) : null}

      <p className="flex flex-wrap gap-1.5">
        {project.categories.map((category) => (
          <span
            key={category}
            className="rounded-full bg-(--tint)/15 px-2.5 py-0.5 font-mono text-[11px] tracking-wide text-(--tint-deep) uppercase"
          >
            {category}
          </span>
        ))}
      </p>

      <h3 id={headingId} className="mt-3 text-lg">
        {project.title}
      </h3>
      {project.subtitle ? <p className="mt-0.5 text-sm text-(--tint-deep)">{project.subtitle}</p> : null}

      <p className="mt-3 text-[15px] leading-relaxed">{project.description}</p>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.result}</p>

      <p className="mt-4 text-sm text-muted">{project.tech.join(" · ")}</p>

      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5">
        {project.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} — ${project.title}`}
            aria-describedby={NEW_TAB_HINT_ID}
            className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
          >
            {link.kind === "github" ? (
              <GithubIcon className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
            ) : (
              <ExternalLinkIcon className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
            )}
            {link.label}
          </a>
        ))}
      </div>
    </article>
  );
}
