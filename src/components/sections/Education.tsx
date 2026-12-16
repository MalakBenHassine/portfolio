import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import type { SectionTintProps } from "@/components/ui/Section";
import { education } from "@/data/profile";

export function Education({ tint }: SectionTintProps) {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title="Degrees"
      tint={tint}
      indicators={["2 degrees", "6 years of higher education", "2 certifications"]}
    >
      <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-8">
        {education.map((item, index) => (
          <li key={item.school} data-reveal style={{ "--d": index } as CSSProperties}>
            <span
              aria-hidden="true"
              className="absolute -left-[5px] mt-2 size-2.5 rounded-full border-2 border-paper bg-(--tint)"
            />
            <p className="font-mono text-[13px] text-(--tint-deep)">{item.period}</p>
            <h3 className="mt-1 text-[17px]">{item.degree}</h3>
            <p className="mt-0.5 text-[15px] text-ink">{item.school}</p>
            {item.field ? <p className="mt-0.5 text-sm text-muted">{item.field}</p> : null}
          </li>
        ))}
      </ol>
    </Section>
  );
}
