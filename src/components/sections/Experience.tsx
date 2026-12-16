import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import { experience } from "@/data/experience";

/** Initials stand in for a company logo: no mark is used without permission. */
function initials(company: string): string {
  return company
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
}

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Professional experience"
      title="Internships, and what came out of them"
      tint="secondary"
      indicators={["3 internships", "About 13 months of professional experience"]}
    >
      <ol className="space-y-4">
        {experience.map((item, index) => (
          <li key={`${item.company}-${item.period}`} data-reveal style={{ "--d": index } as CSSProperties}>
            <details className="accordion card overflow-hidden" open={item.featured}>
              <summary className="flex items-start gap-4 p-5 sm:p-6">
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-full bg-(--tint)/12 font-mono text-[13px] text-(--tint-deep)"
                >
                  {initials(item.company)}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <span className="text-[17px] font-semibold text-ink">
                      {item.role}
                      <span className="font-normal text-muted"> · {item.company}</span>
                    </span>
                    <span className="font-mono text-[13px] text-muted">{item.period}</span>
                  </span>
                  <span className="mt-1.5 block text-[15px] leading-relaxed text-muted">{item.summary}</span>
                </span>

                <span
                  aria-hidden="true"
                  className="accordion-caret mt-1 shrink-0 text-xl leading-none text-muted select-none"
                >
                  +
                </span>
              </summary>

              <div className="px-5 pb-6 sm:px-6 sm:pl-20">
                {item.context ? <p className="text-sm text-muted">{item.context.join(" · ")}</p> : null}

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
              </div>
            </details>
          </li>
        ))}
      </ol>
    </Section>
  );
}
