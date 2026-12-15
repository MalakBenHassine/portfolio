import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <Section id="experience" title="Experience" tint="wine">
      <ol className="space-y-5">
        {experience.map((item, index) => (
          <li
            key={`${item.company}-${item.period}`}
            data-reveal
            style={{ "--d": index } as CSSProperties}
            className="tinted card overflow-hidden p-6"
          >
            {/* The section's pastel, as a hairline along the top edge of the card. */}
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-(--tint)" />

            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg">
                {item.role}
                <span className="text-muted"> · {item.company}</span>
              </h3>
              <p className="font-mono text-[13px] text-muted">{item.period}</p>
            </div>

            {item.context ? <p className="mt-1 text-sm text-muted">{item.context.join(" · ")}</p> : null}

            {/* The headline result of the internship, stated once, in words. */}
            {item.impact ? (
              <p className="mt-4 rounded-lg bg-(--tint)/12 px-4 py-3 text-sm text-ink">
                <span className="text-muted">{item.impact.label}:</span> {item.impact.before} →{" "}
                <strong className="font-semibold text-(--tint-deep)">{item.impact.after}</strong>
              </p>
            ) : null}

            <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed">
              {item.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-(--tint)" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-sm text-muted">{item.tech.join(" · ")}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
