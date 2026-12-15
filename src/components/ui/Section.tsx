import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** The six accents. Each section owns one: wash, underline, chips, card shadow. */
export type Tint = "wine" | "teal" | "clay" | "violet" | "sage" | "amber";

/** Sets the accent a subtree reads through `--tint` (and `--tint-deep`, via `.tinted`). */
export function tintStyle(tint: Tint): CSSProperties {
  return { "--tint": `var(--color-${tint})` } as CSSProperties;
}

interface SectionProps {
  id: string;
  /** Section title, rendered as the <h2> and used as the accessible name. */
  title: string;
  /** One sentence under the title. */
  description?: string;
  tint: Tint;
  children: ReactNode;
  className?: string;
}

/** One layout for every section: a title with its accent underline, a sentence, the content. */
export function Section({ id, title, description, tint, children, className }: SectionProps) {
  const headingId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      style={tintStyle(tint)}
      className={cn("tinted section-wash border-t border-line py-16 sm:py-20", className)}
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <h2 id={headingId} data-reveal className="title-underline text-2xl sm:text-3xl">
          {title}
        </h2>
        {description ? (
          <p
            data-reveal
            style={{ "--d": 1 } as CSSProperties}
            className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted"
          >
            {description}
          </p>
        ) : null}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
