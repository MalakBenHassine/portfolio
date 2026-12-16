import type { SkillGroup } from "@/lib/types";

/**
 * Eight categories, in the order a recruiter reads them: what I engineer with AI first,
 * then the stack underneath it. Every entry is a technology used on a delivered project
 * or, where a group says so, practised in university labs.
 */
export const skillGroups: SkillGroup[] = [
  {
    name: "AI & LLM Engineering",
    core: [
      { name: "LLMs", role: "Grounded generation" },
      { name: "RAG", role: "Retrieval pipelines" },
      { name: "LangGraph", role: "Bounded agent workflows" },
      { name: "LangChain", role: "Retrieval and chains" },
      { name: "Ollama", role: "Local model execution" },
      { name: "pgvector", role: "Vector search in PostgreSQL" },
      { name: "Pinecone", role: "Managed vector store" },
      { name: "Qdrant", role: "Vector store" },
      { name: "LLM evaluation", role: "Evaluation sets & CI gates" },
      { name: "Prompt engineering", role: "Instructions that hold" },
    ],
    more: ["Sentence-Transformers", "Text-to-SQL"],
  },
  {
    name: "Languages",
    core: [
      { name: "Java", role: "Enterprise backends" },
      { name: "Python", role: "AI services & APIs" },
      { name: "TypeScript", role: "Typed frontends" },
      { name: "JavaScript", role: "Web interactivity" },
      { name: "C#", role: ".NET services" },
      { name: "PHP", role: "Symfony apps" },
      { name: "SQL", role: "Data modelling" },
    ],
  },
  {
    name: "Backend",
    core: [
      { name: "Spring Boot", role: "Production REST APIs" },
      { name: "FastAPI", role: "AI service endpoints" },
      { name: "Django", role: "Multi-tenant platforms" },
      { name: ".NET Core", role: "Enterprise APIs" },
      { name: "Node.js", role: "Lightweight servers" },
    ],
    more: ["Spring Security", "Celery", "Swagger/OpenAPI", "JWT", "RBAC", "REST APIs"],
  },
  {
    name: "Frontend",
    core: [
      { name: "Angular", role: "Frontend engineering" },
      { name: "React", role: "Component UIs" },
      { name: "Next.js", role: "App Router frontends" },
    ],
    more: ["Tailwind CSS", "NextAuth"],
  },
  {
    name: "Data",
    core: [
      { name: "PostgreSQL", role: "Production data" },
      { name: "MySQL", role: "Relational schemas" },
      { name: "SQL Server", role: ".NET persistence" },
      { name: "MongoDB", role: "Document storage" },
      { name: "Redis", role: "Queues & rate limiting" },
    ],
    more: ["SQLite", "Entity Framework", "Spring Data JPA"],
  },
  {
    name: "DevOps & Cloud",
    core: [
      { name: "Docker", role: "Containerization" },
      { name: "Kubernetes", role: "Container orchestration" },
      { name: "Helm", role: "Cluster deployments" },
      { name: "Jenkins", role: "CI/CD automation" },
      { name: "GitHub Actions", role: "CI/CD pipelines" },
      { name: "GitLab CI", role: "Build pipelines" },
      { name: "Ansible", role: "Server provisioning" },
      { name: "Prometheus", role: "Metrics collection" },
      { name: "Grafana", role: "Observability dashboards" },
      { name: "OpenTelemetry", role: "Distributed tracing" },
    ],
    more: ["Docker Compose", "Nexus"],
    note: "AWS — university labs only: EC2, Lambda, S3, S3 Glacier, EFS, RDS, VPC, Elastic Load Balancing, IAM, EKS.",
  },
  {
    name: "Quality & Security",
    core: [
      { name: "SonarQube", role: "Code quality gates" },
      { name: "Trivy", role: "Image vulnerability scans" },
      { name: "OWASP ZAP", role: "Security audits" },
      { name: "JMeter", role: "Load testing" },
      { name: "Keycloak", role: "OAuth2 / OIDC" },
    ],
    more: ["CodeQL", "gitleaks", "cosign", "Unit & smoke testing"],
  },
  {
    name: "AI Coding Tools",
    core: [
      { name: "Claude Code", role: "KB Assistant, KnowPilot" },
      { name: "GitHub Copilot", role: "AnalyseImpacte" },
    ],
    note: "Every AI-written line is reviewed, tested and validated in CI before it ships.",
  },
];
