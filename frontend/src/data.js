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
        url: "https://provue.ai",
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
        url: "https://mettlelabs.ai",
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
  {
    group: "Languages",
    blurb: "TypeScript first; Python for evaluation and ML work.",
    usedIn: "Provue.ai · Mettle · llm-eval",
    items: ["TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    group: "Backend",
    blurb: "APIs, data stores and the async work behind them.",
    usedIn: "Provue.ai · PulseOps · Finance backend",
    items: ["Node.js", "Express", "Prisma", "PostgreSQL", "MongoDB", "Redis", "REST", "SSE / WebSockets", "JWT", "Zod", "Job queues & workers"],
  },
  {
    group: "AI systems",
    blurb: "Agent tooling, and ways to check what agents claim.",
    usedIn: "Mettle · Ghidorah · llm-eval",
    items: ["Mastra", "LangChain / LangGraph", "OpenRouter", "LLM agent tooling", "Evaluation harnesses", "TensorFlow"],
  },
  {
    group: "Infra & tools",
    blurb: "Shipping, sandboxing and watching it run.",
    usedIn: "PulseOps · Mettle · Provue.ai",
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

// Architecture diagrams. Facts come from each project's own README and docs.
// Nodes are placed on a 760 x 300 canvas; edges run between node centres.
export const systems = [
  {
    id: "provue",
    name: "Provue.ai",
    kind: "Consumer AI platform",
    summary: "Chat, games and credits for 200K+ users, built so money and rewards stay correct under retries and concurrency.",
    url: "https://provue.ai",
    linkLabel: "provue.ai",
    nodes: [
      { id: "users", x: 10, y: 40, w: 150, label: "Users", sub: "200K+ · chat + games", type: "client", note: "Consumers chatting with AI personas and playing multiplayer games." },
      { id: "api", x: 210, y: 40, w: 150, label: "API", sub: "TypeScript · Express", type: "service", note: "Group chat, access control and RBAC across skills. Stale queued turns are superseded so a persona answers only the latest message." },
      { id: "agents", x: 410, y: 40, w: 160, label: "Mastra agents", sub: "20+ tools · SSE", type: "service", note: "More than 20 LLM tools: text-to-speech, image generation, knowledge-base stock verdicts and PDF reports, all streamed over SSE." },
      { id: "worker", x: 610, y: 40, w: 140, label: "Queue worker", sub: "Redis · music gen", type: "worker", note: "Async music generation runs on a Redis queue and worker, off the chat path." },
      { id: "billing", x: 10, y: 190, w: 150, label: "Credits · billing", sub: "per-turn accounting", type: "service", note: "Accounts for messages, tool calls and audio per turn, with INR cost per interaction, weekly free credits and wallet history." },
      { id: "games", x: 210, y: 190, w: 150, label: "Games", sub: "lobbies · settlement", type: "service", note: "Lobbies, matchmaking, entry tiers, scoring, settlement and leaderboards. Reward claims use idempotent bulk inserts so concurrent claims cannot collide." },
      { id: "pg", x: 410, y: 190, w: 160, label: "PostgreSQL", sub: "Prisma · rollups", type: "store", note: "Source of truth. Per-(persona, user, day) rollups replace per-request aggregation, with covering indexes and denormalised credit counters." },
      { id: "analytics", x: 610, y: 190, w: 140, label: "Analytics", sub: "15+ endpoints", type: "service", note: "Retention and payment dashboard endpoints reading from the rollups." },
    ],
    edges: [
      { from: "users", to: "api" },
      { from: "api", to: "agents", label: "turns" },
      { from: "agents", to: "worker", label: "jobs" },
      { from: "agents", to: "pg", label: "usage" },
      { from: "api", to: "games" },
      { from: "games", to: "pg" },
      { from: "billing", to: "api" },
      { from: "pg", to: "analytics" },
    ],
    decisions: [
      ["Aggregate once, not per request", "Per-(persona, user, day) rollups and covering indexes cut AWS spend by Rs 15K a month."],
      ["Rewards that cannot collide", "Idempotent bulk inserts make claims safe under concurrency; wrong-winner and draw settlement bugs were fixed in production."],
      ["Only the latest message answers", "Superseding stale queued turns stops a persona replying to something the user already moved past."],
    ],
  },
  {
    id: "mettle",
    name: "Mettle",
    kind: "Security-review agent",
    summary: "An autonomous code-review and penetration-testing agent where the agent is never allowed to certify its own findings.",
    url: "https://mettlelabs.ai",
    linkLabel: "mettlelabs.ai",
    nodes: [
      { id: "code", x: 10, y: 40, w: 150, label: "Codebase", sub: "scoped target", type: "client", note: "The code under review, bounded by scope limits." },
      { id: "matrix", x: 210, y: 40, w: 150, label: "Coverage matrix", sub: "surface × vuln class", type: "service", note: "Forces review across a surface by vulnerability-class matrix: 171 cells on a 256-file codebase instead of a roughly 1,440-cell cross product." },
      { id: "agent", x: 410, y: 40, w: 160, label: "Agent run", sub: "durable · budgeted", type: "service", note: "Lease-fenced worker ownership, atomic conditional claims and content-addressed dedup keys, so a SIGKILLed worker resumes without duplicating dispatched work." },
      { id: "scan", x: 610, y: 40, w: 140, label: "Scanners", sub: "gVisor · allow-listed", type: "worker", note: "Semgrep, CodeQL, Gitleaks, OSV, Nuclei, ZAP, SQLMap, ffuf and Joern behind tool allow-lists, in gVisor sandboxes with no raw network access." },
      { id: "gh", x: 10, y: 190, w: 150, label: "GitHub scanning", sub: "SARIF", type: "external", note: "Confirmed findings publish to GitHub code scanning as SARIF." },
      { id: "oracle", x: 210, y: 190, w: 150, label: "Proof oracles", sub: "host-owned", type: "store", note: "The host, not the agent, decides if a finding is real: a side effect needs a host-chosen random marker, XXE and SSTI need a secret the target never sees, and a C/C++ bug needs AddressSanitizer to blame the reviewed source." },
      { id: "journal", x: 410, y: 190, w: 160, label: "Journal", sub: "append-only", type: "store", note: "An append-only record of the run, which is what makes crash recovery exact." },
      { id: "budget", x: 610, y: 190, w: 140, label: "Budget limits", sub: "tokens · steps · USD", type: "service", note: "Per-run token, step, wall-clock and USD limits with integer nano-USD reservation, reconciled against the provider. Unknown cost is recorded as unknown, never zero." },
    ],
    edges: [
      { from: "code", to: "matrix" },
      { from: "matrix", to: "agent", label: "cells" },
      { from: "agent", to: "scan", label: "tools" },
      { from: "agent", to: "journal", label: "append" },
      { from: "agent", to: "oracle", label: "claims" },
      { from: "oracle", to: "gh", label: "confirmed" },
      { from: "agent", to: "budget", label: "reserve" },
    ],
    decisions: [
      ["The agent cannot certify itself", "Findings count only when host-owned evidence appears, which the target cannot forge."],
      ["Coverage you can count", "A forced matrix makes review coverage measurable instead of hoped for."],
      ["Unknown cost is not zero", "Nano-USD reservation and provider reconciliation keep limits honest when a cost is not yet known."],
    ],
  },
  {
    id: "pulseops",
    name: "PulseOps",
    kind: "Host monitoring",
    summary: "Stateless API replicas, PostgreSQL as the source of truth, Redis for state that is cheap to lose.",
    url: "https://github.com/AdityaKushwaha94/pulseops",
    nodes: [
      { id: "agent", x: 10, y: 40, w: 160, label: "Host agent", sub: "CPU · memory · disk", type: "client", note: "Samples every 15 s with bounded timeouts and exponential backoff. HTTPS is required outside localhost." },
      { id: "api", x: 300, y: 40, w: 170, label: "API replicas", sub: "stateless · Express", type: "service", note: "Validates samples, enforces sessions and RBAC, serves readiness probes and Prometheus metrics. Any replica can serve any request." },
      { id: "pg", x: 590, y: 40, w: 160, label: "PostgreSQL", sub: "source of truth", type: "store", note: "Metrics are range-partitioned by UTC day. Alert thresholds are evaluated inside the same transaction that stores the sample." },
      { id: "ui", x: 10, y: 190, w: 160, label: "Dashboard · Electron", sub: "live over SSE", type: "client", note: "Browser dashboard and an Electron client for Windows, macOS and Linux. The desktop client accepts only HTTPS remote servers." },
      { id: "redis", x: 300, y: 190, w: 170, label: "Redis", sub: "limits · cache · pub/sub", type: "store", note: "Shared rate limits, short-lived dashboard caches and Pub/Sub fanout of alert changes to every replica's SSE streams. Losing it never loses data." },
      { id: "worker", x: 590, y: 190, w: 160, label: "Retention worker", sub: "partition maintenance", type: "worker", note: "Creates upcoming day partitions and removes expired ones, so retention never scans or deletes row by row." },
    ],
    edges: [
      { from: "agent", to: "api", label: "one-time token" },
      { from: "api", to: "pg", label: "transaction" },
      { from: "api", to: "redis", label: "cache" },
      { from: "redis", to: "ui", label: "SSE fanout" },
      { from: "worker", to: "pg", label: "partitions" },
    ],
    decisions: [
      ["Stateless API, Postgres decides", "Replicas hold no state, so scaling out is adding a process. Redis only holds what is safe to lose."],
      ["Partition by UTC day", "Retention becomes removing a whole partition instead of a large delete."],
      ["Revocable credentials", "Agents enrol with one-time tokens that can be rotated; browser sessions can be revoked."],
    ],
  },
  {
    id: "ghidorah",
    name: "Ghidorah",
    kind: "Durable agent runs",
    summary: "Open-source proof of concept of the Mettle run layer: a run survives a SIGKILL and resumes without repeating work.",
    url: "https://github.com/AdityaKushwaha94/Ghidorah",
    nodes: [
      { id: "client", x: 10, y: 40, w: 150, label: "Client", sub: "HTTP + SSE", type: "client", note: "A portable authenticated client. It folds ordered events through a reducer to rebuild run state." },
      { id: "api", x: 210, y: 40, w: 150, label: "Run API", sub: "validated · idempotent", type: "service", note: "Validates the request and binds it to an authority. Starting a run is idempotent." },
      { id: "exec", x: 410, y: 40, w: 160, label: "Executor", sub: "allow-list · budgets", type: "service", note: "Runs only allow-listed tools under budgets. An action with an uncertain outcome is rejected, never retried blindly." },
      { id: "mastra", x: 610, y: 40, w: 140, label: "Mastra loop", sub: "model + tools", type: "external", note: "Mastra supplies the model and tool loop. The harness owns everything around it." },
      { id: "events", x: 210, y: 190, w: 150, label: "Ordered events", sub: "to the frontend", type: "service", note: "Events are emitted in order so a client can reconnect and reduce to the same state." },
      { id: "journal", x: 410, y: 190, w: 180, label: "Append-only journal", sub: "PostgreSQL · lease-fenced", type: "store", note: "Every action is journaled. Checkpoints are fenced by lease so a stale worker cannot write after losing ownership." },
      { id: "gateway", x: 610, y: 190, w: 140, label: "Model gateway", sub: "provider-neutral", type: "external", note: "A provider-neutral gateway with an OpenRouter transport. Dispatches go through the journal." },
    ],
    edges: [
      { from: "client", to: "api", label: "start run" },
      { from: "api", to: "exec" },
      { from: "exec", to: "mastra" },
      { from: "exec", to: "journal", label: "append" },
      { from: "mastra", to: "gateway" },
      { from: "journal", to: "events" },
      { from: "events", to: "client", label: "SSE" },
    ],
    decisions: [
      ["Ownership by lease, fenced at write", "A worker that lost its lease cannot checkpoint, so two workers never both think they own a run."],
      ["Uncertain means stop", "If an action may or may not have happened, the run refuses it instead of guessing and duplicating a side effect."],
      ["Prove it by killing it", "10 recovery tests, worker-kill integration tests, a dump-and-restore drill and 100 deterministic evals."],
    ],
  },
  {
    id: "eval",
    name: "LLM Eval",
    kind: "Observability backend",
    summary: "Other LLM apps send traces; scoring happens off the request path so a slow judge never blocks them.",
    url: "https://github.com/AdityaKushwaha94/llm-eval-observability",
    nodes: [
      { id: "app", x: 10, y: 40, w: 150, label: "Your LLM app", sub: "sends traces", type: "client", note: "Posts a prompt, a response and metadata, and gets a 202 straight back." },
      { id: "api", x: 210, y: 40, w: 150, label: "FastAPI", sub: "POST /traces → 202", type: "service", note: "Persists the trace and enqueues scoring, then returns immediately." },
      { id: "queue", x: 410, y: 40, w: 150, label: "Redis queue", sub: "RQ", type: "store", note: "Decouples ingest from scoring." },
      { id: "worker", x: 610, y: 40, w: 140, label: "Worker", sub: "checks + judge", type: "worker", note: "Runs deterministic checks first, then an LLM judge, and writes scores back." },
      { id: "dash", x: 10, y: 190, w: 150, label: "Dashboard · CI", sub: "GET /apps/*", type: "client", note: "Trends, worst offenders and version-to-version comparison. CI can fail a build on a regression." },
      { id: "pg", x: 210, y: 190, w: 150, label: "PostgreSQL", sub: "traces + scores", type: "store", note: "Stores traces and scores that the query endpoints aggregate." },
      { id: "judge", x: 610, y: 190, w: 140, label: "LLM judge", sub: "Claude", type: "external", note: "A model grades responses. Without a key the pipeline still runs and records a neutral score with the error." },
    ],
    edges: [
      { from: "app", to: "api", label: "202" },
      { from: "api", to: "queue", label: "enqueue" },
      { from: "queue", to: "worker" },
      { from: "worker", to: "judge" },
      { from: "api", to: "pg" },
      { from: "worker", to: "pg", label: "scores" },
      { from: "dash", to: "pg", label: "query" },
    ],
    decisions: [
      ["Ingest never waits on a judge", "Scoring is queued, so latency and outages in the judge stay off the sender's path."],
      ["Cheap checks before the judge", "Deterministic checks run first; the LLM is reserved for what rules cannot decide."],
      ["Quality as a CI signal", "Version-to-version regression detection turns scores into a build gate."],
    ],
  },
];

// Guided walk-throughs for the "Trace a request" button: edge index into each system's edges.
export const flows = {
  provue: [
    { edge: 0, text: "A user sends a message in a chat or joins a game." },
    { edge: 1, text: "The API hands the turn to a Mastra agent. Stale queued turns are superseded, so only the latest message is answered." },
    { edge: 2, text: "A slow tool such as music generation is queued and finished by a worker, off the chat path." },
    { edge: 3, text: "Usage is accounted per turn: messages, tool calls and audio, against the user's credits." },
    { edge: 7, text: "Per-persona, per-user, per-day rollups feed 15+ retention and payment endpoints." },
  ],
  mettle: [
    { edge: 0, text: "A codebase is submitted for review within a defined scope." },
    { edge: 1, text: "The coverage matrix forces review of each surface against each vulnerability class: 171 cells on a 256-file codebase." },
    { edge: 6, text: "Before spending, the run reserves budget in integer nano-USD; unknown cost is recorded as unknown." },
    { edge: 2, text: "The agent calls governed scanners that run inside gVisor sandboxes with no raw network access." },
    { edge: 3, text: "Every action is appended to the journal. If the worker is killed, the run resumes from here." },
    { edge: 4, text: "The agent claims a finding. It cannot confirm it: a host-owned oracle must see evidence the target cannot forge." },
    { edge: 5, text: "Only confirmed findings are published to GitHub code scanning as SARIF." },
  ],
  pulseops: [
    { edge: 0, text: "A host agent posts a CPU, memory, disk and load sample using a one-time enrollment token." },
    { edge: 1, text: "The API validates it and stores it in a day partition, evaluating alert thresholds in the same transaction." },
    { edge: 2, text: "Short-lived dashboard caches and shared rate limits live in Redis, so every replica agrees." },
    { edge: 3, text: "An alert change is published through Redis Pub/Sub and reaches every open dashboard over SSE." },
    { edge: 4, text: "Separately, the retention worker removes expired partitions." },
  ],
  ghidorah: [
    { edge: 0, text: "A client starts a run. The request is validated and bound to an authority, and starting is idempotent." },
    { edge: 1, text: "The executor admits only allow-listed tools and enforces budgets." },
    { edge: 2, text: "Mastra runs the model and tool loop for the run." },
    { edge: 3, text: "Each action is appended to the journal, with checkpoints fenced by lease." },
    { edge: 5, text: "Journal entries become ordered events." },
    { edge: 6, text: "The client reduces the event stream over SSE to rebuild the run's state, even after a reconnect." },
  ],
  eval: [
    { edge: 0, text: "An app posts a trace: a prompt, a response and metadata." },
    { edge: 1, text: "The API stores it and enqueues scoring, then returns 202 straight away." },
    { edge: 2, text: "A worker picks the job up off the request path." },
    { edge: 3, text: "Deterministic checks run first, then an LLM judge grades the response." },
    { edge: 5, text: "Scores are written back next to the trace." },
    { edge: 6, text: "A dashboard or CI job queries trends and version-to-version regressions." },
  ],
};
