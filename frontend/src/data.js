// All site copy lives here, so the resume and the site can be kept in step from one file.

export const profile = {
  name: "Aditya Kushwaha",
  role: "Backend Engineer",
  location: "Mumbai, India",
  relocation: "Open to relocation: Bengaluru, Hyderabad, Pune, NCR",
  email: "adityakuashwaha@gmail.com",
  resume: "/resume.pdf",
  photo: "/profile.jpg",
  headline: "I build backend systems that stay correct when things go wrong.",
  headlineLead: "I build backend systems that stay correct",
  headlineEndings: ["when things go wrong.", "when a worker crashes.", "when a request retries.", "when an agent makes things up."],
  summary:
    "Backend engineer at Pazago since March 2026, building Provue.ai, a consumer AI platform serving 200K+ users, and Mettle, an autonomous security-review agent where correctness under crash, budget and scope limits is the product. I work in TypeScript, Node.js and PostgreSQL. B.Tech CS 2026, CGPA 9.69/10.",
  links: {
    github: "https://github.com/AdityaKushwaha94",
    workGithub: "https://github.com/Adityakushwaha947",
    linkedin: "https://www.linkedin.com/in/aditya-kushwaha-521214254",
    leetcode: "https://leetcode.com/u/Aditya_kushwaha_/",
  },
};

export const experience = [
  {
    role: "Software Engineer I, Backend",
    company: "Pazago",
    location: "Mumbai",
    period: "Mar 2026 – Present",
    stack: ["TypeScript", "Node.js", "Express", "Mastra", "PostgreSQL", "Prisma", "Redis", "Bun", "AWS"],
    products: [
      {
        name: "Provue.ai",
        tagline: "Consumer AI companion platform, 200K+ users",
        points: [
          ["Cut AWS spend by ₹15K/month", " with per-(persona, user, day) rollups replacing per-request aggregation, covering indexes, denormalised credit counters, removal of a leaderboard sequential scan and staggered cron windows."],
          ["Own monthly AWS cost attribution", " for a ~$12K/month multi-tenant account across nine business units, rebuilt on cost-allocation tags and live inventory and reconciled against the invoice."],
          ["Built the multiplayer games subsystem end to end:", " lobbies, matchmaking, scoring, settlement and leaderboards, with collision-safe reward claims via idempotent bulk inserts, and fixed wrong-winner and draw settlement in production."],
          ["Shipped 20+ LLM agent tools on Mastra,", " including async music generation on a Redis queue and worker, text-to-speech, image generation and PDF reports, all streamed over SSE."],
          ["Built credits, billing and usage analytics:", " per-turn accounting for messages, tool calls and audio, INR cost per interaction, weekly free credits, wallet history, and 15+ retention and payment dashboard endpoints."],
          ["Hardened group chat and access control:", " superseded stale queued turns so personas answer only the latest message, scoped knowledge to the caller and added RBAC across skills."],
        ],
      },
      {
        name: "Mettle",
        tagline: "Autonomous code-review and penetration-testing agent",
        points: [
          ["Designed the durable run layer:", " lease-fenced worker ownership, atomic conditional claims and an append-only journal, so a SIGKILLed worker resumes exactly where it stopped."],
          ["Built host-owned proof oracles", " so the agent cannot certify its own findings: side effects, XXE, SSTI and C/C++ memory bugs are confirmed only by evidence the target cannot forge."],
          ["Made review coverage measurable", " with a surface × vulnerability-class matrix: 171 forced cells on a 256-file codebase instead of a ~1,440-cell cross product."],
          ["Integrated governed scanners", " (Semgrep, CodeQL, Gitleaks, OSV, Nuclei, ZAP, SQLMap, ffuf, Joern) behind tool allow-lists in gVisor sandboxes with no raw network access, publishing results to GitHub code scanning as SARIF."],
          ["Enforced per-run token, step, time and USD limits", " with integer nano-USD reservation, reconciling against the provider and recording unknown cost as unknown, never zero."],
          ["Built a capability-evaluation gym", " for security agents: containerised sandbox targets across seven vulnerability categories with automated proof-of-exploit scoring."],
        ],
      },
    ],
  },
  {
    role: "Backend Developer Intern",
    company: "Testlify (HNR Tech)",
    location: "",
    period: "Jun – Aug 2025",
    stack: ["Node.js", "Express", "MongoDB", "Redis"],
    products: [
      {
        name: "",
        tagline: "",
        points: [
          ["Built REST APIs", " in Node.js, Express and MongoDB for a skills-assessment platform, added Redis caching on hot read paths, and contributed to CI/CD."],
        ],
      },
    ],
  },
];

