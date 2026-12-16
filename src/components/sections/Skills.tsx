import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import type { SectionTintProps, Tint } from "@/components/ui/Section";
import { TechIcon } from "@/components/ui/TechIcon";
import { skillGroups } from "@/data/skills";

/** The two accents alternate down the grid, so neighbouring cards are told apart. */
const groupTints: Tint[] = ["primary", "secondary"];

export function Skills({ tint }: SectionTintProps) {
  return (
    <Section
      id="skills"
      eyebrow="Technical skills"
      title="What I build with"
      tint={tint}
      description="Technologies used on delivered projects. No levels, no percentages — the projects above show the depth."
    >
      {/* items-start: each card is as tall as its own content, with no stretched empty space. */}
      <div className="grid items-start gap-5 sm:grid-cols-2">
        {skillGroups.map((group, index) => (
          <article
            key={group.name}
            data-reveal
            style={
              {
                "--d": index % 2,
                "--tint": `var(--color-${groupTints[index % groupTints.length]})`,
              } as CSSProperties
            }
            className="tinted card group p-6"
          >
            <h3 className="flex items-center gap-2.5 text-[15px] font-medium">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-(--tint)" />
              {group.name}
            </h3>

            <ul className="mt-4 flex flex-wrap gap-2">
              {group.core.map((skill) => (
                <li key={skill.name} className="chip" title={skill.role}>
                  <TechIcon tech={skill.name} className="size-3.5 text-muted" />
                  {skill.name}
                </li>
              ))}
            </ul>

            {group.more ? <p className="mt-4 text-sm text-muted">{group.more.join(", ")}</p> : null}
            {group.note ? (
              <p className="mt-4 border-t border-line pt-3 text-sm leading-relaxed text-muted">{group.note}</p>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  );
}
