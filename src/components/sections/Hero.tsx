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

const step = (index: number) => ({ "--d": index }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* One soft wash of the brand accent, drifting slowly behind the content. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="glow top-[-6rem] right-[-6rem] size-96 bg-soft" />
        <span className="glow bottom-[-10rem] left-[-4rem] size-80 bg-soft [animation-delay:-9s]" />
      </div>

      <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid items-center gap-12 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-10">
          <div>
            <p
              data-enter
              style={step(0)}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-[13px] text-muted"
            >
              <span aria-hidden="true" className="dot-pulse size-1.5 rounded-full bg-accent" />
              Open to Work
            </p>

            <h1 id="hero-title" data-enter style={step(1)} className="mt-5 text-4xl leading-[1.1] sm:text-5xl">
              {profile.name}
            </h1>
            <p data-enter style={step(2)} className="mt-3 text-lg text-muted">
              {profile.role}
            </p>

            <p data-enter style={step(3)} className="mt-7 max-w-xl text-2xl leading-snug text-ink sm:text-[1.75rem]">
              {profile.headline}
            </p>
            <p data-enter style={step(4)} className="mt-4 max-w-xl text-[15px] leading-relaxed">
              {profile.support}
            </p>

            <div data-enter style={step(5)} className="mt-8 flex flex-wrap items-center gap-3">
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

            <div data-enter style={step(6)} className="mt-6 flex flex-wrap items-center gap-5">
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

          <div className="order-first justify-self-center sm:order-none sm:mr-4">
            <Image
              src={portrait}
              alt={profile.photo.alt}
              priority
              sizes="(min-width: 640px) 256px, 176px"
              className="portrait-in size-44 rounded-full border-4 border-card object-cover object-[50%_20%] shadow-[0_24px_60px_-30px_rgb(41_39_44/0.55)] sm:size-64"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
