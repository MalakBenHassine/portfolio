import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import { aiNativeNote, feedbackLoop, processSteps } from "@/data/process";

export function Process() {
  return (
    <Section
      id="process"
      eyebrow="From concept to production"
      title="How I work"
      tint="primary"
      description="Six steps, each with something I actually did at that step."
    >
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {processSteps.map((step, index) => (
          <li
            key={step.number}
            data-reveal
            style={{ "--d": index % 3 } as CSSProperties}
            className="card flex h-full flex-col p-5 lg:[&:nth-child(3n)_.step-arrow]:hidden"
          >
            <p className="font-mono text-[13px] text-(--tint-deep)">{step.number}</p>
            <h3 className="mt-2 text-[17px]">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.caption}</p>
            <p className="mt-auto border-t border-line pt-3 text-sm leading-relaxed text-ink">
              <span className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">In practice</span>
              <br />
              {step.example}
            </p>

            {/* The arrow to the next step: across on wide screens, down when the cards stack. */}
            {index < processSteps.length - 1 ? (
              <span
                aria-hidden="true"
                className="step-arrow absolute top-1/2 -right-3.5 hidden -translate-y-1/2 text-(--tint) lg:block"
              >
                →
              </span>
            ) : null}
          </li>
        ))}
      </ol>

      {/* The loop: what production teaches goes back into the design. */}
      <div data-reveal className="mt-8">
        <svg aria-hidden="true" viewBox="0 0 1000 60" className="w-full" preserveAspectRatio="none">
          <path
            className="connector"
            pathLength={1}
            d="M 860 4 C 860 48, 300 48, 180 48 L 140 48"
            fill="none"
            stroke="var(--tint)"
            strokeWidth={1.5}
            strokeDasharray="0.01 0.01"
            vectorEffect="non-scaling-stroke"
          />
          <path d="M 148 43 L 136 48 L 148 53 z" fill="var(--tint)" />
        </svg>
        <p className="-mt-2 text-center text-sm text-muted">
          <span className="font-mono text-(--tint-deep)">
            {feedbackLoop.from} → {feedbackLoop.to}
          </span>{" "}
          · {feedbackLoop.label}
        </p>
      </div>

      <div data-reveal className="card mt-10 p-6">
        <h3 className="flex items-center gap-2.5 text-[17px]">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-(--tint)" />
          {aiNativeNote.title}
        </h3>
        <p className="mt-3 max-w-3xl pl-5 text-[15px] leading-relaxed">{aiNativeNote.body}</p>
      </div>
    </Section>
  );
}
