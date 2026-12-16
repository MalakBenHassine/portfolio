import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import type { SectionTintProps } from "@/components/ui/Section";
import { journey } from "@/data/journey";

export function Journey({ tint }: SectionTintProps) {
  return (
    <Section
      id="journey"
      eyebrow="My journey"
      title="Growth & milestones"
      tint={tint}
      description="Six years, read as progression: what each step added, not only when it happened."
    >
      <ol className="relative space-y-8 border-l border-line pl-6 sm:pl-8">
        {journey.map((milestone, index) => (
          <li key={`${milestone.period}-${milestone.title}`} data-reveal style={{ "--d": index % 3 } as CSSProperties}>
            <span
              aria-hidden="true"
              className="absolute -left-[5px] mt-2 size-2.5 rounded-full border-2 border-paper bg-(--tint)"
            />
            <p className="font-mono text-[13px] text-(--tint-deep)">{milestone.period}</p>
            <h3 className="mt-1 text-[17px]">
              {milestone.title}
              {milestone.place ? <span className="font-normal text-muted"> · {milestone.place}</span> : null}
            </h3>
            <p className="mt-2 max-w-3xl text-[15px] leading-relaxed">{milestone.learned}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
