import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import type { SectionTintProps } from "@/components/ui/Section";
import { impactStories } from "@/data/impact";

const rowLabels = ["Initial problem", "My contribution", "Solution built", "Measurable impact"] as const;

export function Impact({ tint }: SectionTintProps) {
  return (
    <Section
      id="impact"
      eyebrow="Engineering impact"
      title="What I actually delivered"
      tint={tint}
      description="Three systems, each one told the same way: the problem as I found it, what I contributed, what was built, and what changed once it ran."
    >
      <ol className="space-y-6">
        {impactStories.map((story, index) => (
          <li
            key={story.id}
            id={`impact-${story.id}`}
            data-reveal
            style={{ "--d": index } as CSSProperties}
            className="card scroll-mt-24 overflow-hidden p-6 sm:p-8"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-(--tint)" />

            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-xl">{story.title}</h3>
              <p className="font-mono text-[13px] text-muted">{story.context}</p>
            </div>

            <dl className="mt-6 space-y-4">
              {[story.problem, story.contribution, story.solution].map((value, row) => (
                <div key={rowLabels[row]} className="sm:grid sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-6">
                  <dt className="font-mono text-[12px] tracking-[0.12em] text-muted uppercase">{rowLabels[row]}</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed sm:mt-0">{value}</dd>
                </div>
              ))}

              <div className="sm:grid sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-6">
                <dt className="font-mono text-[12px] tracking-[0.12em] text-(--tint-deep) uppercase">
                  {rowLabels[3]}
                </dt>
                <dd className="mt-2 sm:mt-0">
                  <p className="text-lg font-semibold text-(--tint-deep)">{story.results[0]}</p>
                  <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed">
                    {story.results.slice(1).map((result) => (
                      <li key={result} className="flex gap-3">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-(--tint)" />
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>

            {story.diagram ? (
              <p className="mt-6">
                <a
                  href={`#arch-${story.diagram}`}
                  className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  See the architecture
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </Section>
  );
}
