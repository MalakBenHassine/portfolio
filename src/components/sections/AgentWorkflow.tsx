import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import type { SectionTintProps } from "@/components/ui/Section";
import { TechIcon } from "@/components/ui/TechIcon";
import { agentPrinciple, agentSteps, agentTools } from "@/data/process";

export function AgentWorkflow({ tint }: SectionTintProps) {
  return (
    <Section
      id="agents"
      eyebrow="AI coding agents"
      title="How I work with AI coding agents"
      tint={tint}
      description="AI writes code fast. I make sure it is right."
    >
      {/* The two agents, and the projects they were used on. */}
      <ul data-reveal className="grid gap-5 sm:grid-cols-2">
        {agentTools.map((tool, index) => (
          <li key={tool.name} style={{ "--d": index } as CSSProperties} className="card p-5">
            <h3 className="flex items-center gap-2.5 text-[15px] font-medium">
              <TechIcon tech={tool.name} className="size-4 text-muted" brandOnHover={false} />
              {tool.name}
            </h3>
            <p className="mt-2 text-sm text-muted">{tool.projects}</p>
          </li>
        ))}
      </ul>

      {/* The loop, as five connected steps. */}
      <ol className="relative mt-10 space-y-4 border-l border-line pl-6 sm:pl-8">
        {agentSteps.map((step, index) => (
          <li
            key={step.number}
            data-reveal
            style={{ "--d": index % 3 } as CSSProperties}
            className="card p-5"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[calc(1.5rem+1px)] grid size-7 -translate-x-1/2 place-items-center rounded-full border border-line bg-card font-mono text-[11px] text-(--tint-deep) sm:-left-[calc(2rem+1px)]"
            >
              {step.number}
            </span>

            <h3 className="text-[17px]">{step.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed">{step.caption}</p>
            {step.evidence ? (
              <p className="mt-3 border-t border-line pt-3 text-sm leading-relaxed text-muted">
                <span className="font-mono text-[11px] tracking-[0.12em] uppercase">Evidence</span>
                <br />
                {step.evidence}
              </p>
            ) : null}
          </li>
        ))}
      </ol>

      <p data-reveal className="mt-10 max-w-3xl border-l-2 border-(--tint) pl-5 text-[15px] leading-relaxed text-ink">
        <span className="font-medium">Sceptical by design. </span>
        {agentPrinciple}
      </p>
    </Section>
  );
}
