import type { AgentStep, AgentTool, ProcessStep } from "@/lib/types";

/** How a problem becomes a running system, with a real example under each step. */
export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Problem",
    caption: "Understand the work as it is done today, and what it costs.",
    example: "A certified DO-178C design document took 3 to 5 days to update by hand.",
  },
  {
    number: "02",
    title: "Design & Architect",
    caption: "Decide the structure, and write down the trade-off each decision accepts.",
    example: "22 architecture decision records on KB Assistant, 23 on KnowPilot.",
  },
  {
    number: "03",
    title: "Build & Integrate",
    caption: "Build the system, and keep the AI layer inside the boundaries the domain requires.",
    example: "A deterministic AST parser feeds the local LLM, which may only repeat what the code says.",
  },
  {
    number: "04",
    title: "Test & Improve",
    caption: "Measure before improving, and let the measurement hold the line.",
    example: "An 88-question evaluation set blocks the merge when accuracy or abstention drops.",
  },
  {
    number: "05",
    title: "Deploy & Monitor",
    caption: "Ship it the same way every time, and watch it once it runs.",
    example: "Signed images verified before each pull, automatic rollback, 7 Prometheus alert rules.",
  },
  {
    number: "06",
    title: "Deliver Value",
    caption: "Hand over something measurably better than what was there before.",
    example: "Under 10 minutes instead of 3–5 days, with DO-178C traceability kept on every line.",
  },
];

/** The loop: what production teaches goes back into the design. */
export const feedbackLoop = {
  from: "05",
  to: "02",
  label: "What production teaches goes back into the architecture",
};

/** The agents I have actually worked with, and where. */
export const agentTools: AgentTool[] = [
  { name: "Claude Code", projects: "KB Assistant, KnowPilot" },
  { name: "GitHub Copilot", projects: "AnalyseImpacte (Capgemini Engineering)" },
];

/** The loop every generated change goes through before it is mine. */
export const agentSteps: AgentStep[] = [
  {
    number: "01",
    title: "Give context",
    caption:
      "Architecture decision records, the README and the project conventions describe the system before a single line is generated.",
    evidence: "22 ADRs on KB Assistant, 23 on KnowPilot.",
  },
  {
    number: "02",
    title: "Generate",
    caption: "The agent proposes code or a refactoring for one clearly scoped task — not for the whole system.",
  },
  {
    number: "03",
    title: "Review",
    caption: "I read and understand every change before accepting it. No copy-paste without understanding.",
  },
  {
    number: "04",
    title: "Verify",
    caption: "Tests and quality gates decide, not the agent.",
    evidence:
      "347 backend and 52 frontend tests on KnowPilot; an 88-question evaluation set that blocks the merge on KB Assistant; CodeQL and gitleaks in CI, SonarCloud on KnowPilot; pre-commit hooks running gitleaks and ruff, and mypy on KnowPilot.",
  },
  {
    number: "05",
    title: "Learn",
    caption: "When something breaks in production, it becomes a regression test.",
    evidence: "2 production defects turned into tests on KnowPilot.",
  },
];

export const agentPrinciple =
  "On AnalyseImpacte, the local LLM may only use what a deterministic AST parser found in the code — the same rule I apply to my own coding agents: nothing is trusted until it is checked.";
