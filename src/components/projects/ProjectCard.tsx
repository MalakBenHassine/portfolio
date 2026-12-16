import { ArchitecturePreview } from "@/components/projects/ArchitecturePreview";
import { NEW_TAB_HINT_ID } from "@/components/ui/NewTabHint";
import { ExternalLinkIcon } from "@/components/ui/icons/ExternalLinkIcon";
import { GithubIcon } from "@/components/ui/icons/GithubIcon";
import type { Project } from "@/lib/types";

/** The rows every project card shows, in the same order, so two cards can be compared. */
const rows = [
  { label: "Problem", key: "problem" },
  { label: "My role", key: "role" },
  { label: "Key achievement", key: "achievement" },
] as const;

/**
 * `impactHref` points at the Engineering Impact card for this project: the card keeps one
 * sentence, and the full set of numbers is stated once, up there.
 */
export function ProjectCard({ project, caseStudyHref }: { project: Project; caseStudyHref?: string }) {
  const headingId = `project-${project.slug}`;
  const featured = project.featured === true;

  return (
    <article
      aria-labelledby={headingId}
      className={`card flex h-full flex-col ${featured ? "p-6 sm:p-8" : "p-6"}`}
    >
      {featured ? <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-(--tint)" /> : null}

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

      <h3 id={headingId} className={`mt-3 ${featured ? "text-2xl" : "text-lg"}`}>
        {project.title}
      </h3>
      <p className="mt-0.5 text-sm text-(--tint-deep)">{project.subtitle}</p>

      {featured && project.diagram ? (
        <a
          href={`#arch-${project.diagram}`}
          aria-label={`See the ${project.title} architecture diagram`}
          className="mt-5 block rounded-xl border border-line bg-paper px-4 py-3 transition-colors hover:border-(--tint)/50"
        >
          <ArchitecturePreview diagramId={project.diagram} />
          <span className="mt-2 block text-center font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
            Architecture →
          </span>
        </a>
      ) : null}

      <dl className="mt-5 space-y-3">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">{row.label}</dt>
            <dd className="mt-1 text-[15px] leading-relaxed">{project[row.key]}</dd>
          </div>
        ))}

        <div>
          <dt className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">Impact</dt>
          <dd className="mt-1 text-[15px] leading-relaxed">
            {project.impact}
            {caseStudyHref ? (
              <>
                {" "}
                <a
                  href={caseStudyHref}
                  className="group font-medium whitespace-nowrap text-(--tint-deep) underline-offset-4 hover:underline"
                >
                  See full impact
                  <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                    {" →"}
                  </span>
                </a>
              </>
            ) : null}
          </dd>
        </div>
      </dl>

      <p className="mt-5 text-sm text-muted">{project.tech.join(" · ")}</p>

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
