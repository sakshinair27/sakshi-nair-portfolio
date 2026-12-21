export const ROLES = ["Software Engineer", "AI Engineer", "Backend Engineer", "ML Engineer"];

export const HERO = {
  badge: "Available Now · Graduating May 2026 · OPT with STEM Extension",
  headline: "I engineer AI systems that hold up in production.",
  highlight: "hold up in production",
  sub: "I ship AI systems, not notebooks — real-time inference, evaluated RAG, infra that holds under load.",
};

export const STATS = [
  { value: "280", suffix: "ms", label: "p95 time-to-first-token across 10,000+ real-user conversations (Heartland)" },
  { value: "230", suffix: " RPS", label: "sustained at 0% failure under a 148-user load test (Churn MLOps on EKS)" },
  { value: "+28", suffix: " pts", label: "churn-recall improvement (51% → 79%) from a 6-run MLflow model selection sweep" },
  { value: "93", suffix: "%", label: "Precision@5 across 2,000 queries from a RAG pipeline I built on Azure AI Search" },
];

export const EDUCATION = [
  { school: "Indiana University Bloomington", degree: "M.S. Data Science, GPA 3.9/4.0", dates: "Aug 2024 — May 2026" },
  { school: "Symbiosis International University, India", degree: "M.S. Applied Statistics", dates: "Aug 2022 — May 2024" },
  { school: "Osmania University, India", degree: "B.S. Computer Science", dates: "Jun 2019 — Jun 2022" },
];

export const ABOUT = {
  lead: "I'm an engineer first — I build the backend, infrastructure, and model layers that let AI systems survive contact with real users.",
  body: [
    "That's meant writing a real-time inference service in Go that holds 280ms p95 latency across thousands of live conversations, fine-tuning and shipping an 8B-parameter model with QLoRA and DPO, building a RAG pipeline that gates its own output against groundedness checks, and diagnosing a silent Kubernetes networking bug under load until a production platform held 230 requests per second at zero failure.",
    "M.S. in Data Science, Indiana University (GPA 3.9/4.0, graduating May 2026), after an M.S. in Applied Statistics and a B.S. in Computer Science. Based in Houston, TX.",
  ],
};

export const EXPERIENCE = [
  {
    title: "AI Consultant",
    org: "Heartland Community Network",
    location: "Houston, TX",
    dates: "Jun 2026 — Present",
    bullets: [
      "Reached 280ms p95 time-to-first-token latency across 10,000+ real-user conversation events by developing a real-time AI coaching platform in Go, Python, and AWS that integrates LLM inference and streaming services.",
      "Improved domain-specific response quality from 78% to 91% across a 500-prompt evaluation set by fine-tuning Llama 3.1 8B with PyTorch, QLoRA, and DPO on 25,000 preference pairs, freezing 99%+ of parameters.",
      "Achieved 93% Precision@5 across 2,000 evaluation queries and cut unsupported responses 35% by building an Azure AI Search and Azure OpenAI RAG pipeline with groundedness checks and PII filtering.",
    ],
  },
  {
    title: "Software Engineer",
    org: "Indiana University — O'Neill School",
    location: "Bloomington, IN",
    dates: "Jan 2026 — May 2026",
    bullets: [
      "Enabled per-lake coverage analysis across 3,277 installations in 36 countries by reconciling ~250 Excel records and resolving 40 mismatched keys with SQL joins and a GeoPandas schema.",
      "Raised trust in AI-labeled data (88–96% agreement on 252 arrays; 91.5% of install dates within six months) by validating against blind expert review and publishing confidence flags.",
      "Opened on-demand chlorophyll and temperature monitoring to 2,545 waterbodies, 71% too small for global lake databases, by deploying a public React/Leaflet and Node/Express site for 30+ users with a 10-author research team.",
    ],
  },
  {
    title: "Business Analyst",
    org: "Indiana University — Kelley School",
    location: "Bloomington, IN",
    dates: "Apr 2025 — May 2026",
    bullets: [
      "Protected an estimated $10K/month in margin by running A/B pricing tests across product segments, using Python with Welch's t-test and Cohen's d gating, and stakeholders adopted the winning variant.",
      "Cut false positives 5 to 0 with full recall on 6 incidents across 5,000+ daily Redshift transactions by retuning ARIMA alert thresholds (Python, Lambda), and cut nightly Glue load runtime 57% (42 to 18 min) with incremental loads.",
    ],
  },
];

export const SKILLS = [
  { group: "ML / AI", items: ["PyTorch", "Scikit-learn", "Hugging Face Transformers", "Llama 3.1", "LoRA / QLoRA", "DPO", "Prompt Engineering"] },
  { group: "LLM / GenAI", items: ["LangChain", "LangGraph", "OpenAI API", "Claude API", "RAG", "Embeddings", "Multi-Agent Systems", "MCP"] },
  { group: "Languages", items: ["Python", "Go", "Java", "JavaScript", "TypeScript", "SQL", "PL/pgSQL"] },
  { group: "Cloud", items: ["AWS EKS", "AWS Redshift", "AWS Lambda", "AWS Glue", "Azure OpenAI", "Azure AI Search"] },
  { group: "Backend & Data", items: ["FastAPI", "Node.js / Express", "React / TypeScript", "PostgreSQL / pgvector", "REST APIs", "pytest"] },
  { group: "MLOps", items: ["Docker", "Kubernetes", "MLflow", "Prometheus / Grafana", "Langfuse", "GitHub Actions"] },
];

export const PROJECTS = [
  {
    name: "Juno — Memory-Augmented Assistant",
    tag: "LLM Systems",
    description:
      "A voice + chat personal assistant with long-term memory. An LLM-judged fact reconciliation layer over pgvector raised conflict-resolution accuracy from 0% to 90% on held-out cases, and a memory-poisoning screen blocked 14/14 injected facts with zero false positives. Streaming replies and a faster router cut median time to first words 52% (3.59s → 1.71s), and an MCP server lets other agents use the same screened memory.",
    skills: ["LangGraph", "pgvector", "RAG", "MCP", "Langfuse"],
    link: "https://github.com/sakshinair27/juno-memory-assistant",
    demo: "https://sakshinair27.github.io/juno-memory-assistant/",
  },
  {
    name: "MarketPulse AI",
    tag: "Multi-Agent Systems",
    description:
      "An autonomous multi-agent competitive-intelligence pipeline that researches and cross-verifies competitor claims across 2+ sources for $0.0048 per run, using LangGraph, GPT-4o, and GitHub Actions. A fine-tuned DistilBERT + LoRA adapter adds an independent verification signal at 57.5% accuracy (0.576 F1) — roughly 1.75x a random baseline.",
    skills: ["LangGraph", "GPT-4o", "DistilBERT", "LoRA"],
    link: "https://github.com/sakshinair27",
  },
  {
    name: "Churn Prediction MLOps Platform",
    tag: "MLOps / Infra",
    description:
      "A churn model shipped to production on AWS EKS (Fargate). Diagnosed a silent load-balancer target-registration bug under load and fixed it by routing an NLB to pod IPs via the AWS Load Balancer Controller, sustaining 230 RPS at 0% failure under a 148-user load test. Selecting on F1 over ROC-AUC across a 6-run MLflow sweep raised recall 28 points (51% → 79%).",
    skills: ["AWS EKS", "Kubernetes", "MLflow", "PyTorch"],
    link: "https://github.com/sakshinair27",
  },
];

export const CONTACT = {
  email: "sakshinair086@gmail.com",
  github: "github.com/sakshinair27",
  linkedin: "linkedin.com/in/sakshinair27",
  cta: "Let's talk",
};
