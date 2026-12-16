"use client";

import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/cn";
import type { Project, ProjectCategory } from "@/lib/types";

type Filter = "All" | ProjectCategory;

interface ProjectsGridProps {
  projects: Project[];
  categories: ProjectCategory[];
  /** Project slugs that have an Engineering Impact card to link to. */
  caseStudySlugs: string[];
}

/** The two accents alternate, so two cards side by side never share a colour. */
const tints = ["primary", "secondary"] as const;

export function ProjectsGrid({ projects, categories, caseStudySlugs }: ProjectsGridProps) {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...categories];

  const { featured, rest } = useMemo(() => {
    const shown = filter === "All" ? projects : projects.filter((project) => project.categories.includes(filter));
    return {
      featured: shown.filter((project) => project.featured),
      rest: shown.filter((project) => !project.featured),
    };
  }, [filter, projects]);

  const total = featured.length + rest.length;

  const cardStyle = (index: number): CSSProperties =>
    ({ "--d": index % 2, "--tint": `var(--color-${tints[index % tints.length]})` }) as CSSProperties;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {filters.map((item) => {
          const isActive = item === filter;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={isActive}
              onClick={() => setFilter(item)}
              className={cn(
                "min-h-11 rounded-full border px-4 py-2 text-sm transition-[color,background-color,border-color,transform] duration-200 hover:-translate-y-0.5",
                isActive
                  ? "border-(--tint) bg-(--tint)/12 text-(--tint-deep)"
                  : "border-line bg-card text-muted hover:border-(--tint)/40 hover:text-ink",
              )}
            >
              {item}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-3 text-sm text-muted">
        {total} {total === 1 ? "project" : "projects"}
        {filter === "All" ? "" : ` in ${filter}`}
      </p>

      {featured.length ? (
        <ul className="mt-8 grid items-start gap-5 lg:grid-cols-2">
          {featured.map((project, index) => (
            <li key={project.slug} data-reveal style={cardStyle(index)} className="tinted">
              <ProjectCard
                project={project}
                caseStudyHref={caseStudySlugs.includes(project.slug) ? `#impact-${project.slug}` : undefined}
              />
            </li>
          ))}
        </ul>
      ) : null}

      {rest.length ? (
        <ul className="mt-5 grid items-start gap-5 md:grid-cols-2">
          {rest.map((project, index) => (
            <li key={project.slug} data-reveal style={cardStyle(index + featured.length)} className="tinted">
              <ProjectCard
                project={project}
                caseStudyHref={caseStudySlugs.includes(project.slug) ? `#impact-${project.slug}` : undefined}
              />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
