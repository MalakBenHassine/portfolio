import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import type { Tint } from "@/components/ui/Section";
import { TechIcon } from "@/components/ui/TechIcon";
import { skillGroups } from "@/data/skills";

/** A pastel per group, cycled, so each card is told apart at a glance. */
const groupTints: Tint[] = ["clay", "teal", "wine", "violet", "sage", "amber"];

export function Skills() {
  return (
    <Section id="skills" title="Skills" tint="clay" description="Technologies I have used on delivered projects.">
      {/* items-start: each card is as tall as its own content, with no stretched empty space. */}
      <div className="grid items-start gap-5 sm:grid-cols-2">
        {skillGroups.map((group, index) => {
          const tint = groupTints[index % groupTints.length];
          return (
            <article
              key={group.name}
              data-reveal
              style={
                {
                  "--d": index % 2,
                  "--tint": `var(--color-${tint})`,
                } as CSSProperties
              }
              className="tinted card p-6"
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
            </article>
          );
        })}
      </div>
    </Section>
  );
}
