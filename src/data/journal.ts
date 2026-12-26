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
  codeSnippet?: {
    filename: string;
    language: string;
    code: string;
  };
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
    title: "Designing Local-First AI Memory in ContextOS",
    status: "published",
    date: "Oct 2026",
    readTime: "7 min read",
    tags: ["ContextOS", "Python", "SQLite", "MCP", "Privacy"],
    summary:
      "Architecting a single-machine memory daemon with PatternSecretScanner, temporal slot resolution, SQLite WAL storage, and bounded context compilation.",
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
    codeSnippet: {
      filename: "contextos/write_pipeline.py (conceptual flow)",
      language: "python",
      code: `# Every memory candidate passes privacy & temporal gates before persistence
scan_result = secret_scanner.scan(candidate_text)
if scan_result.policy_action == "REJECT":
    raise PrivacyBoundaryError("Credential-shaped content blocked")

# Resolve same-subject/property peers so stale facts exit default scope
temporal_service.accept(
    slot_key=candidate.slot_key,
    value=candidate.value,
    provenance_event_id=event.id,
)`,
    },
    sections: {
      context:
        "I built ContextOS (`contextos-memory-runtime`) as a local-first, model-independent memory daemon exposing a CLI, FastAPI loopback API, and optional STDIO MCP server backed by SQLite.",
      problem:
        "Passing raw conversation histories to LLMs wastes context tokens and re-injects stale or contradictory facts. Storing unvetted text also risks persisting API keys inside local indexes.",
      investigation:
        "Evaluated full-history injection, vector-only retrieval, hybrid BM25 + dense retrieval, and graph-augmented retrieval across 100-memory and 1,000-memory synthetic corpora (`contextos.benchmarks.final`).",
      implementation:
        "Structured `wire_services()` to compose `PatternSecretScanner`, `TemporalMemoryService.accept()`, SQLite Schema v7 (WAL), rebuildable BM25 and dense indexes, a knapsack optimizer, and a provenance-emitting Context Compiler.",
      technicalDecisions:
        "Kept graph-assisted retrieval opt-in because benchmarks showed a recall/latency drop (`0.950 -> 0.600` Recall@5 at 100 records). Kept deterministic hashed embeddings as the offline default so core installation needs zero model downloads.",
      results:
        "The RC4 prerelease documented 813 passing tests and 0 Critical/High/Medium findings in its security review. Synthetic 100/1,000-record runs recorded 0.800 MRR and 69.59% / 77.46% reduction in compiled body tokens.",
      limitations:
        "Synthetic benchmarks measure retrieval ranking and payload size—not LLM answer correctness. Cloud adapters (OpenAI, Anthropic, Gemini) are protocol-contract tested with mocks; live validation covers local Ollama.",
      learned:
        "Decoupling `contextos inspect` explainability from provider dispatch made debugging retrieval transparent and kept measured evidence distinct from unverified claims.",
    },
  },
  {
    slug: "understanding-hybrid-retrieval",
    title: "Hybrid Retrieval Systems: BM25, Dense Embeddings, and RRF",
    status: "published",
    date: "Oct 2026",
    readTime: "6 min read",
    tags: ["ContextOS", "BM25", "RRF", "Retrieval", "RAG"],
    summary:
      "Why lexical matching catches exact identifiers that embeddings blur, and how Reciprocal Rank Fusion merges both without brittle score scaling.",
    relatedProjectSlug: "contextos",
    relatedProjectName: "ContextOS Case Study",
    diagramSteps: [
      { stage: "01. Query Tokens", detail: "Tokenize exact codes, symbols & phrases" },
      { stage: "02. BM25 Index", detail: "Exact term frequency + IDF lexical ranking" },
      { stage: "03. Dense Vectors", detail: "Cosine similarity on semantic embeddings" },
      { stage: "04. RRF Merge", detail: "1 / (k + rank) fuses heterogeneous scales" },
      { stage: "05. Knapsack Select", detail: "Pack top unique facts inside token limit" },
    ],
    codeSnippet: {
      filename: "hybrid_rrf.py (Reciprocal Rank Fusion pattern)",
      language: "python",
      code: `def reciprocal_rank_fusion(ranked_lists: list[list[str]], k: int = 60) -> list[tuple[str, float]]:
    scores: dict[str, float] = {}
    for ranked in ranked_lists:
        for rank, doc_id in enumerate(ranked, start=1):
            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    return sorted(scores.items(), key=lambda item: item[1], reverse=True)`,
    },
    sections: {
      context:
        "While benchmarking ContextOS retrieval on developer queries containing exact CLI flags, file names, and preference paraphrases, single-strategy vector lookup missed exact token matches.",
      problem:
        "Dense embeddings compress text into fixed vectors, which captures synonyms well but frequently blurs rare identifiers, error codes, and negated constraints. Meanwhile, BM25 alone misses conceptually similar wording.",
      investigation:
        "Compared Vector-only against Hybrid (`BM25 + Dense`) on 100 and 1,000 synthetic memories in `contextos.benchmarks.final`.",
      implementation:
        "Built synchronized in-memory BM25 and dense vector indexes from SQLite memory fingerprints and combined both ranked candidate lists via Reciprocal Rank Fusion (`1 / (k + rank)`).",
      technicalDecisions:
        "Used rank-based fusion (RRF) instead of normalizing raw unbounded BM25 scores against cosine similarities, avoiding fragile per-corpus weight tuning.",
      results:
        "At 1,000 synthetic memories, Hybrid achieved `0.900` Recall@5 and `0.783` MRR versus `0.600` Recall@5 and `0.646` MRR for Vector-only (at ~196 ms vs ~194 ms mean latency).",
      limitations:
        "Core offline defaults use deterministic hashed embeddings rather than neural transformers; neural SentenceTransformer quality is optional via `[embeddings]`.",
      learned:
        "Measure retrieval strategies side-by-side on realistic failure cases (negations, stale records, rare IDs) before assuming neural embeddings alone solve lookup.",
    },
  },
  {
    slug: "designing-an-ai-agent-security-gateway",
    title: "Building an AI Agent Security Gateway with Deterministic Policy Supremacy",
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
      { stage: "05. Decision Router", detail: "ALLOW / APPROVAL_REQUIRED / BLOCK" },
      { stage: "06. Redacted Audit", detail: "Pattern-based redaction -> Postgres + SSE" },
    ],
    codeSnippet: {
      filename: "agentshield/decision-router.ts (authoritative rule pattern)",
      language: "typescript",
      code: `// Deterministic policy rules strictly overrule advisory LLM checks
if (!registry.has(toolName) || policyResult === "DENY") {
  return { decision: "BLOCK", reason: "DETERMINISTIC_POLICY_DENY" };
}
if (policyResult === "REQUIRES_HUMAN" || riskScore >= CRITICAL_THRESHOLD) {
  const token = issueApprovalToken({ singleUse: true });
  return { decision: "APPROVAL_REQUIRED", tokenId: token.id };
}`,
    },
    sections: {
      context:
        "While prototyping AgentShield, I wanted a server-side control plane governing autonomous agent tool calls before any database, email, or code side effect could occur.",
      problem:
        "Prompt-only safety checks are probabilistic and vulnerable to indirect prompt injection. Furthermore, human approval flows break if approval tokens can be replayed or outlive their window.",
      investigation:
        "Separated the gateway into a fast deterministic Policy & Risk Engine backed by PostgreSQL/Prisma and an isolated advisory threat scanner using Gemini Flash.",
      implementation:
        "Implemented a 7-stage server-side evaluation pipeline outputting `ALLOW`, `APPROVAL_REQUIRED` (using a single-use approval window token such as `demo_approval_token_XXXX`), or `BLOCK`, followed by pattern-based redaction, with known limits (e.g., unstructured natural-language PII or encoded/split secrets can evade static matchers), before PostgreSQL audit writes.",
      technicalDecisions:
        "Enforced default-deny for unknown tools/agents, kept zero security logic in the React frontend, and ensured Gemini API timeouts degrade safely to deterministic rules rather than failing open.",
      results:
        "Demonstrated end-to-end tool interception, live SSE telemetry, single-use approval window invalidation (`409` on replay), and pattern-based audit redaction across simulated mock tools.",
      limitations:
        "Development prototype using simulated mock tools rather than live enterprise SaaS integrations.",
      learned:
        "Never delegate final authorization to an LLM; treat model scanners strictly as risk telemetry beneath deterministic server-side rules.",
    },
  },
  {
    slug: "engineering-marketplace-workflows",
    title: "Engineering Marketplace Workflows: Row Locks & Idempotent Checkout",
    status: "published",
    date: "Sep 2026",
    readTime: "6 min read",
    tags: ["Giggle Gallery", "Next.js", "PostgreSQL", "Drizzle", "Razorpay"],
    summary:
      "How Giggle Gallery separates buyer/seller/admin roles, locks inventory rows during checkout, and deduplicates browser callbacks and Razorpay webhooks.",
    relatedProjectSlug: "giggle-gallery",
    relatedProjectName: "Giggle Gallery Case Study",
    diagramSteps: [
      { stage: "01. Catalog Boundary", detail: "Public queries filter strictly to PUBLISHED" },
      { stage: "02. Upload Intent", detail: "Server UUID token scopes seller Blob path" },
      { stage: "03. Paise Checkout", detail: "Server reloads authoritative DB prices" },
      { stage: "04. Dual Completion", detail: "Signed browser callback OR raw webhook" },
      { stage: "05. Locked Finalizer", detail: "Atomic stock decrement or conflict refund" },
    ],
    codeSnippet: {
      filename: "giggle-gallery/payment-finalizer.ts (conceptual invariant)",
      language: "typescript",
      code: `// Browser callback and raw-body Razorpay webhook converge on one locked finalizer
await db.transaction(async (tx) => {
  const [payment] = await tx.select().from(payments).where(eq(payments.id, paymentId)).for("update");
  if (payment.status === "CONFIRMED") return payment; // Idempotent return

  const updated = await tx
    .update(artworks)
    .set({ stock: sql\`\${artworks.stock} - \${qty}\` })
    .where(and(eq(artworks.id, artworkId), eq(artworks.status, "PUBLISHED"), gte(artworks.stock, qty)))
    .returning();
  if (updated.length === 0) return markConflictRefund(tx, payment);
});`,
    },
    sections: {
      context:
        "Giggle Gallery needed to evolve from a visual art discovery interface into a server-verified marketplace supporting buyers, approved sellers, admins, and single-edition auctions.",
      problem:
        "Simultaneous checkout clicks or duplicate webhook retries can double-decrement limited artwork stock, while trusting browser price/total payloads opens trivial tampering.",
      investigation:
        "Mapped every trust boundary across auth sessions, Vercel Blob upload tokens, Razorpay test-mode orders, and seller fulfillment state transitions.",
      implementation:
        "Recalculated order totals exclusively on the server in integer paise, scoped Blob uploads via short-lived UUID intents, and routed both browser signature verification and raw-body webhooks into one row-locked PostgreSQL finalizer.",
      technicalDecisions:
        "Kept order fulfillment transitions blocked on mixed-seller orders rather than partially mutating another seller's line item, and kept auction polling visible-tab only with server clocks authoritative.",
      results:
        "Verified pricing, webhook deduplication, inventory conflict refunds, and role authorization in Vitest unit suites and deployed to Vercel in Razorpay test mode.",
      limitations:
        "Payments remain in Razorpay test mode; production ₹1 merchant verification is an explicit deferred human gate.",
      learned:
        "Treating idempotency and least-privilege queries as foundational schema invariants prevents entire classes of race-condition bugs.",
    },
  },
  {
    slug: "android-campus-application-architecture",
    title: "Android Campus Architecture with Custom Claims & StateFlow",
    status: "published",
    date: "Oct 2026",
    readTime: "5 min read",
    tags: ["Civora", "Kotlin", "Jetpack Compose", "Firebase", "Android"],
    summary:
      "Designing a 7-role native Kotlin campus platform where Firestore security rules block direct client writes and Cloud Functions enforce invariants.",
    relatedProjectSlug: "civora",
    relatedProjectName: "Civora Case Study",
    diagramSteps: [
      { stage: "01. Auth Claims", detail: "Server-issued custom claims select role workspace" },
      { stage: "02. StateFlow VM", detail: "CampusGateway interface hydrates Compose UI" },
      { stage: "03. Rules Boundary", detail: "firestore.rules denies direct order/ticket writes" },
      { stage: "04. Cloud Functions", detail: "Transactional Node 22 pricing & QR check-in" },
    ],
    codeSnippet: {
      filename: "civora/CampusGateway.kt (architectural boundary)",
      language: "kotlin",
      code: `// ViewModels depend on CampusGateway rather than raw Firestore singletons
interface CampusGateway {
    fun observeTodayOverview(cohort: CohortKey): Flow<TodayOverviewState>
    suspend fun placeCanteenOrder(canteenId: String, items: List<CartLine>, requestId: String): Result<OrderToken>
    suspend fun registerForEvent(eventId: String): Result<QrTicket>
}`,
    },
    sections: {
      context:
        "Civora brings student timetables, date overrides, notices, event QR passes, canteen ordering, mess eligibility, and bus tracking into one Android Compose app.",
      problem:
        "Supporting 7 distinct campus roles creates high risk of privilege escalation or tampered food/event writes if authorization relies on client profile fields.",
      investigation:
        "Evaluated Clean Architecture multi-module boilerplate versus a lean repository/ViewModel architecture behind a `CampusGateway` test interface.",
      implementation:
        "Used Firebase Auth custom claims for workspace routing, kept ViewModel state immutable via `StateFlow`, denied direct workflow writes in `firestore.rules`, and placed pricing/capacity mutations inside Node 22 Cloud Functions.",
      technicalDecisions:
        "Chose a compact repository/ViewModel design over heavy Clean Architecture modules so feature iteration stayed fast while ViewModels remained unit-testable via `CampusGateway`.",
      results:
        "Verified Student, Vendor, Faculty, Maintenance, and Admin screens across API 35 Android emulator walkthroughs.",
      limitations:
        "Live Firestore API remains disabled; institutional endorsement and Play Store release signing are not claimed.",
      learned:
        "Putting `CampusGateway` between ViewModels and Firebase makes UI state and error-retry paths vastly easier to test without live network calls.",
    },
  },
  {
    slug: "what-i-learned-from-my-cybersecurity-internship",
    title: "Learning From Cybersecurity Monitoring: Zabbix NOC & Seceon SOC",
    status: "published",
    date: "Jan 2026",
    readTime: "5 min read",
    tags: ["Cybersecurity", "Zabbix", "Seceon", "NOC", "SOC"],
    summary:
      "Connecting networking fundamentals, Zabbix NOC infrastructure alerting, and Seceon SOC log correlation during a one-month internship at VSecure Networks.",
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
        "From 26 December 2025 to 25 January 2026, I completed a Cybersecurity Internship (Training) at VSecure Networks in Coimbatore.",
      problem:
        "Developers often treat infrastructure availability and security monitoring as separate silos—until sudden traffic spikes or repeated failed logins require joint NOC and SOC triage.",
      investigation:
        "Mapped OSI and TCP/IP layers to common attack vectors and studied how NIST CSF, ISO 27001, and MITRE ATT&CK translate into operational workflows.",
      implementation:
        "Worked in virtualized Kali Linux and VMware Workstation labs, configured Zabbix hosts, items, triggers, and alerts, and observed Seceon SIEM log collection and brute-force correlation.",
      technicalDecisions:
        "Separated availability metrics (CPU, RAM, disk, link status in Zabbix) from security event correlation (auth failures, threat indicators in Seceon) along the 6-stage Incident Response lifecycle.",
      results:
        "Completed all guided training exercises and documentation, shaping how I later structured immutable audit logs and fail-closed checks in AgentShield.",
      limitations:
        "One-month guided training internship and lab exposure—not independent enterprise penetration testing or production SOC employment.",
      learned:
        "Reliable security engineering depends on clean visibility: structured logs, realistic alert thresholds, and disciplined incident response.",
    },
  },
  {
    slug: "agricultural-procurement-workflow",
    title: "Agricultural Procurement Workflow & Bilingual Accessibility (KISH)",
    status: "planned",
    date: "Planned",
    readTime: "Drafting",
    tags: ["KISH", "React", "TypeScript", "Bilingual UX"],
    summary:
      "Planned engineering note on modeling Tamil/English procurement state transitions from slot booking through weighbridge grading.",
    relatedProjectSlug: "kish",
    relatedProjectName: "KISH Case Study",
  },
  {
    slug: "practical-software-engineering-decisions",
    title: "Practical Software Engineering Decisions Across 11 Student Builds",
    status: "planned",
    date: "Planned",
    readTime: "Drafting",
    tags: ["Architecture", "Trade-Offs", "Engineering"],
    summary:
      "Planned retrospective on choosing boring, reliable primitives—SQLite WAL, integer paise, server claims, and explicit scope limits.",
    relatedProjectSlug: "contextos",
    relatedProjectName: "ContextOS Case Study",
  },
];
