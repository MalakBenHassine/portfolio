import type { ProcessStep } from "@/lib/types";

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

export const aiNativeNote = {
  title: "AI-native workflow",
  body:
    "I build with AI coding agents — Claude Code on KB Assistant and KnowPilot, GitHub Copilot on AnalyseImpacte — and every AI output is reviewed, tested and validated in CI before it ships.",
};
