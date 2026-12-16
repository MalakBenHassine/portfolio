import type { Certification, EducationItem, FocusArea, LanguageItem, Profile } from "@/lib/types";

export const profile: Profile = {
  name: "Malak Ben Hassine",
  firstName: "Malak",
  /**
   * The one professional headline, used verbatim on the portfolio and the GitHub bio.
   * Split for display by `getTitleParts` (src/lib/headline.ts) — edit it only here.
   */
  title: "Software Engineer — Full-Stack · Applied AI · DevOps | Open to full-time opportunities (Tunisia & international)",
  headline:
    "I build production-ready software, automate complex engineering workflows, and integrate AI where it creates real value.",
  tagline:
    "I turn multi-day manual engineering processes into automated pipelines that run in minutes.",
  email: "benhassinemalak4@gmail.com",
  location: "Based in Tunisia · Open to international",
  github: "https://github.com/MalakBenHassine",
  linkedin: "https://www.linkedin.com/in/malakbenhassine/",
  about: [
    "Software engineer who designs and delivers complete, production-ready systems — from the backend and user interface to the AI layer and the pipeline that deploys them.",
    "At Capgemini Engineering, I built AnalyseImpacte end-to-end for safety-critical aerospace software (DO-178C, DAL A). The application reduced a 3–5 day manual design-document update cycle to under 10 minutes, and ships through a 9-stage Jenkins pipeline with quality gates, security scanning and automatic rollback — validated by load testing and a 1,686-request OWASP ZAP security audit.",
    "I'm looking for a full-time role where I can own features from design to production, in Tunisia or internationally.",
  ],
  photo: {
    src: "/images/malak-profile.webp",
    alt: "Portrait of Malak Ben Hassine, Software Engineer",
    width: 1268,
    height: 1240,
  },
  cvPath: "/cv/Malak-Ben-Hassine-CV.pdf",
};

export const focusAreas: FocusArea[] = [
  {
    icon: "code",
    title: "Full-Stack Engineering",
    items: ["Java", "Spring Boot", "Angular", "React", "Python"],
  },
  {
    icon: "sparkles",
    title: "Applied AI",
    items: ["LLMs", "Ollama", "RAG", "AI Automation"],
  },
  {
    icon: "infinity",
    title: "DevOps",
    items: ["Docker", "Jenkins", "GitLab CI/CD", "Monitoring"],
  },
  {
    icon: "shield",
    title: "Software Quality",
    items: ["Testing", "SonarQube", "Trivy", "OWASP ZAP"],
  },
];

export const education: EducationItem[] = [
  {
    school: "Tek-Up University",
    degree: "National Engineering Degree (Diplôme National d'Ingénieur)",
    field: "Software Engineering & Information Systems",
    period: "2023 – 2026",
  },
  {
    school: "ISET Kélibia",
    degree: "Bachelor's Degree (Licence Fondamentale)",
    field: "Information Systems Development",
    period: "2020 – 2023",
  },
];

export const certifications: Certification[] = [
  { name: "Scrum Fundamentals Certified (SFC)", issuer: "SCRUMstudy", year: "2026" },
  {
    name: "Engineer AI Agents with Agent Development Kit (ADK)",
    issuer: "Google Cloud skill badge",
    level: "Intermediate",
  },
];

export const languages: LanguageItem[] = [
  { name: "French", level: "Fluent" },
  { name: "English", level: "Intermediate (B1)" },
  { name: "Arabic", level: "Native" },
];
