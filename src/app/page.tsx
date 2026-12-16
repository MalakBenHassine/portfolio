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
        <About />
        <Impact />
        <Architecture />
        <Journey />
        <Mindset />
        <Process />
        <AgentWorkflow />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
