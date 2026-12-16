import Image from "next/image";
import type { CSSProperties } from "react";
import portrait from "../../../public/images/malak-profile.webp";
import { Section } from "@/components/ui/Section";
import { qualities, whatIBring } from "@/data/mindset";
import { profile } from "@/data/profile";

/** Where each quality sits around the portrait, and the line that reaches it. */
const leftColumn = qualities.slice(0, 3);
const rightColumn = qualities.slice(3);
const rowY = [18, 50, 82];

function QualityCard({ quality, index }: { quality: { name: string; proof: string }; index: number }) {
  return (
    <article data-reveal="pop" style={{ "--d": index } as CSSProperties} className="card p-4">
      <h3 className="flex items-center gap-2.5 text-[15px] font-medium">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-(--tint)" />
        {quality.name}
      </h3>
      <p className="mt-2 pl-5 text-sm leading-relaxed text-muted">{quality.proof}</p>
    </article>
  );
}

export function Mindset() {
  return (
    <Section
      id="mindset"
      eyebrow="Beyond the code"
      title="Engineering mindset"
      tint="secondary"
      description="Six qualities, each one tied to a delivery that proves it."
    >
      <div className="space-y-4 text-[15px] leading-relaxed">
        {profile.about.map((paragraph, index) => (
          <p key={paragraph} data-reveal style={{ "--d": index } as CSSProperties} className="max-w-3xl">
            {paragraph}
          </p>
        ))}
      </div>

      {/* The portrait at the centre, with the six qualities around it. */}
      <div data-reveal className="relative mt-12">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden size-full lg:block"
        >
          {rowY.flatMap((y) =>
            [30, 70].map((x) => (
              <line
                key={`${x}-${y}`}
                className="connector"
                pathLength={1}
                x1={50}
                y1={50}
                x2={x}
                y2={y}
                stroke="var(--color-line-strong)"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
            )),
          )}
        </svg>

        <div className="relative grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-10">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {leftColumn.map((quality, index) => (
              <QualityCard key={quality.name} quality={quality} index={index} />
            ))}
          </div>

          <div className="justify-self-center">
            <Image
              src={portrait}
              alt=""
              aria-hidden="true"
              sizes="144px"
              className="size-32 rounded-full border-4 border-card object-cover object-[50%_20%] shadow-[0_18px_40px_-24px_rgb(41_39_44/0.5)] lg:size-36"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {rightColumn.map((quality, index) => (
              <QualityCard key={quality.name} quality={quality} index={index} />
            ))}
          </div>
        </div>
      </div>

      <div data-reveal className="card mt-12 p-6">
        <h3 className="text-[17px]">What I bring to a team</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {whatIBring.map((item) => (
            <li key={item} className="flex gap-3 text-[15px] leading-relaxed">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-(--tint)" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
