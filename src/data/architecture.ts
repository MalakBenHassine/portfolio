import type { SystemDiagram } from "@/lib/types";

/**
 * Interactive architecture diagrams, drawn from documented facts only:
 * KB Assistant from `docs/ARCHITECTURE.md` and its ADRs, KnowPilot from its README
 * and ADRs, AnalyseImpacte from the internship facts on the CV.
 *
 * Coordinates are the top-left corner of each box inside a 1000-wide viewBox.
 * Boxes are 200 × 62, so the four columns start at 20 / 272 / 524 / 776 and the
 * three rows at 20 / 118 / 216.
 */
export const systemDiagrams: SystemDiagram[] = [
  {
    id: "analyseimpacte",
    title: "AnalyseImpacte",
    summary:
      "The parser decides what the model is allowed to say: every generated line traces back to the C code it came from.",
    source: "Capgemini Engineering internship, Feb–Jun 2026",
    height: 300,
    nodes: [
      {
        id: "parser",
        label: "AST parser",
        tech: "C source analysis",
        detail:
          "Parses the C code into a syntax tree. Deterministic: the same source always yields the same findings, which is what a DO-178C review needs.",
        x: 524,
        y: 20,
      },
      {
        id: "classifier",
        label: "Impact classifier",
        tech: "4 severity levels",
        detail:
          "Cross-checks each change against the requirements (SRD) and classifies the impact on 4 severity levels, keeping DO-178C traceability.",
        x: 776,
        y: 20,
      },
      {
        id: "ui",
        label: "Angular interface",
        tech: "Angular 19",
        detail: "Where the engineer loads a version, reviews the classified impacts and exports the report.",
        x: 20,
        y: 118,
      },
      {
        id: "api",
        label: "Spring Boot API",
        tech: "Java 21 · JWT · RBAC",
        detail:
          "REST API documented in Swagger, with JWT authentication and role-based access control over every endpoint.",
        x: 272,
        y: 118,
      },
      {
        id: "router",
        label: "Intent router",
        tech: "Strategy pattern",
        detail:
          "Routes each question to the handler that can answer it. About 80% are answered without calling the model at all.",
        x: 524,
        y: 118,
      },
      {
        id: "llm",
        label: "Local LLM",
        tech: "Ollama · qwen2.5-coder",
        detail:
          "Runs on the company's own machines and is fed only by the parser. Safeguards reject any content that is not in the source code, and generated SQL is validated before it runs.",
        x: 776,
        y: 118,
      },
      {
        id: "monitoring",
        label: "Monitoring",
        tech: "Prometheus · Grafana",
        detail: "Metrics and dashboards for the running application.",
        x: 20,
        y: 216,
      },
      {
        id: "pipeline",
        label: "Jenkins pipeline",
        tech: "9 stages",
        detail:
          "SonarQube, Trivy, Nexus, Docker build, smoke tests and automatic rollback. Validated at 100% success under JMeter with 50 concurrent users.",
        x: 272,
        y: 216,
      },
      {
        id: "store",
        label: "Analysis history",
        tech: "SQLite",
        detail: "Stores every analysis, so a question can be asked of the history in natural language.",
        x: 524,
        y: 216,
      },
      {
        id: "export",
        label: "CSV export",
        tech: "DO-178C traceability",
        detail:
          "The report the certification process consumes: Refined, Extended and Derived requirements, traced line by line.",
        x: 776,
        y: 216,
      },
    ],
    edges: [
      { from: "ui", to: "api" },
      { from: "api", to: "parser" },
      { from: "parser", to: "classifier" },
      { from: "classifier", to: "export" },
      { from: "api", to: "router" },
      { from: "router", to: "llm", dashed: true },
      { from: "api", to: "store" },
      { from: "store", to: "export" },
      { from: "pipeline", to: "api", dashed: true },
      { from: "pipeline", to: "monitoring", dashed: true },
    ],
  },
  {
    id: "kb-assistant",
    title: "KB Assistant",
    summary:
      "Isolation first: row-level security filters the documents before retrieval, and the workflow abstains rather than guess.",
    source: "docs/ARCHITECTURE.md and the project's 22 ADRs",
    height: 300,
    nodes: [
      {
        id: "web",
        label: "Next.js BFF",
        tech: "Next.js · TypeScript",
        detail:
          "The browser only ever talks to this backend-for-frontend. It holds the session and keeps model keys out of the client.",
        x: 20,
        y: 20,
      },
      {
        id: "api",
        label: "FastAPI API",
        tech: "Python · FastAPI",
        detail:
          "Authenticates the request, binds tenant and user to the trace, applies Redis rate limits and the tenant's token budget.",
        x: 272,
        y: 20,
      },
      {
        id: "graph",
        label: "LangGraph workflow",
        tech: "10 nodes",
        detail:
          "classify → rewrite → retrieve → grade → rerank → generate → validate citations, with clarify and abstain exits. At most 6 model calls per question.",
        x: 524,
        y: 20,
      },
      {
        id: "models",
        label: "Model port",
        tech: "OpenAI · Ollama",
        detail:
          "Models sit behind a port, so a local Ollama model replaces a hosted one without touching the workflow.",
        x: 776,
        y: 20,
      },
      {
        id: "otel",
        label: "OpenTelemetry",
        tech: "Prometheus · Grafana",
        detail:
          "One span per workflow node, plus abstention, grading and token metrics. Six alert rules ship with the Helm chart.",
        x: 20,
        y: 118,
      },
      {
        id: "storage",
        label: "Object storage",
        tech: "S3",
        detail: "Uploaded documents land here first; the API never parses a file inline.",
        x: 272,
        y: 118,
      },
      {
        id: "postgres",
        label: "PostgreSQL",
        tech: "pgvector · row-level security",
        detail:
          "Chunks and embeddings live in the database, and row-level security filters them to what the asker may read before retrieval runs.",
        x: 524,
        y: 118,
      },
      {
        id: "pinecone",
        label: "Pinecone",
        tech: "Second vector port",
        detail:
          "A managed vector store behind the same port, verified by its contract rather than run in production.",
        x: 776,
        y: 118,
      },
      {
        id: "gate",
        label: "Evaluation gate",
        tech: "GitHub Actions",
        detail:
          "88 questions, versioned with the prompts. A pull request that drops below the thresholds does not merge.",
        x: 20,
        y: 216,
      },
      {
        id: "queue",
        label: "Redis",
        tech: "Queue · rate limits",
        detail: "Token buckets per user and per tenant, and the queue the ingestion worker reads.",
        x: 272,
        y: 216,
      },
      {
        id: "worker",
        label: "Celery worker",
        tech: "Chunk · embed",
        detail:
          "Parses, chunks and embeds documents, and quarantines passages that try to give the model instructions.",
        x: 524,
        y: 216,
      },
    ],
    edges: [
      { from: "web", to: "api" },
      { from: "api", to: "graph" },
      { from: "graph", to: "models" },
      { from: "graph", to: "postgres" },
      { from: "graph", to: "pinecone", dashed: true },
      { from: "api", to: "storage" },
      { from: "api", to: "queue" },
      { from: "queue", to: "worker" },
      { from: "worker", to: "postgres" },
      { from: "worker", to: "storage" },
      { from: "api", to: "otel" },
      { from: "worker", to: "otel", dashed: true },
      { from: "gate", to: "graph", dashed: true },
    ],
  },
  {
    id: "knowpilot",
    title: "KnowPilot",
    summary: "A small system kept honest in production: a second model checks the subject, and a bad release rolls itself back.",
    source: "the project README and its 23 ADRs",
    height: 300,
    nodes: [
      {
        id: "ui",
        label: "React frontend",
        tech: "React · TypeScript",
        detail: "Upload, ask, and read the answer with the passage it came from.",
        x: 20,
        y: 20,
      },
      {
        id: "api",
        label: "FastAPI API",
        tech: "Python · FastAPI",
        detail: "One API for upload, retrieval and generation, behind single sign-on.",
        x: 272,
        y: 20,
      },
      {
        id: "retrieval",
        label: "Retrieval",
        tech: "LangChain · BGE-M3",
        detail: "Splits documents, embeds them with BGE-M3 and retrieves the passages a question needs.",
        x: 524,
        y: 20,
      },
      {
        id: "store",
        label: "PostgreSQL",
        tech: "pgvector",
        detail: "Document chunks and their embeddings, in the same database as the application data.",
        x: 776,
        y: 20,
      },
      {
        id: "auth",
        label: "Keycloak",
        tech: "OIDC single sign-on",
        detail: "Identity and sessions, reached over HTTPS on a private network.",
        x: 20,
        y: 118,
      },
      {
        id: "answer",
        label: "Answer model",
        tech: "Groq",
        detail: "Writes the answer from the retrieved passages, and says so when they do not contain one.",
        x: 524,
        y: 118,
      },
      {
        id: "check",
        label: "Subject check",
        tech: "Second model · 300 tokens",
        detail:
          "A smaller model, capped at 300 tokens, names the subjects a question touches — enough for a short answer and nothing more.",
        x: 776,
        y: 118,
      },
      {
        id: "deploy",
        label: "Pull-based deploy",
        tech: "Ansible · cosign",
        detail:
          "The server asks which release is newest, verifies the cosign signature before pulling it, and rolls back when healthchecks fail.",
        x: 272,
        y: 216,
      },
      {
        id: "monitoring",
        label: "Monitoring",
        tech: "Prometheus · Grafana",
        detail: "7 alert rules over two monitored processes, with dashboards for both.",
        x: 524,
        y: 216,
      },
    ],
    edges: [
      { from: "ui", to: "api" },
      { from: "auth", to: "api", dashed: true },
      { from: "api", to: "retrieval" },
      { from: "retrieval", to: "store" },
      { from: "retrieval", to: "answer" },
      { from: "answer", to: "check", dashed: true },
      { from: "api", to: "monitoring" },
      { from: "deploy", to: "api", dashed: true },
      { from: "deploy", to: "monitoring", dashed: true },
    ],
  },
];
