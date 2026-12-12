// Every program lives here, grouped into tracks.
// Each program gets its own page at /programs/<slug>/, generated automatically.
// status: "open" = enrolling with full details, "enquire" = details shown, schedule on request, "soon" = coming soon.

export type IconName =
  | "cloud" | "terminal" | "signal" | "chart" | "gear" | "flow" | "database" | "rocket" | "screen" | "chat" | "briefcase"
  | "code" | "shield" | "spark" | "infinity" | "check" | "layers" | "lock" | "bot";

export type Module = { title: string; icon: IconName; points: string[] };

export type ProgramDetail = {
  eyebrow: string;
  audience: string;
  pillars: string[];
  headline: { gold: string; rest: string };
  stats: { value: string; label: string }[];
  highlights: { icon: IconName; title: string; line: string }[];
  modules: Module[];
  tools: string[];
  journey?: { weeks: string; title: string; detail: string }[];
  support: { icon: IconName; title: string; points: string[] }[];
  includes: string[];
  disclaimer: string;
  brochure?: string;
};

export type Status = "open" | "enquire" | "soon";

export type Program = {
  slug: string;
  track: TrackId;
  title: string;
  kicker: string;
  summary: string;
  duration?: string;
  format: string;
  status: Status;
  flagship?: boolean;
  detail: ProgramDetail;
};

export type TrackId = "data" | "ai" | "devops" | "fullstack" | "qa";

export type Track = {
  id: TrackId;
  title: string;
  icon: IconName;
  description: string;
  roles: string[];
  skills: string[];
};

export const statusLabel: Record<Status, string> = { open: "Enrolling", enquire: "Enquire", soon: "Coming soon" };

export const tracks: Track[] = [
  {
    id: "data",
    title: "Data Engineering",
    icon: "database",
    description: "Design and run the pipelines that move, store and serve data at scale. Multi-cloud, with Google Cloud as our flagship.",
    roles: ["Data Engineer", "Cloud Data Engineer", "Big Data Engineer", "ETL Developer", "Analytics Engineer"],
    skills: ["SQL & Python", "Batch & streaming pipelines", "Data warehousing", "Orchestration", "Spark"],
  },
  {
    id: "ai",
    title: "AI & Agentic Engineering",
    icon: "spark",
    description: "Build products on large language models, from retrieval and agents to shipping them inside real customer systems.",
    roles: ["AI Engineer", "Gen AI Engineer", "Agentic AI Engineer", "Forward Deployed Engineer", "AI Full Stack Developer"],
    skills: ["LLMs & prompting", "RAG & vector search", "Agents & tool use", "Evaluation", "Deploying AI apps"],
  },
  {
    id: "devops",
    title: "DevOps & DevSecOps",
    icon: "infinity",
    description: "Automate how software is built, shipped and secured, with containers, pipelines and infrastructure as code.",
    roles: ["DevOps Engineer", "DevSecOps Engineer", "Cloud Engineer", "Site Reliability Engineer", "Platform Engineer"],
    skills: ["Linux & Git", "CI/CD", "Docker & Kubernetes", "Terraform", "Security automation"],
  },
  {
    id: "fullstack",
    title: "Full Stack Development",
    icon: "code",
    description: "Turn ideas into working products, from the interface people use to the APIs and databases behind it.",
    roles: ["Full Stack Developer", "Frontend Developer", "Backend Developer", "Java Developer", "Python Developer"],
    skills: ["JavaScript & TypeScript", "React & Next.js", "APIs & databases", "Testing", "Cloud deployment"],
  },
  {
    id: "qa",
    title: "Testing & QA",
    icon: "check",
    description: "Make sure software works before customers find out it doesn't, with manual craft and automation that scales.",
    roles: ["QA Engineer", "Automation Test Engineer", "SDET", "API Test Engineer", "Performance Tester"],
    skills: ["Test design", "Selenium & Playwright", "API testing", "Performance testing", "CI integration"],
  },
];

/* Shared defaults, so each program only states what is unique to it. */

