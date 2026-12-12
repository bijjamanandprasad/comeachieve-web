// Every program lives here. To launch a new one, add an entry with status "open" and fill in `detail`;
// a page is generated automatically at /programs/<slug>/.

export type Module = { title: string; icon: IconName; points: string[] };
export type IconName = "cloud" | "terminal" | "signal" | "chart" | "gear" | "flow" | "database" | "rocket" | "screen" | "chat" | "briefcase";

export type ProgramDetail = {
  eyebrow: string;
  audience: string;
  pillars: string[];
  headline: { gold: string; rest: string };
  stats: { value: string; label: string }[];
  highlights: { icon: IconName; title: string; line: string }[];
  modules: Module[];
  tools: string[];
  journey: { weeks: string; title: string; detail: string }[];
  support: { icon: IconName; title: string; points: string[] }[];
  includes: string[];
  disclaimer: string;
  brochure?: string;
};

export type Program = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  duration?: string;
  format?: string;
  status: "open" | "soon";
  detail?: ProgramDetail;
};

export const programs: Program[] = [
  {
    slug: "gcp-data-engineering",
    title: "GCP & Data Engineering",
    kicker: "Flagship program",
    summary: "Build real production data pipelines on Google Cloud and walk into interviews prepared.",
    duration: "8 weeks",
    format: "Hybrid",
    status: "open",
    detail: {
      eyebrow: "Career transition program",
      audience: "For experienced professionals",
      pillars: ["Training", "Interview prep", "Career support"],
      headline: { gold: "GCP & Data", rest: "Engineering" },
      stats: [
        { value: "2", label: "Months" },
        { value: "8", label: "Modules" },
        { value: "Hybrid", label: "Live + self-paced" },
        { value: "10+", label: "Tools" },
      ],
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
      support: [
        { icon: "chat", title: "Technical interview prep", points: ["1-on-1 mock interviews with experts", "SQL & Python coding rounds", "Detailed panel-style feedback"] },
        { icon: "briefcase", title: "System design & architecture", points: ["Large-scale data architecture", "Scalability, partitioning, fault tolerance", "Production scenario case studies"] },
        { icon: "screen", title: "Job & career support", points: ["Resume & LinkedIn makeover", "Job referrals & placement assistance", "Guidance for experienced professionals"] },
      ],
      includes: ["Instructor-led sessions", "Hands-on cloud labs", "Capstone projects", "1-on-1 mentorship", "Completion certificate"],
      disclaimer: "Placement assistance covers referrals, resume and interview support. Job offers depend on individual performance and employer decisions.",
      brochure: "/brochures/ComeAchieve_GCP_Data_Engineering_Brochure.pdf",
    },
  },
  {
    slug: "ai-engineering",
    title: "AI Engineering",
    kicker: "Coming soon",
    summary: "Build and ship AI features with modern models and tooling.",
    status: "soon",
  },
  {
    slug: "system-design",
    title: "System Design",
    kicker: "Coming soon",
    summary: "Architect systems that scale, for senior and lead roles.",
    status: "soon",
  },
];

export const openPrograms = programs.filter((p) => p.status === "open" && p.detail);
