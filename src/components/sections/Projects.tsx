import type { CSSProperties } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Section } from "@/components/ui/Section";
import type { Tint } from "@/components/ui/Section";
import { projects } from "@/data/projects";

/** Each card takes its own pastel, so the grid reads as a set of distinct projects. */
const cardTints: Tint[] = ["violet", "wine", "teal", "clay", "sage"];

export function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      tint="violet"
      description="Personal and team projects with public source code. Every claim is checked against the linked repository."
    >
      <ul className="grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => {
          const tint = cardTints[index % cardTints.length];
          return (
            <li
              key={project.slug}
              data-reveal
              style={
                {
                  "--d": index % 2,
                  "--tint": `var(--color-${tint})`,
                } as CSSProperties
              }
              className="tinted"
            >
              <ProjectCard project={project} />
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
