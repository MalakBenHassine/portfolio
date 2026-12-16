import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";

/** A short introduction, straight after the hero and before the deliveries. */
export function About() {
  return (
    <Section id="about" eyebrow="About" title="Who I am" tint="secondary">
      <div className="max-w-3xl space-y-4 text-[15px] leading-relaxed">
        {profile.about.map((paragraph, index) => (
          <p key={paragraph} data-reveal style={{ "--d": index } as CSSProperties}>
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
}