const support: ProgramDetail["support"] = [
  { icon: "chat", title: "Technical interview prep", points: ["1-on-1 mock interviews with experts", "Coding and scenario rounds", "Detailed panel-style feedback"] },
  { icon: "briefcase", title: "Design & architecture", points: ["Real-world system design", "Trade-offs, scale and reliability", "Production case studies"] },
  { icon: "screen", title: "Job & career support", points: ["Resume & LinkedIn makeover", "Job referrals & placement assistance", "Guidance for experienced professionals"] },
];

const includes = ["Instructor-led sessions", "Hands-on labs", "Capstone project", "1-on-1 mentorship", "Completion certificate"];

const disclaimer = "Placement assistance covers referrals, resume and interview support. Job offers depend on individual performance and employer decisions.";

const highlights: ProgramDetail["highlights"] = [
  { icon: "screen", title: "Hybrid learning", line: "Live sessions with hands-on labs" },
  { icon: "chat", title: "Interview prep", line: "Mock panels and feedback" },
  { icon: "briefcase", title: "Career support", line: "Referrals and guidance" },
];

type Draft = Omit<Program, "detail" | "format"> & {
  format?: string;
  headline: ProgramDetail["headline"];
  modules: Module[];
  tools: string[];
  audience?: string;
  journey?: ProgramDetail["journey"];
  brochure?: string;
  eyebrow?: string;
  highlights?: ProgramDetail["highlights"];
};

function build(d: Draft): Program {
  const { headline, modules, tools, audience, journey, brochure, eyebrow, highlights: hl, ...p } = d;
  const months = d.duration ? String(Math.round(parseInt(d.duration) / 4)) : undefined;
  return {
    ...p,
    format: d.format ?? "Hybrid",
    detail: {
      eyebrow: eyebrow ?? (d.status === "open" ? "Career transition program" : "Career program"),
      audience: audience ?? "For freshers & working professionals",
      pillars: ["Training", "Interview prep", "Career support"],
      headline,
      stats: [
        months ? { value: months, label: Number(months) === 1 ? "Month" : "Months" } : d.status === "soon" ? { value: "Soon", label: "Launching" } : { value: "Live", label: "Mentor-led" },
        { value: String(modules.length), label: "Modules" },
        { value: d.format ?? "Hybrid", label: "Live + self-paced" },
        { value: `${tools.length}+`, label: "Tools" },
      ],
      highlights: hl ?? highlights,
      modules,
      tools,
      journey,
      support,
      includes,
      disclaimer,
      brochure,
    },
  };
}

