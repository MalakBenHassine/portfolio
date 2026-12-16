import type { Quality } from "@/lib/types";

/** Six qualities, each one tied to a delivery that proves it. No unproven claims. */
export const qualities: Quality[] = [
  {
    name: "Ownership",
    proof: "KnowPilot: built and operated alone, from the first commit to the deployed v0.3.0 release.",
  },
  {
    name: "Empathy",
    proof:
      "Crosschain Solutions: wrote the technical specifications of 3 modules from requirements gathered directly with stakeholders.",
  },
  {
    name: "Delivery",
    proof: "AnalyseImpacte: shipped over 4 Scrum sprints, taking a 3–5 day manual process under 10 minutes.",
  },
  {
    name: "Team Spirit",
    proof:
      "Four team deliveries — MedFlow, ApricityHR, Event-App and Gestion-RDV — three of them in teams of four.",
  },
  {
    name: "Drive",
    proof:
      "Two production-grade RAG systems built outside client work, with 22 and 23 architecture decision records written down.",
  },
  {
    name: "Adaptability",
    proof:
      "Six stacks delivered: Spring Boot/Angular, .NET Core, Django/Next.js, Symfony, Node.js/Express, and FastAPI/React.",
  },
];

/** What a team gets on the first week. */
export const whatIBring: string[] = [
  "Initiative and ownership — I take a problem from its first description to a running system.",
  "Technical problem-solving — I look for the constraint that actually blocks the result.",
  "Cross-functional collaboration — I work from requirements gathered with the people who will use the tool.",
  "A bridge between AI, backend and frontend — one person who can follow a feature across all three.",
  "Continuous learning — certified and applied, on the projects that needed it.",
];
