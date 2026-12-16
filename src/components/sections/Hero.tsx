import Image from "next/image";
import type { CSSProperties } from "react";
import portrait from "../../../public/images/malak-profile.webp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DownloadIcon } from "@/components/ui/icons/DownloadIcon";
import { GithubIcon } from "@/components/ui/icons/GithubIcon";
import { LinkedinIcon } from "@/components/ui/icons/LinkedinIcon";
import { MailIcon } from "@/components/ui/icons/MailIcon";
import { NEW_TAB_HINT_ID } from "@/components/ui/NewTabHint";
import { profile } from "@/data/profile";

const socials = [
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "GitHub", href: profile.github, Icon: GithubIcon },
];

/** The three words that sit along the top rule, as a masthead would carry them. */
const labels = ["Engineering", "Innovation", "Digital solutions"];

const step = (index: number) => ({ "--d": index }) as CSSProperties;

/** A few connected nodes: the shape of every system on this page, reduced to a mark. */
function SignatureMark({ className }: { className?: string }) {
  const nodes = [
    [6, 34],
    [34, 12],
    [34, 56],
    [66, 34],
    [94, 14],
    [94, 54],
  ] as const;
  const links: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [3, 4],
    [3, 5],
  ];

  return (
    <svg viewBox="0 0 100 68" aria-hidden="true" className={className} fill="none">
      {links.map(([from, to], index) => (
        <line
          key={`${from}-${to}`}
          data-sig="draw"
          style={step(index)}
          pathLength={1}
          x1={nodes[from][0]}
          y1={nodes[from][1]}
          x2={nodes[to][0]}
          y2={nodes[to][1]}
          stroke="currentColor"
          strokeWidth={0.6}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {nodes.map(([x, y], index) => (
        <circle
          key={`${x}-${y}`}
          data-sig="dot"
          style={step(index)}
          cx={x}
          cy={y}
          r={index === 3 ? 3 : 2}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Two soft washes of the brand accent, drifting slowly behind the composition. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="glow top-[-7rem] right-[-7rem] size-96 bg-soft" />
        <span className="glow bottom-[-11rem] left-[-5rem] size-80 bg-soft [animation-delay:-9s]" />
      </div>

      <div className="mx-auto w-full max-w-5xl px-5 pt-8 pb-16 sm:px-8 sm:pt-12 sm:pb-24">
        {/* The masthead rule: three words, one hairline, and the availability dot. */}
        <div data-sig style={step(0)} className="flex items-center gap-4 sm:gap-6">
          <ul className="flex items-center gap-3 font-mono text-[10px] tracking-[0.22em] text-muted uppercase sm:gap-5 sm:text-[11px]">
            {labels.map((label, index) => (
              <li key={label} className={index === 2 ? "hidden sm:list-item" : undefined}>
                {label}
              </li>
            ))}
          </ul>
          <span aria-hidden="true" data-sig="rule" className="h-px flex-1 origin-left bg-line-strong" />
          <p className="inline-flex shrink-0 items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-muted uppercase sm:text-[11px]">
            <span aria-hidden="true" className="dot-pulse size-1.5 rounded-full bg-accent" />
            Open to work
          </p>
        </div>

        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-end lg:gap-14">
          {/* The signature itself. */}
          <div className="lg:pb-2">
            <p data-sig style={step(1)} className="font-mono text-[11px] tracking-[0.3em] text-(--tint-deep) uppercase">
              Software Engineer
            </p>

            <h1 id="hero-title" className="mt-4 sm:mt-6">
              <span
                data-sig="name"
                className="block font-display text-[4.75rem] leading-[0.86] text-ink sm:text-[7rem] lg:text-[8.5rem]"
              >
                Malak
              </span>{" "}
              <span
                data-sig
                style={step(3)}
                className="mt-3 flex items-center gap-4 text-[13px] tracking-[0.42em] text-muted uppercase sm:mt-4 sm:text-sm"
              >
                <span aria-hidden="true" data-sig="rule" className="h-px w-10 origin-left bg-accent sm:w-16" />
                Ben Hassine
              </span>
            </h1>

            {/* The portrait sits here on small screens, where the name owns the width above it. */}
            <div className="mt-10 lg:hidden">
              <Portrait />
            </div>

            <p
              data-sig
              style={step(4)}
              className="mt-10 font-mono text-[11px] tracking-[0.22em] text-muted uppercase sm:text-xs"
            >
              Full-Stack · Applied AI · DevOps
            </p>

            <p
              data-sig
              style={step(5)}
              className="mt-5 max-w-lg font-display text-[1.75rem] leading-[1.2] text-ink sm:text-[2.1rem]"
            >
              {profile.headline}
            </p>

            <p data-sig style={step(6)} className="mt-5 max-w-lg text-[15px] leading-relaxed">
              {profile.support}
            </p>

            <div data-sig style={step(7)} className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="#impact">Explore My Work</ButtonLink>
              <ButtonLink href={profile.cvPath} download variant="secondary">
                <DownloadIcon className="size-4" />
                Download My CV
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary">
                <MailIcon className="size-4" />
                Let&apos;s Connect
              </ButtonLink>
            </div>

            <div data-sig style={step(8)} className="mt-6 flex flex-wrap items-center gap-5">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-describedby={NEW_TAB_HINT_ID}
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
                >
                  <Icon className="size-4" />
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* From lg the portrait takes the right column, lifted against the name. */}
          <div className="hidden lg:block">
            <Portrait />
          </div>
        </div>
      </div>
    </section>
  );
}

/** The portrait, revealed through an arch as the composition settles. */
function Portrait() {
  return (
    <div className="relative mx-auto w-full max-w-[17rem] lg:max-w-none">
      {/* A fine architectural frame, offset behind the arch. */}
      <span
        aria-hidden="true"
        data-sig
        style={step(2)}
        className="absolute -top-4 -right-4 bottom-10 left-8 rounded-t-[8rem] border border-line-strong/70"
      />

      <div data-sig="mask" className="relative overflow-hidden rounded-t-[8rem] rounded-b-2xl bg-soft/40">
        <Image
          src={portrait}
          alt={profile.photo.alt}
          priority
          sizes="(min-width: 1024px) 400px, 272px"
          className="aspect-[4/5] w-full object-cover object-[50%_18%]"
        />
      </div>

      <div className="mt-6 flex items-end justify-between gap-6">
        <p data-sig style={step(6)} className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
          Tunisia
          <br />
          Open to international
        </p>
        <SignatureMark className="w-24 shrink-0 text-(--tint-deep)/70 sm:w-28" />
      </div>
    </div>
  );
}
