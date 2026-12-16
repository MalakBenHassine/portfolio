import type { ImpactStory } from "@/lib/types";

/**
 * The three strongest deliveries, each told in four rows: the problem as it was
 * found, what Malak contributed, what was actually built, and the measured result.
 * Every number here is either on the CV or in the linked repository.
 */
export const impactStories: ImpactStory[] = [
  {
    id: "analyseimpacte",
    title: "AnalyseImpacte",
    context: "Capgemini Engineering · aerospace client · Feb–Jun 2026",
    problem:
      "Updating a certified design document for safety-critical avionics software (DO-178C, DAL A) took 3 to 5 days of manual cross-checking between C code and requirements.",
    contribution:
      "Designed and built the tool end to end over 4 Scrum sprints — data model, API, interface, AI layer and the pipeline that deploys it.",
    solution:
      "A deterministic AST parser reads the C code and feeds a local LLM (Ollama, qwen2.5-coder) that may only use what the parser found; impacts are classified against the requirements on 4 severity levels with DO-178C traceability and CSV export, and the whole application ships through a 9-stage Jenkins pipeline.",
    results: [
      "3–5 days → under 10 minutes",
      "0 critical vulnerabilities across 1,686 OWASP ZAP requests",
      "100% pipeline success under JMeter with 50 concurrent users",
    ],
    diagram: "analyseimpacte",
  },
  {
    id: "kb-assistant",
    title: "KB Assistant",
    context: "Personal project · multi-tenant RAG assistant",
    problem:
      "An assistant that invents answers, or that surfaces a document the asker is not allowed to read, cannot be trusted with a company knowledge base.",
    contribution:
      "Designed the architecture, the evaluation gate and the deployment, and documented every decision in 22 architecture decision records.",
    solution:
      "A 10-node LangGraph workflow grades its own evidence, retries within bounds and abstains when the documents do not support an answer; PostgreSQL row-level security filters documents before retrieval, and the Helm chart, verified on a k3s cluster, deploys cosign-signed images carrying an SBOM.",
    results: [
      "0 cross-tenant leaks",
      "98.9% correct abstention on an 88-question gate that blocks merges",
      "At most 6 model calls per question",
      "Slowest answers from 10 s to 0.76 s under k6",
    ],
    diagram: "kb-assistant",
  },
  {
    id: "knowpilot",
    title: "KnowPilot",
    context: "Personal project · private RAG assistant · v0.3.0 deployed",
    problem:
      "A private document assistant only earns its place once it stays reliable in production, release after release.",
    contribution: "Built and operated it alone, from the first commit to the deployed release.",
    solution:
      "Two models share the work — one answers, a second capped at 300 tokens checks the subject — container images are signed and verified before every pull, a release that fails its healthchecks rolls back on its own, and 7 Prometheus alert rules watch it afterwards.",
    results: [
      "v0.3.0 deployed",
      "347 backend tests (296 of them without a database) and 52 frontend tests, 23 architecture decision records",
      "2 production defects turned into regression tests",
    ],
    diagram: "knowpilot",
  },
];
