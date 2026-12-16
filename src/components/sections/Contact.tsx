import type { CSSProperties } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { NEW_TAB_HINT_ID } from "@/components/ui/NewTabHint";
import { Section } from "@/components/ui/Section";
import type { SectionTintProps } from "@/components/ui/Section";
import { DownloadIcon } from "@/components/ui/icons/DownloadIcon";
import { profile } from "@/data/profile";

export function Contact({ tint }: SectionTintProps) {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's Build Something Meaningful Together."
      tint={tint}
      description="Open to full-time software engineering roles in Tunisia and internationally."
    >
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div data-reveal>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-[13px] text-muted">
            <span aria-hidden="true" className="dot-pulse size-1.5 rounded-full bg-accent" />
            Open to Work
          </p>

          <dl className="space-y-4 text-[15px]">
            <div>
              <dt className="text-sm text-muted">Email</dt>
              <dd className="mt-0.5">
                <a href={`mailto:${profile.email}`} className="text-ink transition-colors hover:text-accent">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Location</dt>
              <dd className="mt-0.5 text-ink">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Elsewhere</dt>
              <dd className="mt-0.5 flex flex-wrap gap-x-4">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-describedby={NEW_TAB_HINT_ID}
                  className="text-ink transition-colors hover:text-accent"
                >
                  LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-describedby={NEW_TAB_HINT_ID}
                  className="text-ink transition-colors hover:text-accent"
                >
                  GitHub
                </a>
              </dd>
            </div>
          </dl>

          <ButtonLink href={profile.cvPath} download variant="secondary" className="mt-6">
            <DownloadIcon className="size-4" />
            Download CV
          </ButtonLink>
        </div>

        <div data-reveal style={{ "--d": 1 } as CSSProperties}>
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
