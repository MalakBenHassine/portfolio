import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import type { Tint } from "@/components/ui/Section";
import { focusAreas, profile } from "@/data/profile";

/** One pastel per focus area, in the order they are listed. */
const areaTints: Tint[] = ["teal", "wine", "sage", "clay"];

export function About() {
  return (
    <Section id="about" title="About" tint="teal">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="space-y-4 text-[15px] leading-relaxed">
          {profile.about.map((paragraph, index) => (
            <p key={paragraph} data-reveal style={{ "--d": index } as CSSProperties}>
              {paragraph}
            </p>
          ))}
        </div>

        <ul className="space-y-3">
          {focusAreas.map((area, index) => {
            const tint = areaTints[index % areaTints.length];
            return (
              <li
                key={area.title}
                data-reveal="pop"
                style={
                  {
                    "--d": index,
                    "--tint": `var(--color-${tint})`,
                  } as CSSProperties
                }
                className="tinted card p-4"
              >
                <h3 className="flex items-center gap-2.5 text-[15px] font-medium">
                  <span aria-hidden="true" className="size-2.5 rounded-full bg-(--tint)" />
                  {area.title}
                </h3>
                <p className="mt-1.5 pl-5 text-sm text-muted">{area.items.join(" · ")}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
