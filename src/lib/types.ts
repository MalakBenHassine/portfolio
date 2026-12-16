export type ProjectCategory = "AI" | "Full-Stack" | "Backend" | "DevOps";

export interface ImageAsset {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface Profile {
  name: string;
  firstName: string;
  /** Exact professional headline: "<role> — <focus> | <availability>". Also used as the GitHub bio. */
  title: string;
  /** The role as the hero shows it, under the name. */
  role: string;
  /** The one-line promise of the whole portfolio. */
  headline: string;
  /** The paragraph under the headline. */
  support: string;
  email: string;
  location: string;
  github: string;
  linkedin: string;
  /** One entry per paragraph. */
  about: string[];
  /** Professional portrait under /public (shown in the Hero and Beyond the Code). */
  photo: ImageAsset & { width: number; height: number };
  /** Path under /public to the downloadable CV. */
  cvPath: string;
}

/**
 * One of the three strongest deliveries, told in four rows:
 * initial problem → my contribution → solution built → measurable impact.
 */
export interface ImpactStory {
  id: string;
  title: string;
  context: string;
  problem: string;
  contribution: string;
  solution: string;
  /** Short, verified outcomes. The first one is shown large. */
  results: string[];
  /** Id of the architecture diagram that explains this system. */
  diagram?: string;
}

export interface DiagramNode {
  id: string;
  /** Two short words at most: the label is drawn inside the box. */
  label: string;
  /** Second line of the box: the technology behind it. */
  tech: string;
  /** One or two lines, shown when the component is hovered, clicked or focused. */
  detail: string;
  /** Top-left corner inside the diagram's 1000-wide viewBox. */
  x: number;
  y: number;
}

export interface DiagramEdge {
  from: string;
  to: string;
  /** A path that exists but is not the main flow (a second adapter, a probe). */
  dashed?: boolean;
}

export interface SystemDiagram {
  id: string;
  title: string;
  /** What the diagram shows, in one line. */
  summary: string;
  /** Where the facts in this diagram come from. */
  source: string;
  height: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export interface Milestone {
  period: string;
  title: string;
  place?: string;
  /** What this step taught or produced. One line. */
  learned: string;
}

export interface Quality {
  name: string;
  /** The real delivery that proves it. */
  proof: string;
}

export interface ProcessStep {
  /** "01" … "06". */
  number: string;
  title: string;
  /** What the step means in my work. */
  caption: string;
  /** A real example, from a delivered project. */
  example: string;
}

export interface AgentTool {
  name: string;
  /** Where this agent was used, as a plain list. */
  projects: string;
}

export interface AgentStep {
  /** "01" … "05". */
  number: string;
  title: string;
  caption: string;
  /** What backs the step up, where something does. */
  evidence?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  featured?: boolean;
  /** The one-line result shown while the card is collapsed. */
  summary: string;
  /** Short context tags (project, domain, standards). */
  context?: string[];
  highlights: string[];
  tech: string[];
}

export type ProjectLinkKind = "github" | "demo";

export interface ProjectLink {
  kind: ProjectLinkKind;
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  /** Large editorial card instead of a compact one. */
  featured?: boolean;
  problem: string;
  role: string;
  /** The key technical achievement, in one sentence. */
  achievement: string;
  /** Measurable, verified outcome. */
  impact: string;
  categories: ProjectCategory[];
  tech: string[];
  links: ProjectLink[];
  /** Id of the architecture diagram that explains this project. */
  diagram?: string;
}

export interface SkillItem {
  name: string;
  /** What I use it for — revealed on hover. */
  role: string;
}

export interface SkillGroup {
  name: string;
  core: SkillItem[];
  more?: string[];
  /** A note that qualifies the whole group, e.g. practised in university labs. */
  note?: string;
}

export interface EducationItem {
  school: string;
  /** The qualification itself, e.g. "National Engineering Degree (Diplôme National d'Ingénieur)". */
  degree: string;
  /** What it is in, e.g. "Software Engineering & Information Systems". */
  field?: string;
  period: string;
}

export interface Certification {
  name: string;
  issuer: string;
  /** Year obtained, where it is on the certificate. */
  year?: string;
  /** Level stated by the issuer, e.g. "Intermediate" for a Google Cloud skill badge. */
  level?: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface NavItem {
  label: string;
  href: `#${string}`;
  /** Section ids that mark this item as active. */
  sections: string[];
}
