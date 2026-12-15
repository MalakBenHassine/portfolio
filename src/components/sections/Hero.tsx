import Image from "next/image";
import type { CSSProperties } from "react";
import portrait from "../../../public/images/malak-profile.webp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DownloadIcon } from "@/components/ui/icons/DownloadIcon";
import { GithubIcon } from "@/components/ui/icons/GithubIcon";
import { LinkedinIcon } from "@/components/ui/icons/LinkedinIcon";
import { MailIcon } from "@/components/ui/icons/MailIcon";
import { NEW_TAB_HINT_ID } from "@/components/ui/NewTabHint";
import { focusAreas, profile } from "@/data/profile";
import { getTitleParts } from "@/lib/headline";

const socials = [
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "GitHub", href: profile.github, Icon: GithubIcon },
];

/**
 * The labels that fly in around the portrait, one per focus area.
 * `place` positions the pill, `from` is the direction it travels in from, and
 * `side` says which edge its connector line is drawn from.
 */
const orbit = [
  { place: "-top-3 -left-10", from: { x: "-4rem", y: "-2rem", r: "-10deg" }, side: "right" },
  { place: "top-1/4 -right-16", from: { x: "4.5rem", y: "-1.5rem", r: "8deg" }, side: "left" },
  { place: "bottom-1/4 -left-20", from: { x: "-4.5rem", y: "1.5rem", r: "8deg" }, side: "right" },
  { place: "-bottom-2 -right-8", from: { x: "3.5rem", y: "2.5rem", r: "-8deg" }, side: "left" },
] as const;

const step = (index: number) => ({ "--d": index }) as CSSProperties;

export function Hero() {
  const { role, focus, availability } = getTitleParts();

  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Decorative colour washes, drifting slowly behind the content. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="glow top-[-4rem] left-[-5rem] size-72 bg-wine" />
        <span className="glow top-8 right-[-4rem] size-80 bg-teal [animation-delay:-5s]" />
        <span className="glow bottom-[-8rem] left-1/3 size-72 bg-clay [animation-delay:-10s]" />
      </div>

      <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid items-center gap-12 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-8">
          <div>
            <p
              data-enter
              style={step(0)}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-[13px] text-muted"
            >
              <span aria-hidden="true" className="dot-pulse size-1.5 rounded-full bg-sage" />
              {availability}
            </p>

            <h1 id="hero-title" data-enter style={step(1)} className="mt-5 text-4xl leading-[1.1] sm:text-5xl">
              {profile.name}
            </h1>
            <p data-enter style={step(2)} className="mt-3 text-lg text-ink">
              {role}
              <span className="text-muted"> — {focus}</span>
            </p>

            <p data-enter style={step(3)} className="mt-5 max-w-xl text-[15px] leading-relaxed">
              {profile.headline}
            </p>

            <div data-enter style={step(4)} className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href={profile.cvPath} download>
                <DownloadIcon className="size-4" />
                Download CV
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary">
                <MailIcon className="size-4" />
                Get in touch
              </ButtonLink>
            </div>

            <div data-enter style={step(5)} className="mt-6 flex flex-wrap items-center gap-5">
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

          {/* The portrait, with what she does flying in around it. */}
          <div className="order-first justify-self-center sm:order-none sm:mr-6">
            <div className="relative">
              <Image
                src={portrait}
                alt={profile.photo.alt}
                priority
                sizes="(min-width: 640px) 240px, 176px"
                className="portrait-in size-44 rounded-full border-4 border-card object-cover object-[50%_20%] shadow-[0_24px_60px_-30px_rgb(44_42_53/0.6)] sm:size-60"
              />

              {/* Hidden on small screens, where there is no room around the portrait. */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
                {focusAreas.slice(0, orbit.length).map((area, index) => {
                  const spot = orbit[index];
                  return (
                    <span
                      key={area.title}
                      style={
                        {
                          "--d": index,
                          "--fx": spot.from.x,
                          "--fy": spot.from.y,
                          "--fr": spot.from.r,
                        } as CSSProperties
                      }
                      className={`orbit-pill absolute ${spot.place} flex items-center gap-2 whitespace-nowrap`}
                    >
                      {spot.side === "left" ? (
                        <span
                          style={{ "--d": index, "--origin": "right" } as CSSProperties}
                          className="orbit-link h-px w-6 bg-line-strong"
                        />
                      ) : null}
                      <span className="rounded-full border border-line bg-card/90 px-3 py-1 text-xs text-ink shadow-sm backdrop-blur-sm">
                        {area.title}
                      </span>
                      {spot.side === "right" ? (
                        <span
                          style={{ "--d": index, "--origin": "left" } as CSSProperties}
                          className="orbit-link h-px w-6 bg-line-strong"
                        />
                      ) : null}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
