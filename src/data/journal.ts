export interface JournalArticle {
  slug: string;
  title: string;
  status: "published" | "planned";
  date: string;
  readTime: string;
  tags: string[];
  summary: string;
  relatedProjectSlug?: string;
  relatedProjectName?: string;
  diagramSteps?: { stage: string; detail: string }[];
  sections?: {
    context: string;
    problem: string;
    investigation: string;
    implementation: string;
    technicalDecisions: string;
    results: string;
    limitations: string;
    learned: string;
  };
}

export const journalArticles: JournalArticle[] = [
  {
    slug: "how-i-designed-contextos",
    title: "How I Designed ContextOS: A Local-First AI Memory Runtime",
    status: "published",
    date: "Oct 2026",
    readTime: "7 min read",
    tags: ["ContextOS", "Python", "SQLite", "Hybrid Retrieval", "MCP"],
    summary:
      "Architecting a single-machine memory daemon with privacy filtering, temporal conflict resolution, BM25 + dense RRF retrieval, and a knapsack context compiler.",
    relatedProjectSlug: "contextos",
    relatedProjectName: "ContextOS Case Study",
    diagramSteps: [
      { stage: "01. Ingestion", detail: "CLI / FastAPI / STDIO MCP receives activity" },
      { stage: "02. Privacy Boundary", detail: "PatternSecretScanner quarantines secrets" },
      { stage: "03. Temporal Service", detail: "Slot-key supersession resolves stale facts" },
      { stage: "04. SQLite (v7 WAL)", detail: "Durable memories, relations & provenance" },
      { stage: "05. Hybrid RRF", detail: "BM25 + dense embeddings fused via RRF" },
      { stage: "06. Context Compiler", detail: "Knapsack budget selection + evidence" },
    ],
    sections: {
      context:
        "I was building ContextOS (`contextos-memory-runtime`) to act as a local-first, model-independent memory layer across CLI workflows, a FastAPI loopback daemon, and an optional STDIO MCP server. Rather than wrapping another chat UI, the goal was a durable runtime backed by SQLite.",
      problem:
        "Passing raw conversation transcripts to models wastes tokens and repeatedly resurfaces outdated facts (such as a changed preference or superseded configuration). At the same time, storing sensitive activity without scanning risks persisting credentials inside local retrieval indexes.",
      investigation:
        "I compared full-history injection, vector-only lookup, hybrid lexical+dense retrieval, and graph-augmented retrieval across synthetic 100-memory and 1,000-memory evaluation corpora (`contextos.benchmarks.final`). I also tested local deterministic hashed embeddings versus optional SentenceTransformer weights.",
      implementation:
        "I structured `wire_services()` to compose an ingestion pipeline (`PatternSecretScanner` -> candidate extractor -> `TemporalMemoryService.accept()`), SQLite Schema v7 in WAL mode, rebuildable BM25 and dense vector indexes merged with Reciprocal Rank Fusion (RRF), a token-budget knapsack optimizer, and a provenance-emitting Context Compiler.",
      technicalDecisions:
        "1) Keep graph-assisted retrieval opt-in rather than default because benchmarks showed a recall/latency drop (`0.950 -> 0.600` Recall@5 at 100 records, `20.8ms -> 72.7ms`). 2) Separate local preflight token accounting (`APPROXIMATED` or `cl100k_base`) from provider-reported billing usage. 3) Keep deterministic offline defaults so `pip install contextos-memory-runtime` works without downloading large embedding models.",
      results:
        "The RC4 prerelease reached 813 passing tests. On synthetic 100-memory and 1,000-memory benchmarks, ContextOS final achieved 0.800 MRR and reduced compiled context body tokens by 69.59% (2,854 to 868) and 77.46% (2,884 to 650), with zero stale facts leaking into current-scope answers.",
      limitations:
        "Synthetic benchmarks measure retrieval ranking and compiled body size—not end-to-end LLM answer correctness. Cloud adapters (OpenAI, Anthropic, Gemini) are protocol-contract tested with mocked HTTP while live validation is documented only for local Ollama.",
      learned:
        "Keeping explainability (`contextos inspect`) decoupled from model dispatch made debugging retrieval far easier, and separating measured evidence from unverified provider claims kept the architecture honest.",
    },
  },
  {
    slug: "designing-an-ai-agent-security-gateway",
    title: "Designing an AI Agent Security Gateway with Deterministic Policy Supremacy",
    status: "published",
    date: "Oct 2026",
    readTime: "6 min read",
    tags: ["AgentShield", "Security", "Express", "PostgreSQL", "Zero Trust"],
    summary:
      "Why prompt-level guardrails are insufficient for tool-calling agents and how AgentShield isolates advisory LLM scanning from deterministic enforcement.",
    relatedProjectSlug: "agentshield",
    relatedProjectName: "AgentShield Case Study",
    diagramSteps: [
      { stage: "01. Agent Request", detail: "Bearer key + tool name + JSON payload" },
      { stage: "02. Gateway Filter", detail: "Tenant isolation, schema & rate checks" },
      { stage: "03. Deterministic Policy", detail: "Hard capability rules (authoritative)" },
      { stage: "04. Risk + Gemini Scan", detail: "0–100 score + advisory injection scan" },
      { stage: "05. Decision Router", detail: "ALLOW / APPROVAL_REQUIRED (300s) / BLOCK" },
      { stage: "06. Redacted Audit", detail: "Regex sanitizer -> Postgres + SSE stream" },
    ],
    sections: {
      context:
        "While prototyping AgentShield, I wanted a control plane capable of governing autonomous AI agent tool invocations (database queries, external emails, git operations) before any side effect could execute.",
      problem:
        "If an LLM evaluates its own safety or executes tools directly from the client/agent loop, a prompt injection or model timeout can bypass guardrails. Furthermore, human-in-the-loop approvals are vulnerable to replay attacks if approval tokens are reusable or unbounded.",
      investigation:
        "I studied zero-trust proxy patterns and separated the gateway into two distinct layers: a fast deterministic Policy & Risk Engine backed by PostgreSQL/Prisma, and an optional advisory threat scanner powered by Gemini Flash.",
      implementation:
        "Built a 7-stage server-side evaluation pipeline (`POST /api/v1/actions/execute`): Identity & Tenant check -> Rate Limit & Schema check -> Deterministic Policy Engine -> Risk Score + Gemini Advisory Scan -> Decision Router (`ALLOW`, `APPROVAL_REQUIRED`, `BLOCK`) -> 300s Single-Use Human Approval Queue -> Redaction Sanitizer & Audit Logger.",
      technicalDecisions:
        "1) Default-deny posture for unknown agents, tools, or unmatched rules. 2) Deterministic policy rules strictly overrule advisory LLM outputs—even if Gemini says 'clean', a hard block rule wins; if Gemini is offline, the gateway degrades safely to deterministic rules instead of failing open. 3) Approval tokens (`tok_live_...`) expire after 300 seconds and invalidate atomically on first use.",
      results:
        "Successfully demonstrated end-to-end policy interception, live SSE telemetry streaming, countdown-enforced approval workflows, and regex PII/secret redaction (`[REDACTED_SECRET]`) across simulated backend tools.",
      limitations:
        "AgentShield is a development prototype whose downstream tool executor targets safe local mock tools rather than live enterprise SaaS APIs.",
      learned:
        "Never place security enforcement in frontend state or trust an LLM as the final gatekeeper; treat LLMs strictly as advisory risk signals beneath deterministic server rules.",
    },
  },
  {
    slug: "what-i-learned-from-my-cybersecurity-internship",
    title: "What I Learned From My Cybersecurity Internship at VSecure Networks",
    status: "published",
    date: "Jan 2026",
    readTime: "5 min read",
    tags: ["Cybersecurity", "Zabbix", "Seceon", "NOC", "SOC"],
    summary:
      "Connecting networking fundamentals, Zabbix NOC infrastructure alerting, and Seceon SOC log correlation during a one-month internship in Coimbatore.",
    relatedProjectSlug: "agentshield",
    relatedProjectName: "See Security Principles Applied in AgentShield",
    diagramSteps: [
      { stage: "01. Telemetry Sources", detail: "Servers, switches, firewalls & endpoints" },
      { stage: "02. Zabbix (NOC)", detail: "CPU/RAM/interface items & threshold triggers" },
      { stage: "03. Seceon (SOC)", detail: "SIEM log aggregation & event correlation" },
      { stage: "04. Joint Triage", detail: "Distinguish hardware load vs DDoS / brute force" },
      { stage: "05. IR Lifecycle", detail: "NIST Prep -> Detect -> Contain -> Recover" },
    ],
    sections: {
      context:
        "From 26 December 2025 to 25 January 2026, I completed a cybersecurity internship at VSecure Networks in Coimbatore (`VSN/HRD/CERT/JAN/2026`), bridging classroom networking theory with practical NOC and SOC workflows.",
      problem:
        "As a developer, it is easy to view availability monitoring and security monitoring as unrelated tasks—until a spike in traffic or repeated login failures forces infrastructure and security teams to determine whether an outage is hardware saturation or an active attack.",
      investigation:
        "During the training, I mapped the OSI/TCP-IP layers to common attack surfaces and studied how structured frameworks—NIST CSF (Identify, Protect, Detect, Respond, Recover), ISO 27001, and MITRE ATT&CK—translate into daily monitoring dashboards.",
      implementation:
        "Worked hands-on in virtualized Kali Linux and VMware Workstation labs, configured host items, threshold triggers, and alert views in Zabbix for NOC monitoring, and observed how Seceon aggregates firewall/server logs to correlate brute-force attempts and anomalous events.",
      technicalDecisions:
        "Focused on documenting exact operational boundaries: separating availability telemetry (CPU, RAM, disk, interface up/down in Zabbix) from security event correlation (failed logins, threat intelligence indicators in Seceon) and following the six-stage Incident Response lifecycle.",
      results:
        "Completed all internship lab modules and documentation, directly influencing how I later structured immutable audit logging, redaction, and fail-closed gateway rules in AgentShield.",
      limitations:
        "This was a one-month guided internship centered on foundational security training, Zabbix lab setup, and SOC workflow observation—not independent production penetration testing.",
      learned:
        "Effective security starts with accurate visibility: clean log boundaries, sensible alert thresholds, and disciplined incident triage matter just as much as defensive code.",
    },
  },
  {
    slug: "building-a-local-first-ai-memory-runtime",
    title: "Building a Local-First AI Memory Runtime",
    status: "planned",
    date: "Planned",
    readTime: "Drafting",
    tags: ["ContextOS", "SQLite", "Daemon Lifecycle"],
    summary:
      "Planned deep dive into OS lifecycle locking (`msvcrt`/`flock`), loopback PID ownership verification, and WAL-mode SQLite schema design.",
    relatedProjectSlug: "contextos",
    relatedProjectName: "ContextOS",
  },
  {
    slug: "understanding-hybrid-retrieval",
    title: "Understanding Hybrid Retrieval: BM25, Dense Embeddings, and RRF",
    status: "planned",
    date: "Planned",
    readTime: "Drafting",
    tags: ["RAG", "BM25", "RRF", "Retrieval"],
    summary:
      "Planned engineering note on why lexical matching catches exact identifiers that embeddings miss, and how RRF merges ranked lists.",
    relatedProjectSlug: "contextos",
    relatedProjectName: "ContextOS",
  },
  {
    slug: "handling-payment-retries-in-a-marketplace-prototype",
    title: "Handling Payment Retries and Webhook Races in a Marketplace Prototype",
    status: "planned",
    date: "Planned",
    readTime: "Drafting",
    tags: ["Giggle Gallery", "PostgreSQL", "Razorpay", "Idempotency"],
    summary:
      "Planned note on how Giggle Gallery unifies browser signature callbacks and raw-body Razorpay webhooks behind one row-locked PostgreSQL finalizer.",
    relatedProjectSlug: "giggle-gallery",
    relatedProjectName: "Giggle Gallery",
  },
];