export const programs: Program[] = [
  /* ───────── Data Engineering ───────── */
  build({
    slug: "gcp-data-engineering",
    track: "data",
    flagship: true,
    title: "GCP & Data Engineering",
    kicker: "Flagship program",
    summary: "Build real production data pipelines on Google Cloud and walk into interviews prepared.",
    duration: "8 weeks",
    status: "open",
    audience: "For experienced professionals",
    headline: { gold: "GCP & Data", rest: "Engineering" },
    highlights: [
      { icon: "screen", title: "Hybrid learning", line: "Hands-on, project-driven curriculum" },
      { icon: "chat", title: "Rigorous interview prep", line: "System design and mock panels" },
      { icon: "briefcase", title: "Placement assistance", line: "Referrals and career guidance" },
    ],
    modules: [
      { title: "GCP Cloud Fundamentals", icon: "cloud", points: ["IAM, roles, resource hierarchy & security", "Cloud Storage & object lifecycle", "Compute Engine, VPC networking & cost control"] },
      { title: "Advanced SQL & Python", icon: "terminal", points: ["Analytical SQL, window functions & CTEs", "Python & OOP for data engineering", "Data processing with Pandas"] },
      { title: "Serverless Data Ingestion", icon: "signal", points: ["Cloud Pub/Sub & event-driven design", "Streaming vs. batch ingestion", "Real-time ingestion pipelines"] },
      { title: "BigQuery & Data Warehousing", icon: "chart", points: ["BigQuery architecture & data modelling", "Partitioning, clustering & cost tuning", "Materialized views & UDFs"] },
      { title: "Data Processing & ETL", icon: "gear", points: ["Cloud Dataflow (Apache Beam)", "Dataproc (Apache Spark & Hadoop)", "Batch, streaming & ETL / ELT design"] },
      { title: "Workflow Orchestration", icon: "flow", points: ["Cloud Composer (Apache Airflow)", "DAGs, dependencies, scheduling & triggers", "Monitoring & alerting"] },
      { title: "Cloud Databases & NoSQL", icon: "database", points: ["Cloud SQL (PostgreSQL / MySQL)", "Cloud Spanner & Bigtable", "Schema design & performance"] },
      { title: "Real-World Projects", icon: "rocket", points: ["End-to-end pipelines with CI/CD", "Logging, monitoring & error handling", "Production-grade capstone project"] },
    ],
    tools: ["BigQuery", "Dataflow", "Pub/Sub", "Dataproc", "Composer", "Cloud Storage", "Spark", "Airflow", "Python", "SQL"],
    journey: [
      { weeks: "Weeks 1–2", title: "Foundations", detail: "GCP core, SQL & Python" },
      { weeks: "Weeks 3–4", title: "Ingest & Process", detail: "Pub/Sub, Dataflow, Dataproc" },
      { weeks: "Weeks 5–6", title: "Store & Orchestrate", detail: "BigQuery, Composer, databases" },
      { weeks: "Weeks 7–8", title: "Build & Get Hired", detail: "Capstone + interview sprint" },
    ],
    brochure: "/brochures/ComeAchieve_GCP_Data_Engineering_Brochure.pdf",
  }),
  build({
    slug: "azure-data-engineering",
    track: "data",
    title: "Azure Data Engineering",
    kicker: "Now enrolling",
    summary: "Build modern lakehouse pipelines on Microsoft Azure, from ingestion to governed, analytics-ready data.",
    duration: "8 weeks",
    status: "open",
    audience: "For experienced professionals",
    headline: { gold: "Azure Data", rest: "Engineering" },
    modules: [
      { title: "Azure Cloud Fundamentals", icon: "cloud", points: ["Subscriptions, resource groups & Entra ID", "Networking, security & cost management", "Azure CLI & portal essentials"] },
      { title: "Advanced SQL & Python", icon: "terminal", points: ["Analytical SQL, window functions & CTEs", "Python for data engineering", "PySpark DataFrames"] },
      { title: "Data Lake Storage", icon: "layers", points: ["ADLS Gen2 & hierarchical namespaces", "Medallion architecture (bronze, silver, gold)", "Parquet & Delta Lake formats"] },
      { title: "Azure Data Factory", icon: "flow", points: ["Pipelines, activities & linked services", "Mapping data flows", "Triggers, parameters & incremental loads"] },
      { title: "Azure Databricks & Spark", icon: "gear", points: ["Spark on Databricks", "Delta Lake, Unity Catalog & jobs", "Performance tuning"] },
      { title: "Synapse & Microsoft Fabric", icon: "chart", points: ["Dedicated & serverless SQL pools", "Fabric lakehouse & warehouse", "Power BI-ready data models"] },
      { title: "Streaming & Governance", icon: "signal", points: ["Event Hubs & Stream Analytics", "Microsoft Purview & data quality", "Monitoring & alerting"] },
      { title: "Real-World Projects", icon: "rocket", points: ["End-to-end lakehouse with CI/CD", "Azure DevOps pipelines", "Production-grade capstone project"] },
    ],
    tools: ["Data Factory", "Databricks", "ADLS Gen2", "Synapse", "Fabric", "Event Hubs", "Purview", "Delta Lake", "PySpark", "SQL"],
    journey: [
      { weeks: "Weeks 1–2", title: "Foundations", detail: "Azure core, SQL & Python" },
      { weeks: "Weeks 3–4", title: "Ingest & Store", detail: "ADLS, Data Factory, Delta" },
      { weeks: "Weeks 5–6", title: "Process & Serve", detail: "Databricks, Synapse, Fabric" },
      { weeks: "Weeks 7–8", title: "Build & Get Hired", detail: "Capstone + interview sprint" },
    ],
  }),
  build({
    slug: "aws-data-engineering",
    track: "data",
    title: "AWS Data Engineering",
    kicker: "Coming soon",
    summary: "Data lakes, ETL and analytics on Amazon Web Services, built the way production teams run them.",
    status: "soon",
    headline: { gold: "AWS Data", rest: "Engineering" },
    modules: [
      { title: "AWS Cloud Fundamentals", icon: "cloud", points: ["IAM, VPC & security basics", "S3 storage classes & lifecycle", "Cost awareness"] },
      { title: "Data Lakes on S3", icon: "layers", points: ["Lake Formation & Glue Data Catalog", "Partitioning & file formats", "Athena for ad-hoc analytics"] },
      { title: "ETL with Glue & EMR", icon: "gear", points: ["Glue jobs & crawlers", "Spark on EMR", "Batch ETL design"] },
      { title: "Streaming with Kinesis", icon: "signal", points: ["Kinesis Data Streams & Firehose", "Lambda for event processing", "Real-time pipelines"] },
      { title: "Warehousing with Redshift", icon: "chart", points: ["Redshift modelling & tuning", "Redshift Spectrum", "Serving BI tools"] },
      { title: "Orchestration & Projects", icon: "rocket", points: ["Step Functions & MWAA (Airflow)", "Monitoring with CloudWatch", "Capstone project"] },
    ],
    tools: ["S3", "Glue", "EMR", "Athena", "Redshift", "Kinesis", "Lambda", "Airflow", "PySpark", "SQL"],
  }),

  /* ───────── AI & Agentic ───────── */
  build({
    slug: "agentic-ai-engineering",
    track: "ai",
    title: "Agentic AI Engineering",
    kicker: "Contact us",
    summary: "Design AI agents that plan, use tools and take actions safely inside real business workflows.",
    status: "enquire",
    headline: { gold: "Agentic AI", rest: "Engineering" },
    modules: [
      { title: "LLM Foundations", icon: "spark", points: ["How LLMs work, tokens & context", "Prompting patterns & structured output", "Choosing and comparing models"] },
      { title: "Tool Use & Function Calling", icon: "gear", points: ["Designing tools and schemas", "Calling APIs and databases", "Error handling & retries"] },
      { title: "Agent Architectures", icon: "bot", points: ["ReAct, planning & reflection", "Multi-agent orchestration", "LangGraph, CrewAI & agent SDKs"] },
      { title: "Memory & Retrieval", icon: "database", points: ["RAG with vector databases", "Short- and long-term memory", "Model Context Protocol (MCP)"] },
      { title: "Evaluation & Guardrails", icon: "shield", points: ["Agent evals & tracing", "Safety, permissions & human-in-the-loop", "Cost and latency control"] },
      { title: "Shipping Agents", icon: "rocket", points: ["APIs, queues & deployment", "Observability in production", "Capstone: a working business agent"] },
    ],
    tools: ["Python", "OpenAI / Claude APIs", "LangGraph", "CrewAI", "MCP", "Vector DBs", "FastAPI", "Docker"],
  }),
  build({
    slug: "generative-ai-engineering",
    track: "ai",
    title: "Generative AI Engineering",
    kicker: "Contact us",
    summary: "Build Gen AI applications with retrieval, fine-tuning and evaluation, from prototype to production.",
    status: "enquire",
    headline: { gold: "Generative AI", rest: "Engineering" },
    modules: [
      { title: "Python & ML Essentials", icon: "terminal", points: ["Python for AI", "NumPy, Pandas & notebooks", "ML concepts that matter for LLMs"] },
      { title: "LLMs & Prompt Engineering", icon: "spark", points: ["Model families & capabilities", "Prompt design & structured output", "Multimodal inputs"] },
      { title: "Retrieval-Augmented Generation", icon: "database", points: ["Embeddings & chunking", "Vector search & re-ranking", "Grounded answers with citations"] },
      { title: "Fine-tuning & Open Models", icon: "layers", points: ["When to fine-tune", "LoRA with Hugging Face", "Serving open models"] },
      { title: "Evaluation & Responsible AI", icon: "shield", points: ["Quality and hallucination evals", "Safety & privacy", "Monitoring in production"] },
      { title: "Gen AI Product Build", icon: "rocket", points: ["APIs & a simple UI", "Deploying to the cloud", "Capstone project"] },
    ],
    tools: ["Python", "OpenAI / Claude APIs", "Hugging Face", "LangChain", "LlamaIndex", "Vector DBs", "FastAPI", "Streamlit"],
  }),
  build({
    slug: "forward-deployed-engineer",
    track: "ai",
    title: "Forward Deployed Engineer (FDE)",
    kicker: "Contact us",
    summary: "Engineer AI solutions directly with customers, from discovery to integration, rollout and support.",
    status: "enquire",
    audience: "For experienced engineers",
    headline: { gold: "Forward Deployed", rest: "Engineer" },
    modules: [
      { title: "The FDE Role", icon: "briefcase", points: ["How FDE teams work", "Customer discovery & scoping", "Writing a solution brief"] },
      { title: "Applied LLM Engineering", icon: "spark", points: ["Prompting, RAG & agents", "Picking the right approach", "Rapid prototyping"] },
      { title: "Enterprise Integration", icon: "flow", points: ["APIs, auth & SSO", "Connecting to data warehouses & SaaS", "Working with legacy systems"] },
      { title: "Security & Compliance", icon: "lock", points: ["Data privacy & access control", "Deploying in customer clouds", "Audit-ready delivery"] },
      { title: "Production & Reliability", icon: "gear", points: ["Evals, monitoring & incident handling", "Performance & cost", "Handover & documentation"] },
      { title: "Client Simulation Capstone", icon: "rocket", points: ["End-to-end engagement with a mock client", "Demo and stakeholder presentation", "Retrospective & feedback"] },
    ],
    tools: ["Python", "TypeScript", "LLM APIs", "Agent SDKs", "SQL", "Docker", "Cloud (GCP / Azure / AWS)", "Git"],
  }),
  build({
    slug: "ai-full-stack-development",
    track: "ai",
    title: "AI & Full Stack Development",
    kicker: "Contact us",
    summary: "Build complete web products with AI features built in, from React front ends to model-powered APIs.",
    status: "enquire",
    headline: { gold: "AI & Full Stack", rest: "Development" },
    modules: [
      { title: "Modern JavaScript & TypeScript", icon: "code", points: ["ES modern features", "TypeScript essentials", "Tooling & Git"] },
      { title: "React & Next.js", icon: "screen", points: ["Components, state & routing", "Server rendering & data fetching", "UI with Tailwind"] },
      { title: "APIs & Databases", icon: "database", points: ["Node.js & REST APIs", "PostgreSQL & Prisma", "Auth & sessions"] },
      { title: "AI in the Product", icon: "spark", points: ["LLM APIs & streaming responses", "RAG over your own data", "AI SDKs & chat interfaces"] },
      { title: "Agents & Automation", icon: "bot", points: ["Tool calling from the app", "Background jobs", "Guardrails & evals"] },
      { title: "Ship It", icon: "rocket", points: ["Testing & CI/CD", "Cloud deployment", "Capstone: an AI-powered SaaS app"] },
    ],
    tools: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "LLM APIs", "Vercel AI SDK", "Docker"],
  }),

  /* ───────── DevOps ───────── */
  build({
    slug: "devops-engineering",
    track: "devops",
    title: "DevOps Engineering",
    kicker: "Contact us",
    summary: "Automate build, test and release with CI/CD, containers, Kubernetes and infrastructure as code.",
    status: "enquire",
    headline: { gold: "DevOps", rest: "Engineering" },
    modules: [
      { title: "Linux, Networking & Git", icon: "terminal", points: ["Linux administration & shell scripting", "Networking basics", "Git workflows"] },
      { title: "CI/CD Pipelines", icon: "flow", points: ["Jenkins & GitHub Actions", "Build, test & release automation", "Artifact management"] },
      { title: "Containers with Docker", icon: "layers", points: ["Images, volumes & networks", "Docker Compose", "Image best practices"] },
      { title: "Kubernetes", icon: "gear", points: ["Pods, deployments & services", "Helm charts", "Scaling & rollouts"] },
      { title: "Infrastructure as Code", icon: "cloud", points: ["Terraform on AWS / Azure / GCP", "Ansible configuration", "State & modules"] },
      { title: "Monitoring & Projects", icon: "rocket", points: ["Prometheus & Grafana", "Logging & alerting", "Capstone: full delivery pipeline"] },
    ],
    tools: ["Linux", "Git", "Jenkins", "GitHub Actions", "Docker", "Kubernetes", "Helm", "Terraform", "Ansible", "Prometheus"],
  }),
  build({
    slug: "devsecops",
    track: "devops",
    title: "DevSecOps",
    kicker: "Contact us",
    summary: "Build security into every stage of delivery, from code scanning to hardened clusters and cloud posture.",
    status: "enquire",
    headline: { gold: "DevSec", rest: "Ops" },
    modules: [
      { title: "Security Foundations", icon: "shield", points: ["Threat modelling", "OWASP Top 10", "Shift-left principles"] },
      { title: "Secure CI/CD", icon: "flow", points: ["SAST & DAST in pipelines", "Dependency & SBOM scanning", "Signed builds"] },
      { title: "Container & Kubernetes Security", icon: "layers", points: ["Image scanning with Trivy", "Pod security & network policies", "Runtime security"] },
      { title: "Secrets & Identity", icon: "lock", points: ["HashiCorp Vault", "Cloud IAM best practices", "Least privilege"] },
      { title: "Cloud Security Posture", icon: "cloud", points: ["Policy as code", "Compliance checks", "Misconfiguration detection"] },
      { title: "Monitoring & Response", icon: "rocket", points: ["Security logging & SIEM basics", "Incident response drills", "Capstone: secure pipeline"] },
    ],
    tools: ["GitHub Actions", "SonarQube", "OWASP ZAP", "Trivy", "Snyk", "Vault", "Kubernetes", "Terraform", "OPA"],
  }),

  /* ───────── Full Stack ───────── */
  build({
    slug: "full-stack-development",
    track: "fullstack",
    title: "Full Stack Development (MERN & Next.js)",
    kicker: "Contact us",
    summary: "Build and deploy complete web applications with React, Next.js, Node.js and modern databases.",
    status: "enquire",
    headline: { gold: "Full Stack", rest: "Development" },
    modules: [
      { title: "Web Foundations", icon: "code", points: ["HTML, CSS & responsive design", "Modern JavaScript", "Git & GitHub"] },
      { title: "React & Next.js", icon: "screen", points: ["Components, hooks & state", "Routing & server rendering", "Tailwind CSS"] },
      { title: "Node.js & Express APIs", icon: "terminal", points: ["REST API design", "Auth with JWT & sessions", "Validation & errors"] },
      { title: "Databases", icon: "database", points: ["MongoDB & Mongoose", "PostgreSQL basics", "Data modelling"] },
      { title: "Testing & DevOps Basics", icon: "check", points: ["Unit & end-to-end tests", "Docker", "CI/CD"] },
      { title: "Capstone", icon: "rocket", points: ["Production-style full stack app", "Cloud deployment", "Code reviews"] },
    ],
    tools: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Express", "MongoDB", "PostgreSQL", "Docker"],
  }),
  build({
    slug: "java-full-stack",
    track: "fullstack",
    title: "Java Full Stack",
    kicker: "Contact us",
    summary: "Enterprise web development with Java, Spring Boot microservices and a React front end.",
    status: "enquire",
    headline: { gold: "Java", rest: "Full Stack" },
    modules: [
      { title: "Core & Advanced Java", icon: "code", points: ["OOP, collections & streams", "Exceptions & concurrency", "Maven & Git"] },
      { title: "SQL & JPA", icon: "database", points: ["MySQL / PostgreSQL", "Hibernate & Spring Data JPA", "Transactions"] },
      { title: "Spring Boot", icon: "gear", points: ["REST APIs", "Spring Security & JWT", "Testing with JUnit"] },
      { title: "Microservices", icon: "layers", points: ["Service design & gateways", "Messaging with Kafka", "Docker"] },
      { title: "React Front End", icon: "screen", points: ["Components & state", "Calling APIs", "Forms & routing"] },
      { title: "Capstone", icon: "rocket", points: ["Enterprise-style application", "CI/CD & cloud deploy", "Code reviews"] },
    ],
    tools: ["Java", "Spring Boot", "Hibernate", "MySQL", "Kafka", "React", "Docker", "JUnit", "Maven"],
  }),
  build({
    slug: "python-full-stack",
    track: "fullstack",
    title: "Python Full Stack",
    kicker: "Contact us",
    summary: "Build web products with Python back ends using Django and FastAPI, paired with a React front end.",
    status: "enquire",
    headline: { gold: "Python", rest: "Full Stack" },
    modules: [
      { title: "Python Programming", icon: "terminal", points: ["Core Python & OOP", "Modules, packages & virtual envs", "Git"] },
      { title: "Django", icon: "code", points: ["Models, views & templates", "Django REST Framework", "Admin & auth"] },
      { title: "FastAPI", icon: "gear", points: ["Async APIs", "Pydantic models", "Auth & OpenAPI docs"] },
      { title: "Databases", icon: "database", points: ["PostgreSQL & SQLAlchemy", "Migrations", "Caching with Redis"] },
      { title: "React Front End", icon: "screen", points: ["Components & state", "Calling APIs", "Forms & routing"] },
      { title: "Capstone", icon: "rocket", points: ["Full stack Python app", "Docker & cloud deploy", "Code reviews"] },
    ],
    tools: ["Python", "Django", "FastAPI", "PostgreSQL", "Redis", "React", "Docker", "pytest"],
  }),

  /* ───────── QA ───────── */
  build({
    slug: "qa-automation-testing",
    track: "qa",
    title: "QA & Automation Testing",
    kicker: "Contact us",
    summary: "Go from solid manual testing to automation frameworks with Selenium, Playwright and CI.",
    status: "enquire",
    headline: { gold: "QA & Automation", rest: "Testing" },
    modules: [
      { title: "Testing Fundamentals", icon: "check", points: ["SDLC, STLC & test types", "Test cases & bug reports", "Agile & Jira"] },
      { title: "Programming for Testers", icon: "code", points: ["Java or Python basics", "OOP for test code", "Git"] },
      { title: "Selenium WebDriver", icon: "screen", points: ["Locators & waits", "Page Object Model", "TestNG / pytest"] },
      { title: "Playwright", icon: "gear", points: ["Cross-browser testing", "Fixtures & reports", "Visual checks"] },
      { title: "API & Database Testing", icon: "database", points: ["Postman & REST Assured", "SQL for testers", "Contract basics"] },
      { title: "Frameworks & CI", icon: "rocket", points: ["BDD with Cucumber", "Jenkins & GitHub Actions", "Capstone framework"] },
    ],
    tools: ["Selenium", "Playwright", "TestNG", "pytest", "Postman", "REST Assured", "Cucumber", "Jira", "Jenkins"],
  }),
  build({
    slug: "sdet",
    track: "qa",
    title: "SDET: API & Performance Testing",
    kicker: "Contact us",
    summary: "Engineer-level testing: API automation, performance and reliability testing wired into CI.",
    status: "enquire",
    audience: "For testers & developers",
    headline: { gold: "SDET", rest: "API & Performance" },
    modules: [
      { title: "Coding for SDETs", icon: "code", points: ["Data structures for test code", "Design patterns", "Clean test code"] },
      { title: "API Automation", icon: "flow", points: ["REST Assured & Playwright API", "Auth, mocks & contracts", "Schema validation"] },
      { title: "Performance Testing", icon: "chart", points: ["JMeter & k6", "Load, stress & soak tests", "Reading the results"] },
      { title: "Testing in CI/CD", icon: "gear", points: ["Pipelines & parallel runs", "Docker test environments", "Flaky test strategy"] },
      { title: "Observability for QA", icon: "signal", points: ["Logs, metrics & traces", "Test reporting dashboards", "Quality gates"] },
      { title: "Capstone", icon: "rocket", points: ["Full test strategy for a product", "Automation + performance suite", "Review & feedback"] },
    ],
    tools: ["Java", "REST Assured", "Playwright", "JMeter", "k6", "Docker", "Jenkins", "Grafana"],
  }),
];

export const programsByTrack = (id: TrackId) => programs.filter((p) => p.track === id);
