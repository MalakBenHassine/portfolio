import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { Section } from "@/components/ui/Section";
import type { SectionTintProps } from "@/components/ui/Section";
import { impactStories } from "@/data/impact";
import { projectCategories, projects } from "@/data/projects";

const caseStudySlugs = impactStories.map((story) => story.id);

export function Projects({ tint }: SectionTintProps) {
  return (
    <Section
      id="projects"
      eyebrow="Featured projects"
      title="What I have built"
      tint={tint}
      description="Personal, team and internship work. Everything with public code links to it, so each claim can be checked against the repository."
    >
      <ProjectsGrid projects={projects} categories={projectCategories} caseStudySlugs={caseStudySlugs} />
    </Section>
  );
}
