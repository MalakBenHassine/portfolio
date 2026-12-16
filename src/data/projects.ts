import type { Project, ProjectCategory } from "@/lib/types";

/** The filters above the project grid, in display order after "All". */
export const projectCategories: ProjectCategory[] = ["AI", "Full-Stack", "Backend", "DevOps"];

/**
 * Personal, team and internship deliveries. Internship work has no public repository,
 * so it carries no link; everything else links to the code the claims can be checked against.
 *
 * Writing rules: one problem, one role, one achievement, one measured result — and only
 * numbers that exist on the CV or in the linked repository.
 */
export const projects: Project[] = [
  {
    slug: "kb-assistant",
    title: "KB Assistant",
    subtitle: "Multi-tenant RAG assistant · Production-grade",
    featured: true,
    problem:
      "A knowledge-base assistant is useless to a company if it can invent an answer, or return a document the person asking is not allowed to read.",
    role: "Designed and built it alone: architecture, evaluation gate and deployment, with 22 architecture decision records.",
    achievement:
      "A 10-node LangGraph workflow grades its own evidence, retries within bounds and abstains when the documents do not support an answer, while PostgreSQL row-level security filters documents before retrieval. Models and vector stores sit behind swappable ports, so a local Ollama model replaces a hosted one without touching the workflow.",
    impact:
      "An 88-question evaluation set blocks the merge: 98.9% correct abstention, 0 cross-tenant leaks, at most 6 model calls per question. Images are signed with cosign and carry an SBOM, the Helm chart is verified on a k3s cluster, and one k6 run took the slowest answers from 10 s to 0.76 s.",
    categories: ["AI", "Backend", "DevOps"],
    tech: [
      "Python",
      "FastAPI",
      "LangGraph",
      "PostgreSQL",
      "pgvector",
      "Pinecone",
      "Redis",
      "Celery",
      "Next.js",
      "Docker",
      "Kubernetes",
      "Helm",
      "OpenTelemetry",
      "GitHub Actions",
    ],
    links: [{ kind: "github", label: "Source code", href: "https://github.com/MalakBenHassine/kb-assistant" }],
    diagram: "kb-assistant",
  },
  {
    slug: "analyseimpacte",
    title: "AnalyseImpacte",
    subtitle: "Capgemini Engineering · aerospace client · Feb–Jun 2026",
    featured: true,
    problem:
      "Updating a certified design document for safety-critical avionics software (DO-178C, DAL A) took 3 to 5 days of manual cross-checking between C code and requirements.",
    role: "End-of-study internship: designed and built the tool end to end over 4 Scrum sprints.",
    achievement:
      "A deterministic AST parser reads the C code and feeds a local LLM (Ollama, qwen2.5-coder) that may only use what the parser found — safeguards reject anything that is not in the source. Impacts are classified against the requirements on 4 severity levels with DO-178C traceability and CSV export, and a conversational copilot routes about 80% of questions without calling the model at all.",
    impact:
      "The update cycle went from 3–5 days to under 10 minutes. The 9-stage Jenkins pipeline (SonarQube, Trivy, Nexus, Docker, smoke tests, automatic rollback) held 100% success under JMeter with 50 concurrent users, with 0 critical vulnerabilities across 1,686 OWASP ZAP requests.",
    categories: ["AI", "Full-Stack", "DevOps"],
    tech: [
      "Java 21",
      "Spring Boot",
      "Angular",
      "SQLite",
      "Ollama",
      "Jenkins",
      "Docker",
      "SonarQube",
      "Trivy",
      "Nexus",
      "Prometheus",
      "Grafana",
    ],
    links: [],
    diagram: "analyseimpacte",
  },
  {
    slug: "knowpilot",
    title: "KnowPilot",
    subtitle: "Private RAG assistant · v0.3.0 deployed",
    problem:
      "A private document assistant has to keep answering correctly release after release, or nobody trusts it twice.",
    role: "Built and operated alone, from the first commit to the deployed release.",
    achievement:
      "Two models share the work — one answers from the retrieved passages, a second capped at 300 tokens checks the subject — and every answer cites the passage behind it, or says the documents do not contain one.",
    impact:
      "347 backend tests (296 of them without a database) and 52 frontend tests, images signed with cosign and verified by the server before each pull, automatic rollback when a release fails its healthchecks, and 7 Prometheus alert rules. Two production defects are now regression tests.",
    categories: ["AI", "Backend", "DevOps"],
    tech: [
      "Python",
      "FastAPI",
      "LangChain",
      "pgvector",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Keycloak",
      "Docker",
      "Ansible",
      "GitHub Actions",
    ],
    links: [{ kind: "github", label: "Source code", href: "https://github.com/MalakBenHassine/knowpilot" }],
    diagram: "knowpilot",
  },
  {
    slug: "careermatch",
    title: "CareerMatch",
    subtitle: "RAG-based HR matching engine",
    problem:
      "Keyword screening misses the candidate whose CV says the same thing as the job ad in different words.",
    role: "Built it alone, end to end.",
    achievement:
      "Semantic matching with Sentence-Transformers embeddings in Qdrant, then a local LLM (Llama 3.2 on Ollama) writes the interview from the match it found.",
    impact: "10 personalised interview questions per match, served through a FastAPI API and a Streamlit interface.",
    categories: ["AI", "Backend"],
    tech: ["Python", "FastAPI", "Sentence-Transformers", "Qdrant", "Ollama", "Streamlit", "Docker Compose"],
    links: [{ kind: "github", label: "Source code", href: "https://github.com/MalakBenHassine/CareerMatch" }],
  },
  {
    slug: "medflow",
    title: "MedFlow",
    subtitle: "Multi-tenant clinic SaaS · Team project",
    problem:
      "A clinic's patients, appointments, consultations and billing each need their own access rules, per clinic.",
    role: "Team project: built the multi-tenant platform and its role-based access.",
    achievement:
      "Four roles separated by NextAuth — admin, doctor, receptionist, patient — over a Django and PostgreSQL backend.",
    impact: "Docker images built automatically by a GitLab CI/CD pipeline.",
    categories: ["Full-Stack", "DevOps"],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "NextAuth", "Django", "PostgreSQL", "Docker", "GitLab CI/CD"],
    links: [
      { kind: "github", label: "Frontend", href: "https://github.com/MalakBenHassine/Med-Flow-Front" },
      { kind: "github", label: "Backend", href: "https://github.com/MalakBenHassine/medflow-backend" },
    ],
  },
  {
    slug: "apricityhr",
    title: "ApricityHR",
    subtitle: "HR platform with AI · Team of 4",
    problem: "HR teams read every CV by hand before the first interview can even be scheduled.",
    role: "Team of four: built the backend and the AI layer.",
    achievement:
      "Parsed PDF CVs and ranked each application by an adequacy score — the share of the required skills the candidate matches.",
    impact:
      "Added a candidate-facing HR chatbot on a local LLM (Ollama, Llama 3) and employee well-being surveys, behind JWT authentication.",
    categories: ["Full-Stack", "AI", "Backend"],
    tech: [".NET Core", "C#", "Entity Framework", "SQL Server", "Ollama", "JWT"],
    links: [{ kind: "github", label: "Backend source", href: "https://github.com/MalakBenHassine/back-hr" }],
  },
  {
    slug: "event-app",
    title: "Event-App",
    subtitle: "Event management · Team of 4",
    problem: "An event needs its registrations, and participants need the events that actually fit them.",
    role: "Academic team of four.",
    achievement: "Participant registration and user–event matching, built in Symfony.",
    impact: "Reservations and users covered by PHPUnit unit and functional tests, containerised with Docker Compose.",
    categories: ["Full-Stack"],
    tech: ["PHP", "Symfony", "Twig", "JavaScript", "Docker"],
    links: [{ kind: "github", label: "Source code", href: "https://github.com/MalakBenHassine/Event-App" }],
  },
  {
    slug: "gestion-rdv",
    title: "Gestion-RDV",
    subtitle: "Appointment scheduling",
    problem: "Booking a doctor's appointment over the phone costs both sides more time than the appointment itself.",
    role: "Built it alone.",
    achievement:
      "Availability slots generated per doctor at a set interval, booked by patients and confirmed by doctors.",
    impact: "Accounts secured with bcrypt-hashed passwords and JWT access and refresh tokens.",
    categories: ["Backend", "Full-Stack"],
    tech: ["Node.js", "Express", "EJS", "MongoDB", "JWT", "JavaScript"],
    links: [{ kind: "github", label: "Source code", href: "https://github.com/MalakBenHassine/Gestion-RDV" }],
  },
];
