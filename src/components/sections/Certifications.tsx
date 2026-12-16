import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import type { SectionTintProps } from "@/components/ui/Section";
import { certifications, languages } from "@/data/profile";

export function Certifications({ tint }: SectionTintProps) {
  return (
    <Section id="certifications" eyebrow="Credentials" title="Certifications & Languages" tint={tint}>
      <div className="grid gap-5 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <ul className="grid items-start gap-5 sm:grid-cols-2">
          {certifications.map((item, index) => (
            <li key={item.name} data-reveal="pop" style={{ "--d": index } as CSSProperties} className="card h-full p-5">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-(--tint)" />
              <h3 className="mt-1 text-[15px] font-medium">{item.name}</h3>
              <p className="mt-2 text-sm text-muted">{item.issuer}</p>
              <p className="mt-1 font-mono text-[12px] text-(--tint-deep)">
                {[item.year, item.level].filter(Boolean).join(" · ")}
              </p>
            </li>
          ))}
        </ul>

        <div data-reveal style={{ "--d": 1 } as CSSProperties} className="card p-5">
          <h3 className="text-[15px] font-medium">Languages</h3>
          <dl className="mt-3 space-y-2 text-sm">
            {languages.map((language) => (
              <div key={language.name} className="flex items-baseline justify-between gap-4">
                <dt>{language.name}</dt>
                <dd className="text-muted">{language.level}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
