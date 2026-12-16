import { ArchitectureTabs } from "@/components/architecture/ArchitectureTabs";
import { Section } from "@/components/ui/Section";
import type { SectionTintProps } from "@/components/ui/Section";
import { systemDiagrams } from "@/data/architecture";

export function Architecture({ tint }: SectionTintProps) {
  return (
    <Section
      id="architecture"
      eyebrow="Behind the architecture"
      title="How these systems are built"
      tint={tint}
      description="Pick a system, then a component: each box says what it is responsible for and what it is built with. Nothing here is decorative — every box exists in the code or in the documented design."
    >
      <div data-reveal>
        <ArchitectureTabs diagrams={systemDiagrams} />
      </div>
    </Section>
  );
}
