import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import { certifications, languages } from "@/data/profile";

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications & Languages" tint="amber">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <ul className="space-y-4">
          {certifications.map((item, index) => (
            <li
              key={item.name}
              data-reveal
              style={{ "--d": index } as CSSProperties}
              className="flex items-baseline gap-2.5 border-b border-line pb-4 last:border-0 last:pb-0"
            >
              <span aria-hidden="true" className="size-2.5 shrink-0 translate-y-0.5 rounded-full bg-(--tint)" />
              <div>
                <h3 className="text-[15px] font-medium">{item.name}</h3>
                <p className="mt-0.5 text-sm text-muted">
                  {item.issuer}
                  {item.year ? ` · ${item.year}` : ""}
                  {item.level ? ` · ${item.level}` : ""}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div data-reveal style={{ "--d": 1 } as CSSProperties}>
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
