import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { AgentWorkflow } from "@/components/sections/AgentWorkflow";
import { Architecture } from "@/components/sections/Architecture";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Impact } from "@/components/sections/Impact";
import { Journey } from "@/components/sections/Journey";
import { Mindset } from "@/components/sections/Mindset";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { NewTabHint } from "@/components/ui/NewTabHint";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { TechIconSprite } from "@/components/ui/TechIcon";
import { experience } from "@/data/experience";
import { education, profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { siteConfig } from "@/lib/site";

/**
 * Every section of the page below the hero, in the order it is read. The accent alternates
 * with the position in this list — bordeaux, rose, bordeaux — so moving a section here is
 * enough: the page keeps alternating without a colour being set anywhere by hand.
 */
const sections = [
  { id: "about", Section: About },
  { id: "impact", Section: Impact },
  { id: "architecture", Section: Architecture },
  { id: "journey", Section: Journey },
  { id: "mindset", Section: Mindset },
  { id: "process", Section: Process },
  { id: "agents", Section: AgentWorkflow },
  { id: "experience", Section: Experience },
  { id: "projects", Section: Projects },
  { id: "skills", Section: Skills },
  { id: "education", Section: Education },
  { id: "certifications", Section: Certifications },
  { id: "contact", Section: Contact },
];

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: siteConfig.jobTitle,
  description: siteConfig.description,
  url: siteConfig.url,
  email: `mailto:${profile.email}`,
  image: `${siteConfig.url}${profile.photo.src}`,
  address: { "@type": "PostalAddress", addressCountry: "TN" },
  sameAs: [profile.github, profile.linkedin],
  alumniOf: education.map((item) => ({ "@type": "CollegeOrUniversity", name: item.school })),
  knowsAbout: skillGroups.flatMap((group) => group.core.map((skill) => skill.name)),
  hasOccupation: experience.map((item) => ({
    "@type": "Occupation",
    name: item.role,
    description: `${item.company} (${item.period})`,
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <TechIconSprite />
      <NewTabHint />
      <RevealObserver />
      <Navbar />
      <main id="main">
        <Hero />
        {sections.map(({ id, Section: SectionBlock }, index) => (
          <SectionBlock key={id} tint={index % 2 === 0 ? "primary" : "secondary"} />
        ))}
      </main>
      <Footer />
    </>
  );
}