export const projects = [
  {
    name: "PulseOps",
    kind: "Host monitoring service",
    stack: ["TypeScript", "PostgreSQL", "Redis", "Electron", "Docker"],
    description:
      "Self-hosted host monitoring with stateless API replicas and PostgreSQL as the source of truth: metrics range-partitioned by UTC day with a retention worker, transactional alert thresholds, and Redis for rate limits, dashboard caches and Server-Sent Events fanout. A lightweight agent enrolls with one-time tokens; an Electron client covers Windows, macOS and Linux.",
    highlights: ["Partitioned metrics", "Prometheus + readiness probes", "Electron desktop client"],
    url: "https://github.com/AdityaKushwaha94/pulseops",
  },
  {
    name: "Ghidorah",
    kind: "Durable agent harness",
    stack: ["TypeScript", "Bun", "Mastra", "PostgreSQL", "Zod"],
    description:
      "Open-source proof of concept of a crash-safe LLM agent harness. Mastra runs the model and tool loop; Ghidorah owns request validation, allow-listed tools, budgets, run ownership, an append-only journal and ordered frontend events.",
    highlights: ["100 deterministic evals", "Worker-kill tests", "Dump-and-restore drill"],
    url: "https://github.com/AdityaKushwaha94/Ghidorah",
  },
  {
    name: "LLM Evaluation & Observability",
    kind: "Backend that judges chatbots",
    stack: ["Python", "FastAPI", "Redis (RQ)", "PostgreSQL"],
    description:
      "Trace ingestion API that returns 202 immediately and scores off the request path: deterministic checks plus an LLM judge run by a worker, reporting trends, the worst offender and version-to-version regressions.",
    highlights: ["Async scoring", "LLM-as-judge", "Regression detection"],
    url: "https://github.com/AdityaKushwaha94/llm-eval-observability",
  },
  {
    name: "Finance Dashboard Backend",
    kind: "Access-controlled API",
    stack: ["TypeScript", "Express", "MongoDB", "Zod", "JWT"],
    description:
      "Layered REST backend for a finance dashboard: viewer, analyst and admin roles, active and inactive users, filtered record CRUD, summary and analytics endpoints, Zod validation and structured error handling.",
    highlights: ["Role-based access", "Analytics APIs", "Layered architecture"],
    url: "https://github.com/AdityaKushwaha94/Finance_Data_Processing_and_Access_Control_Backend",
  },
  {
    name: "OSCC Detection",
    kind: "Medical imaging",
    stack: ["Python", "TensorFlow", "VGG16"],
    description:
      "Fine-tuned VGG16 for oral squamous cell carcinoma histopathology classification with a reproducible, two-phase transfer-learning pipeline, reaching 96% test accuracy.",
    highlights: ["96% test accuracy", "Provisional patent filed"],
    url: "https://github.com/AdityaKushwaha94/oscc-detection",
  },
  {
    name: "Card Fraud Detection",
    kind: "Imbalanced classification",
    stack: ["Python", "scikit-learn", "imbalanced-learn"],
    description:
      "Random Forest over 284,807 transactions where fraud is a tiny fraction. SMOTE is applied to the training split only so evaluation stays honest, with hyperparameters tuned by grid search.",
    highlights: ["SMOTE on train only", "Grid search", "284,807 transactions"],
    url: "https://github.com/AdityaKushwaha94/Riskanalysis",
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL"] },
  {
    group: "Backend",
    items: ["Node.js", "Express", "Prisma", "PostgreSQL", "MongoDB", "Redis", "REST", "SSE / WebSockets", "JWT", "Zod", "Job queues & workers"],
  },
  { group: "AI systems", items: ["Mastra", "LangChain / LangGraph", "OpenRouter", "LLM agent tooling", "Evaluation harnesses", "TensorFlow"] },
  {
    group: "Infra & tools",
    items: ["AWS (EC2, S3, Lambda, SSM, Cost Explorer)", "Docker", "gVisor", "GitHub Actions", "Electron", "Bun", "Turborepo", "Git", "Linux"],
  },
];

export const education = {
  degree: "B.Tech, Computer Science",
  school: "Bharati Vidyapeeth (Deemed to be University), Pune",
  period: "2022 – 2026",
  grade: "CGPA 9.69 / 10",
  coursework: "Data Structures and Algorithms, Operating Systems, DBMS, Computer Networks, Machine Learning",
};

export const achievements = [
  "Smart India Hackathon 2023: built EvalMate for DRDO (PS 1653) and qualified the college round.",
  "Tech Expression 2025: top 10 in technical problem solving.",
  "Grid 6.0 (Flipkart): shipped a full-stack solution.",
  "Google Developer Student Club winner, 2023.",
  "Presented on software and AI standardisation at a Bureau of Indian Standards forum.",
];

export const stats = [
  { value: 200, suffix: "K+", label: "Users on Provue.ai" },
  { value: 20, suffix: "+", label: "LLM agent tools shipped" },
  { value: 15, prefix: "₹", suffix: "K", label: "AWS spend cut per month" },
  { value: 9.69, decimals: 2, label: "CGPA out of 10" },
];

export const marquee = [
  "TypeScript", "Node.js", "PostgreSQL", "Redis", "Prisma", "Mastra", "Express", "Bun", "AWS", "Docker",
  "gVisor", "Electron", "FastAPI", "Python", "MongoDB", "SSE", "Zod", "Turborepo",
];

export const focus = [
  {
    title: "Crash-safe by design",
    body: "Lease-fenced workers, atomic claims and append-only journals, so a killed run resumes exactly where it stopped without repeating work.",
    proof: "Mettle · Ghidorah",
  },
  {
    title: "Idempotent money paths",
    body: "Collision-safe reward claims, per-turn credit accounting and settlement logic that holds up under retries and concurrency.",
    proof: "Provue.ai billing and games",
  },
  {
    title: "Verified, not claimed",
    body: "Host-owned proof oracles and LLM-judge pipelines check what AI systems say instead of trusting them.",
    proof: "Mettle · llm-eval-observability",
  },
];

export const moreWork = [
  {
    name: "Credit Card Approval",
    note: "XGBoost with 3-fold CV and early stopping on merged application and credit records. The README states the label-leakage limitation openly.",
    stack: ["Python", "XGBoost", "pandas"],
    url: "https://github.com/AdityaKushwaha94/Credit-Card-Approval-Prediction",
  },
  {
    name: "Fake News Detection",
    note: "TF-IDF plus logistic regression baseline. Documents why scores on this dataset partly reflect publisher style, not truthfulness.",
    stack: ["Python", "scikit-learn"],
    url: "https://github.com/AdityaKushwaha94/Fake_news-detection",
  },
  {
    name: "EvalMate",
    note: "AI-assisted interview platform for a DRDO problem statement (PS 1653), Smart India Hackathon 2023: role-based access, scheduling and AI analysis of responses.",
    stack: ["React", "Node.js", "MongoDB", "Python"],
    url: "https://github.com/AdityaKushwaha94/EvalMate",
  },
];
