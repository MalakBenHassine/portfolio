import { profile } from "@/data/profile";
import type { NavItem } from "@/lib/types";

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const siteConfig = {
  url: resolveSiteUrl(),
  /**
   * Short enough for a tab and a search result (~55 characters). The full title,
   * with the availability line, stays on the page itself as the hero badge.
   */
  title: `${profile.name} — Software Engineer (Full-Stack · AI)`,
  /** The role on its own, for structured data. */
  jobTitle: "Software Engineer — Full-Stack · Applied AI",
  description:
    "Software Engineer — Full-Stack · Applied AI · DevOps. Built AnalyseImpacte at Capgemini Engineering: a 3–5 day aerospace documentation workflow cut to under 10 minutes, shipped through a 9-stage CI/CD pipeline.",
  keywords: [
    "Malak Ben Hassine",
    "Software Engineer",
    "Full-Stack Developer",
    "Applied AI Engineer",
    "DevOps Engineer",
    "Spring Boot",
    "Angular",
    "LLM",
    "CI/CD",
    "Jenkins",
    "Docker",
    "Capgemini Engineering",
    "Tunisia",
  ],
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "#top", sections: ["top"] },
  { label: "About", href: "#about", sections: ["about"] },
  { label: "Impact", href: "#impact", sections: ["impact", "architecture"] },
  { label: "Journey", href: "#journey", sections: ["journey", "mindset"] },
  { label: "Experience", href: "#experience", sections: ["process", "agents", "experience"] },
  { label: "Projects", href: "#projects", sections: ["projects"] },
  { label: "Skills", href: "#skills", sections: ["skills"] },
  { label: "Education", href: "#education", sections: ["education", "certifications"] },
  { label: "Contact", href: "#contact", sections: ["contact"] },
];
