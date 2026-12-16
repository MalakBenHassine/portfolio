import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** The two brand accents. Each section owns one: wash, underline, chips, card shadow. */
export type Tint = "primary" | "secondary";

/**
 * What every section of the home page takes: the accent is not the section's own choice,
 * it comes from where the section sits in the page, so the two alternate however the page
 * is reordered.
 */
export interface SectionTintProps {
  tint: Tint;
}

/** Sets the accent a subtree reads through `--tint` (and `--tint-deep`, via `.tinted`). */
export function tintStyle(tint: Tint): CSSProperties {
  return { "--tint": `var(--color-${tint})` } as CSSProperties;
}

interface SectionProps {
  id: string;
  /** Short label above the title, e.g. "Engineering impact". */
  eyebrow?: string;
  /** Section title, rendered as the <h2> and used as the accessible name. */
  title: string;
  /** One sentence under the title. */
  description?: string;
  /** Short verified facts shown beside the title, e.g. "3 internships". */
  indicators?: string[];
  tint: Tint;
  children: ReactNode;
  className?: string;
}

/** One layout for every section: a title with its accent underline, a sentence, the content. */
export function Section({
  id,
  eyebrow,
  title,
  description,
  indicators,
  tint,
  children,
  className,
}: SectionProps) {
  const headingId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      style={tintStyle(tint)}
      className={cn("tinted section-wash border-t border-line py-16 sm:py-20", className)}
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        {eyebrow ? (
          <p
            data-reveal
            className="font-mono text-[12px] tracking-[0.18em] text-(--tint-deep) uppercase"
          >
            {eyebrow}
          </p>
        ) : null}

        <h2 id={headingId} data-reveal className={cn("title-underline text-2xl sm:text-3xl", eyebrow && "mt-3")}>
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

        {indicators?.length ? (
          <ul
            data-reveal
            style={{ "--d": 2 } as CSSProperties}
            className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2"
          >
            {indicators.map((indicator) => (
              <li
                key={indicator}
                className="rounded-full border border-(--tint)/35 bg-(--tint)/10 px-3 py-1 text-[13px] text-(--tint-deep)"
              >
                {indicator}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
