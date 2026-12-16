import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import { education } from "@/data/profile";

export function Education() {
  return (
    <Section id="education" title="Education" tint="sage">
      <ul className="space-y-4">
        {education.map((item, index) => (
          <li
            key={item.school}
            data-reveal
            style={{ "--d": index } as CSSProperties}
            className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line pb-4 last:border-0 last:pb-0"
          >
            <div className="flex items-baseline gap-2.5">
              <span aria-hidden="true" className="size-2.5 shrink-0 translate-y-0.5 rounded-full bg-(--tint)" />
              <div>
                <h3 className="text-[15px] font-medium">{item.school}</h3>
                <p className="mt-0.5 text-sm text-ink">{item.degree}</p>
                {item.field ? <p className="mt-0.5 text-sm text-muted">{item.field}</p> : null}
              </div>
            </div>
            <p className="font-mono text-[13px] text-muted">{item.period}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
