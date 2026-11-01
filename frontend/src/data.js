// All site copy lives here, so the resume and the site can be kept in step from one file.

export const profile = {
  name: "Aditya Kushwaha",
  role: "Backend Engineer",
  location: "Mumbai, India",
  email: "adityakuashwaha@gmail.com",
  resume: "/resume.pdf",
  photo: "/profile.jpg",
  headline: "I build backend systems that stay correct when things go wrong.",
  summary:
    "Backend engineer at Pazago since March 2026, working on Provue.ai, a consumer AI platform with 200K+ users, and Mettle, an autonomous security-review agent. I work mostly in TypeScript, Node.js and PostgreSQL, on crash-safe agent runs, idempotent billing paths and pipelines that check what AI systems claim.",
  links: {
    github: "https://github.com/AdityaKushwaha94",
    workGithub: "https://github.com/Adityakushwaha947",
    linkedin: "https://www.linkedin.com/in/aditya-kushwaha-521214254",
    leetcode: "https://leetcode.com/u/Aditya_kushwaha_/",
  },
};

export const stats = [
  { value: "200K+", label: "users on Provue.ai" },
  { value: "870+", label: "merged pull requests" },
  { value: "₹15K/mo", label: "AWS spend cut" },
  { value: "9.69", label: "CGPA, B.Tech CS" },
];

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
          ["Cut AWS spend by ₹15K/month", " with per-(persona, user, day) rollups replacing per-request aggregation, covering indexes, denormalised credit counters and staggered cron windows."],
          ["Own monthly AWS cost attribution", " for a ~$12K/month multi-tenant account across nine business units, rebuilt on cost-allocation tags and live inventory and reconciled against the invoice."],
          ["Built the multiplayer games subsystem end to end:", " lobbies, matchmaking, scoring, settlement and leaderboards, with reward claims made collision-safe through idempotent bulk inserts."],
          ["Shipped 20+ LLM agent tools on Mastra,", " including async music generation on a Redis queue and worker, text-to-speech, image generation and PDF reports, all streamed over SSE."],
          ["Built credits, billing and usage analytics:", " per-turn accounting for messages, tool calls and audio, wallet history, and 15+ retention and payment dashboard endpoints."],
        ],
      },
      {
        name: "Mettle",
        tagline: "Autonomous code-review and penetration-testing agent",
        points: [
          ["Designed the durable run layer:", " lease-fenced worker ownership, atomic conditional claims and an append-only journal, so a SIGKILLed worker resumes exactly where it stopped."],
          ["Built host-owned proof oracles", " so the agent cannot certify its own findings: side effects, XXE, SSTI and C/C++ memory bugs are confirmed only by evidence the target cannot forge."],
          ["Made review coverage measurable", " with a surface × vulnerability-class matrix: 171 forced cells on a 256-file codebase instead of a ~1,440-cell cross product."],
          ["Integrated governed scanners", " (Semgrep, CodeQL, Gitleaks, OSV, Nuclei, ZAP, SQLMap, Joern) inside gVisor sandboxes, publishing results to GitHub code scanning as SARIF."],
          ["Enforced per-run token, step, time and USD limits", " with integer nano-USD reservation, recording unknown cost as unknown rather than zero."],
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
          ["Built REST APIs", " for a skills-assessment platform, added Redis caching on hot read paths, and contributed to CI/CD."],
        ],
      },
    ],
  },
];

export const projects = [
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
    name: "OSCC Detection",
    kind: "Medical imaging",
    stack: ["Python", "TensorFlow", "VGG16"],
    description:
      "Fine-tuned VGG16 for oral squamous cell carcinoma histopathology classification with a reproducible, two-phase transfer-learning pipeline.",
    highlights: ["96% test accuracy", "Provisional patent filed"],
    url: "https://github.com/AdityaKushwaha94/oscc-detection",
  },
  {
    name: "EvalMate",
    kind: "Smart India Hackathon 2023",
    stack: ["React", "Node.js", "Express", "MongoDB", "Python"],
    description:
      "AI-assisted interview platform built for a DRDO problem statement (PS 1653): role-based access, interview scheduling and AI analysis of candidate responses.",
    highlights: ["SIH 2023", "JWT + RBAC", "NLP scoring"],
    url: "https://github.com/AdityaKushwaha94/EvalMate",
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
    items: ["AWS (EC2, S3, Lambda, SSM)", "Docker", "gVisor", "GitHub Actions", "Bun", "Turborepo", "Git", "Linux"],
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
