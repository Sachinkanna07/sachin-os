export type InterviewMode =
  | "PROJECT_GRILL"
  | "SOFTWARE_ENGINEERING"
  | "AI_ENGINEERING"
  | "BACKEND_ENGINEERING"
  | "CYBERSECURITY"
  | "RESUME_CROSS_EXAMINATION"
  | "MOCK_PLACEMENT_INTERVIEW";

export type DifficultyLevel = "Beginner" | "Intermediate" | "Advanced" | "Expert";

export interface ConceptRule {
  label: string;
  keywords: string[];
}

export interface MisconceptionRule {
  pattern: RegExp;
  correction: string;
}

export interface GrillQuestion {
  id: string;
  mode: InterviewMode;
  difficulty: DifficultyLevel;
  topic: string;
  projectSlug?: string;
  prompt: string;
  contextHint: string;
  requiredConcepts: ConceptRule[];
  misconceptions: MisconceptionRule[];
  idealExplanation: string;
  followUpPrompt: string;
  studyConcepts: string[];
}

export interface PublicGrillQuestion {
  id: string;
  mode: InterviewMode;
  difficulty: DifficultyLevel;
  topic: string;
  projectSlug?: string;
  prompt: string;
  contextHint: string;
}

export const INTERVIEW_MODES: {
  id: InterviewMode;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: "PROJECT_GRILL",
    label: "PROJECT GRILL",
    shortLabel: "Project Grill",
    description: "Challenge architectural decisions, trade-offs, and limits in ContextOS, Giggle Gallery, AgentShield, and Civora.",
  },
  {
    id: "SOFTWARE_ENGINEERING",
    label: "SOFTWARE ENGINEERING",
    shortLabel: "Software Eng",
    description: "Data structures, algorithms, OOP, OS, DBMS, networking, design patterns, and system design.",
  },
  {
    id: "AI_ENGINEERING",
    label: "AI ENGINEERING",
    shortLabel: "AI Eng",
    description: "RAG, hybrid retrieval, embeddings, vector search, agents, MCP, evaluation, and AI security.",
  },
  {
    id: "BACKEND_ENGINEERING",
    label: "BACKEND ENGINEERING",
    shortLabel: "Backend Eng",
    description: "APIs, relational transactions, authz, idempotency, caching, concurrency, and failure modes.",
  },
  {
    id: "CYBERSECURITY",
    label: "CYBERSECURITY",
    shortLabel: "Cybersecurity",
    description: "Networking, OWASP, secure coding, Zabbix/Seceon monitoring, incident response, and threat modeling.",
  },
  {
    id: "RESUME_CROSS_EXAMINATION",
    label: "RESUME CROSS-EXAMINATION",
    shortLabel: "Resume Exam",
    description: "Stress-test every skill, VSecure internship claim, credential, and patent scope boundary.",
  },
  {
    id: "MOCK_PLACEMENT_INTERVIEW",
    label: "MOCK PLACEMENT INTERVIEW",
    shortLabel: "Mock Interview",
    description: "Simulated placement interview blending CS fundamentals, project deep-dives, and follow-up pressure.",
  },
];

export const DIFFICULTY_LEVELS: DifficultyLevel[] = [
  "Beginner",
  "Intermediate",
  "Advanced",
  "Expert",
];

export const GRILL_QUESTION_BANK: GrillQuestion[] = [
  // ================= PROJECT GRILL =================
  {
    id: "pg-contextos-sqlite",
    mode: "PROJECT_GRILL",
    difficulty: "Intermediate",
    topic: "ContextOS · Storage & Local-First Architecture",
    projectSlug: "contextos",
    prompt:
      "In ContextOS, why did you choose SQLite (Schema v7 with WAL mode) as the primary persistence engine instead of a dedicated cloud vector database like Pinecone or Qdrant?",
    contextHint: "ContextOS is a single-machine daemon with offline defaults.",
    requiredConcepts: [
      { label: "Local-first / zero-external-service operation", keywords: ["local", "offline", "single", "machine", "zero", "dependency", "embedded"] },
      { label: "WAL concurrency & ACID durability", keywords: ["wal", "acid", "transaction", "durable", "concurrent", "atomic"] },
      { label: "Unified relational + provenance + telemetry storage", keywords: ["relation", "provenance", "telemetry", "schema", "temporal", "audit", "metadata"] },
      { label: "Trade-off on multi-node horizontal scale", keywords: ["scale", "single-machine", "rebuild", "corpus", "trade-off", "in-memory"] },
    ],
    misconceptions: [
      { pattern: /sqlite.*built[- ]in.*dense.*vector/i, correction: "ContextOS does not rely on native SQLite vector extensions for ranking; it builds ephemeral BM25 and in-memory dense indexes synchronized from SQLite." },
      { pattern: /distributed|multi[- ]user.*auth/i, correction: "ContextOS explicitly documents that its loopback daemon is single-user and not a multi-user authorization boundary." },
    ],
    idealExplanation:
      "ContextOS targets single-machine, offline-first operation without requiring cloud accounts or extra database servers. SQLite with WAL mode gives ACID-compliant transactions for memories, temporal relations, provenance events, connector cursors, and telemetry in one file, while ephemeral BM25 and dense indexes synchronize from a persisted-memory fingerprint. The trade-off is single-machine scope and index sync scaling with corpus size.",
    followUpPrompt:
      "What happens when the corpus grows to 50,000+ memories and index synchronization starts adding noticeable startup latency?",
    studyConcepts: ["SQLite WAL Mode", "Embedded Databases vs Client-Server", "Index Synchronization Fingerprinting"],
  },
  {
    id: "pg-contextos-hybrid",
    mode: "PROJECT_GRILL",
    difficulty: "Advanced",
    topic: "ContextOS · Hybrid Retrieval & RRF",
    projectSlug: "contextos",
    prompt:
      "How does ContextOS combine lexical and semantic retrieval, and why did you keep graph-assisted retrieval opt-in rather than enabling it globally by default?",
    contextHint: "Reference BM25, dense embeddings, RRF, and the synthetic benchmark trade-offs.",
    requiredConcepts: [
      { label: "BM25 lexical matching for exact tokens/identifiers", keywords: ["bm25", "lexical", "keyword", "exact", "identifier"] },
      { label: "Dense embeddings for semantic similarity", keywords: ["dense", "vector", "semantic", "embedding", "similarity"] },
      { label: "Reciprocal Rank Fusion (RRF)", keywords: ["rrf", "reciprocal", "rank", "fusion", "merge"] },
      { label: "Benchmark recall/latency trade-off for graph traversal", keywords: ["opt-in", "graph", "latency", "recall", "degrad", "tradeoff", "trade-off", "benchmark"] },
    ],
    misconceptions: [
      { pattern: /graph.*always.*improves/i, correction: "In ContextOS's synthetic benchmark (`final-benchmark.md`), Hybrid+Graph dropped Recall@5 from 0.950 to 0.600 at 100 records and raised latency from 20.85 ms to 72.69 ms." },
    ],
    idealExplanation:
      "ContextOS runs BM25 for exact identifiers/keywords and local dense embeddings for semantic proximity, then merges both ranked lists with Reciprocal Rank Fusion (RRF) so raw score scales don't need brittle normalization. Graph traversal stays opt-in because controlled synthetic benchmarks showed it lowered Recall@5 and increased mean query latency.",
    followUpPrompt:
      "Why does Reciprocal Rank Fusion avoid calibrating cosine similarity scores against BM25 scores directly?",
    studyConcepts: ["BM25 Term Saturation", "Reciprocal Rank Fusion", "Retrieval Evaluation (Recall@K, MRR, NDCG)"],
  },
  {
    id: "pg-contextos-temporal-privacy",
    mode: "PROJECT_GRILL",
    difficulty: "Expert",
    topic: "ContextOS · Temporal Resolution & Privacy Boundary",
    projectSlug: "contextos",
    prompt:
      "Explain how ContextOS prevents stale/contradictory facts and accidental credentials from entering compiled prompts—and what privacy limitations still remain.",
    contextHint: "Think about slot-key temporal states, PatternSecretScanner, and filesystem path caveats.",
    requiredConcepts: [
      { label: "Slot-key supersession / contradiction lifecycle", keywords: ["slot", "supersed", "contradict", "stale", "temporal", "scope", "current"] },
      { label: "Pre-persistence PatternSecretScanner", keywords: ["secret", "scan", "quarantine", "redact", "boundary", "persist"] },
      { label: "Knapsack / token-aware compiler filtering", keywords: ["token", "budget", "knapsack", "compiler", "select"] },
      { label: "Honest privacy limits (paths, OS disk encryption, remote transmit)", keywords: ["path", "disk", "encryption", "remote", "transmit", "loopback", "limitation"] },
    ],
    misconceptions: [
      { pattern: /guarantees.*zero.*pii|encrypts.*everything/i, correction: "ContextOS explicitly notes `PatternSecretScanner` does not universally redact arbitrary filesystem paths, and SQLite storage does not replace OS disk encryption." },
    ],
    idealExplanation:
      "Writes pass through `PatternSecretScanner` (rejecting, quarantining, or redacting credential shapes before SQLite persistence) and `TemporalMemoryService.accept()`, which tracks slot-key states so superseded facts drop out of default `current` scope queries. During reads, a knapsack optimizer selects within the token budget. Limitations: arbitrary private file paths aren't universally redacted by regex, SQLite requires OS disk encryption, and calling a remote provider transmits the compiled context.",
    followUpPrompt:
      "If a user explicitly passes `--provider openai`, what consent gates prevent silent data exfiltration in RC4?",
    studyConcepts: ["Temporal Knowledge Graphs", "Secret Scanning Patterns", "Consent-Gated Model Routing"],
  },
  {
    id: "pg-agentshield-pipeline",
    mode: "PROJECT_GRILL",
    difficulty: "Intermediate",
    topic: "AgentShield · Policy Decision Engine",
    projectSlug: "agentshield",
    prompt:
      "In AgentShield, what is the architectural difference between ALLOW, APPROVAL_REQUIRED, and BLOCK, and why must the deterministic Policy Engine overrule the advisory LLM?",
    contextHint: "Consider prompt injection, LLM outages, and server-side authority.",
    requiredConcepts: [
      { label: "Three explicit outcome states (Allow, Human Gate, Block)", keywords: ["allow", "approval", "block", "human", "queue"] },
      { label: "Advisory LLM vs deterministic rule supremacy", keywords: ["deterministic", "advisory", "overrule", "gemini", "llm", "policy"] },
      { label: "Fail-closed when LLM unavailable or rules unmatched", keywords: ["fail-closed", "fail closed", "default deny", "unavailable", "timeout"] },
      { label: "Server-side enforcement (zero trust on frontend/agent)", keywords: ["server", "proxy", "gateway", "client", "bypass"] },
    ],
    misconceptions: [
      { pattern: /llm.*decides.*final|react.*enforces/i, correction: "In AgentShield, the React control plane contains zero enforcement logic, and the Gemini Flash scan is strictly advisory—never the final authority." },
    ],
    idealExplanation:
      "AgentShield's server gateway evaluates every request through a 7-stage pipeline into `ALLOW` (passes all checks, executes), `APPROVAL_REQUIRED` (high-impact action paused in human queue with 300s single-use token), or `BLOCK` (default-deny or policy violation). The deterministic Policy Engine overrules Gemini Flash because LLMs are probabilistic and susceptible to prompt injection or downtime; if Gemini is offline or returns 'clean', hard server policy rules still block forbidden actions.",
    followUpPrompt:
      "How does AgentShield stop a compromised operator client from replaying an already-used human approval token?",
    studyConcepts: ["Zero Trust Proxy Pattern", "Deterministic vs Probabilistic Guardrails", "Anti-Replay Tokens"],
  },
  {
    id: "pg-giggle-payments",
    mode: "PROJECT_GRILL",
    difficulty: "Advanced",
    topic: "Giggle Gallery · Idempotent Checkout & Race Conditions",
    projectSlug: "giggle-gallery",
    prompt:
      "In Giggle Gallery, what happens if two buyers try to purchase the last edition of an artwork simultaneously, or if both the browser callback and Razorpay webhook arrive at the same instant?",
    contextHint: "Think about PostgreSQL row locks, conditional stock decrement, and shared finalization.",
    requiredConcepts: [
      { label: "Authoritative server pricing in integer paise", keywords: ["server", "paise", "price", "authoritative", "ignore", "client"] },
      { label: "Row-level database locking on payment/stock", keywords: ["lock", "transaction", "row", "atomic", "concurrent"] },
      { label: "Idempotent finalizer shared by callback and webhook", keywords: ["idempotent", "webhook", "callback", "finaliz", "duplicate", "signature"] },
      { label: "Conflict refund handling instead of overselling", keywords: ["refund", "conflict", "stock", "condition", "zero"] },
    ],
    misconceptions: [
      { pattern: /trust.*client.*amount|decrement.*on.*frontend/i, correction: "Giggle Gallery ignores browser totals, verifies signed callbacks/raw-body webhooks, and decrements stock conditionally inside a locked PostgreSQL transaction." },
    ],
    idealExplanation:
      "Checkout reloads authoritative artwork price and stock on the server in integer paise. Both the same-origin signed browser callback and raw-body verified Razorpay webhook call one shared, idempotent finalization service that locks the payment record in PostgreSQL. Stock decrements conditionally on `PUBLISHED` status and sufficient quantity; duplicate callbacks return the existing confirmed order, while a true last-unit race triggers a provider refund record instead of overselling.",
    followUpPrompt:
      "Why did you restrict seller order fulfillment transitions on mixed-seller orders in the MVP?",
    studyConcepts: ["Database Row Locking", "Webhook Idempotency", "Optimistic vs Pessimistic Concurrency"],
  },
  {
    id: "pg-civora-claims",
    mode: "PROJECT_GRILL",
    difficulty: "Intermediate",
    topic: "Civora · Role Security & Offline Integrity",
    projectSlug: "civora",
    prompt:
      "Civora supports 7 distinct roles (Student, Faculty, Admin, Vendor, Driver, Mess, Maintenance). How do you prevent a student from elevating their own role to Admin or modifying food order prices?",
    contextHint: "Think about Firebase Auth custom claims, Firestore security rules, and Cloud Functions.",
    requiredConcepts: [
      { label: "Firebase Auth custom claims vs profile mirror", keywords: ["claim", "custom claim", "token", "auth", "mirror"] },
      { label: "Firestore rules denying direct client workflow writes", keywords: ["rule", "firestore", "deny", "client", "write"] },
      { label: "Trusted Cloud Functions for server-priced mutations", keywords: ["function", "cloud function", "callable", "server", "price", "transaction"] },
    ],
    misconceptions: [
      { pattern: /role.*saved.*client.*profile.*trusted/i, correction: "Civora stores a `role` field on user docs only as a mirror; privileged authorization comes exclusively from server-issued Firebase Auth custom claims." },
    ],
    idealExplanation:
      "Privileged roles in Civora are granted via Firebase Auth custom claims managed by trusted Cloud Functions—never from a user-editable profile field or signup dropdown. Firestore security rules block direct client writes to workflow collections (`foodOrders`, `eventRegistrations`, `roleAudit`), forcing mutations through server-side Cloud Functions that price orders and enforce capacity transactionally.",
    followUpPrompt:
      "What happens in Civora if a Firestore listener fails temporarily while a student is viewing their Today screen?",
    studyConcepts: ["Firebase Custom Claims", "Server-Authoritative Writes", "StateFlow Error Retention"],
  },

  // ================= AI ENGINEERING =================
  {
    id: "ai-rag-vs-lexical",
    mode: "AI_ENGINEERING",
    difficulty: "Beginner",
    topic: "Retrieval · Semantic vs Lexical Search",
    prompt:
      "What is the practical difference between lexical search (BM25) and semantic vector search, and when does vector search fail where BM25 succeeds?",
    contextHint: "Think about exact error codes, IDs, abbreviations, vs paraphrased concepts.",
    requiredConcepts: [
      { label: "Lexical matches exact tokens / term frequency", keywords: ["exact", "keyword", "token", "bm25", "term", "idf"] },
      { label: "Dense vectors capture semantic similarity/synonyms", keywords: ["semantic", "meaning", "embedding", "synonym", "cosine", "vector"] },
      { label: "Exact identifiers/codes/names where dense fails", keywords: ["id", "code", "uuid", "error", "acronym", "rare", "number", "exact"] },
    ],
    misconceptions: [
      { pattern: /vector.*always.*better|bm25.*obsolete/i, correction: "Dense embeddings often blur exact SKU numbers, error codes, function names, and patent numbers—which is why hybrid retrieval remains superior in benchmarks." },
    ],
    idealExplanation:
      "BM25 scores exact term overlap weighted by inverse document frequency and length normalization, making it strong for error codes, API names, and IDs. Dense vector embeddings map meaning into continuous space so synonyms and paraphrases match even without shared words, though they struggle on out-of-vocabulary identifiers. Combining both (hybrid retrieval) covers both failure modes.",
    followUpPrompt:
      "Why is naive unweighted averaging of raw BM25 scores and cosine similarity scores problematic?",
    studyConcepts: ["BM25 Scoring", "Dense Embeddings", "Hybrid Search"],
  },
  {
    id: "ai-hallucination-eval",
    mode: "AI_ENGINEERING",
    difficulty: "Advanced",
    topic: "RAG Evaluation & Grounding",
    prompt:
      "If your retrieval system reduces prompt tokens by 70% while keeping Recall@5 at 0.90, does that prove the LLM produces better final answers? How would you evaluate end-to-end quality?",
    contextHint: "Remember ContextOS's explicit distinction between retrieval metrics and answer quality.",
    requiredConcepts: [
      { label: "Distinction between retrieval proxy metrics and answer correctness", keywords: ["not", "proxy", "answer", "correct", "retrieval", "quality", "different"] },
      { label: "Faithfulness / groundedness & hallucination checking", keywords: ["faithfulness", "ground", "hallucinat", "citation", "contradict"] },
      { label: "Golden evaluation set / human or judge-verified rubric", keywords: ["golden", "dataset", "benchmark", "eval", "rubric", "human"] },
    ],
    misconceptions: [
      { pattern: /yes.*fewer.*tokens.*means.*better.*answers/i, correction: "Fewer tokens or high Recall@5 do not automatically prove better LLM answers—omitting critical nuance during compression can still hurt reasoning." },
    ],
    idealExplanation:
      "No. Recall@5, MRR, and token reduction only measure retrieval ranking and payload size—they are proxy metrics, not answer quality proof. To validate end-to-end quality, you need a labeled evaluation dataset measuring answer correctness, faithfulness/groundedness to retrieved context (catching hallucinations), and ablation tests comparing compiled context against full context.",
    followUpPrompt:
      "How do you avoid circular bias if you use an LLM-as-a-judge to grade another LLM's RAG output?",
    studyConcepts: ["RAGAS / Groundedness Metrics", "Retrieval vs Generation Eval", "Context Compression Trade-offs"],
  },
  {
    id: "ai-mcp-security",
    mode: "AI_ENGINEERING",
    difficulty: "Expert",
    topic: "MCP & Tool-Calling Security",
    prompt:
      "When exposing local tools or memory stores via Model Context Protocol (MCP), what security risks arise and how should permissions be scoped?",
    contextHint: "Consider ContextOS's STDIO MCP permissions and AgentShield's capability bounds.",
    requiredConcepts: [
      { label: "Least-privilege separation (read vs write vs telemetry)", keywords: ["least privilege", "read", "write", "permission", "scope", "separate"] },
      { label: "Prompt injection / confused deputy via untrusted data", keywords: ["injection", "untrusted", "prompt", "deputy", "exfiltrat"] },
      { label: "Input validation, path/SSRF bounds & human confirmation", keywords: ["validat", "schema", "approval", "human", "path", "ssrf", "sanitize"] },
    ],
    misconceptions: [],
    idealExplanation:
      "MCP turns an LLM into an active client capable of reading local state or triggering side effects. Untrusted retrieved documents can carry indirect prompt injections that coerce the agent into calling write/exfiltration tools. Mitigations include disabling MCP by default, separating read/write/telemetry scopes, validating schemas and path boundaries server-side, and gating destructive actions behind deterministic policies or human approval.",
    followUpPrompt:
      "How does indirect prompt injection inside a stored document differ from a direct user jailbreak?",
    studyConcepts: ["Indirect Prompt Injection", "Principle of Least Privilege", "MCP Permission Boundaries"],
  },

  // ================= SOFTWARE ENGINEERING =================
  {
    id: "swe-dsa-lru-vs-heap",
    mode: "SOFTWARE_ENGINEERING",
    difficulty: "Intermediate",
    topic: "Data Structures · Complexity & Trade-offs",
    prompt:
      "How would you design an in-memory LRU Cache supporting O(1) `get` and `put`, and why is a singly-linked list alone insufficient?",
    contextHint: "Think about pointer relocation on cache hit and eviction.",
    requiredConcepts: [
      { label: "Hash map for O(1) key lookup", keywords: ["hash", "map", "dict", "o(1)", "lookup"] },
      { label: "Doubly-linked list for O(1) removal & move-to-front", keywords: ["doubly", "linked list", "prev", "next", "remove", "move"] },
      { label: "Singly-linked list requires O(n) predecessor search to unlink", keywords: ["singly", "predecessor", "previous", "o(n)", "traverse"] },
    ],
    misconceptions: [
      { pattern: /array.*o\(1\).*shift|singly.*o\(1\).*arbitrary.*delete/i, correction: "Unlinking an arbitrary middle node in a singly-linked list requires knowing its predecessor, which costs O(n) traversal unless you maintain previous pointers." },
    ],
    idealExplanation:
      "Combine a hash map (key -> node reference) with a doubly-linked list ordered by recency. The map gives O(1) lookup; `prev` and `next` pointers let you unlink an accessed node from the middle and promote it to the head—or evict the tail—in O(1) time. A singly-linked list cannot remove an arbitrary middle node in O(1) because finding its predecessor takes O(n).",
    followUpPrompt:
      "If multiple threads share this LRU cache concurrently, why is a coarse mutex sometimes a bottleneck and what alternatives exist?",
    studyConcepts: ["Hash Map + Doubly-Linked List", "Amortized vs Worst-Case O(1)", "Sharded Locks"],
  },
  {
    id: "swe-dbms-acid",
    mode: "SOFTWARE_ENGINEERING",
    difficulty: "Advanced",
    topic: "DBMS · Isolation Levels & Anomalies",
    prompt:
      "Explain the difference between `READ COMMITTED`, `REPEATABLE READ`, and `SERIALIZABLE` isolation levels, and which anomaly can break inventory checks under `READ COMMITTED`?",
    contextHint: "Think about read-then-write races (lost update / write skew).",
    requiredConcepts: [
      { label: "Dirty reads prevented across all three", keywords: ["dirty", "committed", "uncommitted"] },
      { label: "Non-repeatable reads / phantom reads distinction", keywords: ["non-repeatable", "phantom", "snapshot", "repeatable"] },
      { label: "Read-then-write race / lost update / write skew", keywords: ["lost update", "race", "read-then-write", "skew", "lock", "for update", "atomic"] },
    ],
    misconceptions: [],
    idealExplanation:
      "Under `READ COMMITTED`, each statement sees data committed before it starts, so two transactions reading `stock = 1` concurrently both pass validation and overwrite/decrement stock (lost update) unless using `SELECT ... FOR UPDATE` or conditional atomic `UPDATE ... WHERE stock >= qty`. `REPEATABLE READ` holds a consistent snapshot for the transaction (protecting against non-repeatable reads, though write skew can still occur without locking), while `SERIALIZABLE` guarantees execution equivalence to a serial order.",
    followUpPrompt:
      "Why is a conditional single-statement `UPDATE inventory SET stock = stock - 1 WHERE id = $1 AND stock >= 1` often preferred over reading stock first in application code?",
    studyConcepts: ["MVCC & Snapshot Isolation", "Write Skew & Lost Updates", "Conditional Atomic Updates"],
  },
  {
    id: "swe-os-process-thread",
    mode: "SOFTWARE_ENGINEERING",
    difficulty: "Beginner",
    topic: "Operating Systems · Processes, Threads & Locks",
    prompt:
      "What is the core memory difference between a process and a thread, and why did ContextOS need OS file/socket locks for its daemon?",
    contextHint: "Connect OS fundamentals to ContextOS's startup serialization.",
    requiredConcepts: [
      { label: "Isolated address space vs shared heap/memory", keywords: ["address space", "shared", "memory", "heap", "isolated", "ipc"] },
      { label: "Race conditions on shared state / ports / DB startup", keywords: ["race", "concurrent", "startup", "port", "lock", "pid"] },
      { label: "Context switch & synchronization trade-offs", keywords: ["context", "synchroniz", "mutex", "deadlock", "stack"] },
    ],
    misconceptions: [],
    idealExplanation:
      "Processes have isolated virtual address spaces (requiring IPC to share data), whereas threads within a process share heap, code, and file descriptors while keeping separate stacks and registers. When multiple CLI invocations spawn separate processes concurrently, OS-level locks (`msvcrt`/`flock`) prevent two daemons from racing to bind the same loopback port or initialize SQLite simultaneously.",
    followUpPrompt:
      "How does ContextOS guard against a stale PID file after an unexpected crash?",
    studyConcepts: ["Virtual Memory Isolation", "File Descriptor Locking", "Process Lifecycle & PID Verification"],
  },

  // ================= BACKEND ENGINEERING =================
  {
    id: "be-idempotency",
    mode: "BACKEND_ENGINEERING",
    difficulty: "Intermediate",
    topic: "APIs · Idempotency & Webhook Reliability",
    prompt:
      "Why must payment webhooks and checkout retries be idempotent, and how would you design an idempotency mechanism that survives server restarts?",
    contextHint: "Reference durable event tables, unique constraints, and status locks.",
    requiredConcepts: [
      { label: "At-least-once delivery causes duplicate requests/retries", keywords: ["duplicate", "retry", "at-least-once", "network", "timeout"] },
      { label: "Durable storage (DB unique key / event log) rather than memory", keywords: ["database", "durable", "unique", "key", "persist", "restart", "table"] },
      { label: "Atomic claim / transaction returning stored result", keywords: ["atomic", "transaction", "lock", "claim", "same response"] },
    ],
    misconceptions: [
      { pattern: /in-memory.*set.*enough/i, correction: "An in-memory Set/Map loses deduplication state across server restarts and doesn't work across multiple serverless instances." },
    ],
    idealExplanation:
      "Payment providers and mobile clients retry on timeouts, causing at-least-once delivery. Storing only in memory fails across restarts and serverless lambdas. Instead, persist an `idempotency_key` or provider `webhook_event_id` with a `UNIQUE` constraint inside PostgreSQL: claim the key atomically inside the same transaction as the state change, and return the cached outcome if already processed.",
    followUpPrompt:
      "What happens if your handler processes the business side effect first and crashes right before recording the idempotency key?",
    studyConcepts: ["Idempotency Keys", "Transactional Outbox / Deduplication", "At-Least-Once Delivery"],
  },
  {
    id: "be-auth-session",
    mode: "BACKEND_ENGINEERING",
    difficulty: "Advanced",
    topic: "Auth & Authorization · RBAC & Horizontal Privilege Escalation",
    prompt:
      "A user passes an API check (`isAuthenticated = true`), yet still manages to inspect another seller's revenue by changing `/api/orders/102` to `/api/orders/103`. What vulnerability is this, and how do you prevent it systematically?",
    contextHint: "Think IDOR / Broken Object Level Authorization (BOLA).",
    requiredConcepts: [
      { label: "IDOR / BOLA (Broken Object Level Authorization)", keywords: ["idor", "bola", "object", "horizontal", "privilege"] },
      { label: "Derive actor ID from verified session, never request body", keywords: ["session", "token", "server", "derive", "never trust"] },
      { label: "Enforce ownership predicate in data query / boundary", keywords: ["owner", "where", "scope", "tenant", "query", "boundary"] },
    ],
    misconceptions: [],
    idealExplanation:
      "This is Broken Object Level Authorization (BOLA / IDOR). Authentication only verifies who you are—not which records you own. Prevent it by deriving `userId` / `sellerId` strictly from the verified server session (never form/query parameters) and scoping every database query with `WHERE owner_id = session.userId` (or an explicit admin role check) at the data-access boundary.",
    followUpPrompt:
      "Why isn't switching sequential numeric IDs (`102`) to UUIDs sufficient protection against BOLA?",
    studyConcepts: ["OWASP API1 BOLA / IDOR", "Least-Privilege Data Scoping", "Session Integrity"],
  },

  // ================= CYBERSECURITY =================
  {
    id: "sec-owasp-injection",
    mode: "CYBERSECURITY",
    difficulty: "Beginner",
    topic: "OWASP · SQLi, XSS & Parameterized Queries",
    prompt:
      "Why do parameterized SQL queries prevent SQL injection whereas string concatenation with `escape()` functions frequently fails?",
    contextHint: "Think about separating code syntax from untrusted data at the parser level.",
    requiredConcepts: [
      { label: "Separates SQL command structure from data literals", keywords: ["separate", "structure", "data", "code", "parse", "prepare", "bind"] },
      { label: "Escaping is brittle across encodings/dialects", keywords: ["escape", "encoding", "bypass", "brittle", "quote"] },
    ],
    misconceptions: [],
    idealExplanation:
      "Prepared/parameterized statements send the SQL query template to the database engine separately from bound parameter values, so user input is treated strictly as data—never parsed as SQL syntax. Manual string escaping depends on character encodings and edge cases that attackers routinely bypass.",
    followUpPrompt:
      "Can an ORM like Drizzle or Prisma still be vulnerable to SQL injection if a developer misuses a raw helper?",
    studyConcepts: ["Prepared Statements", "OWASP A03 Injection", "Defense in Depth"],
  },
  {
    id: "sec-noc-soc",
    mode: "CYBERSECURITY",
    difficulty: "Intermediate",
    topic: "Operations · Zabbix NOC vs Seceon SOC Correlation",
    projectSlug: "vsecure",
    prompt:
      "Based on your VSecure Networks internship exposure, how do NOC monitoring (e.g., Zabbix) and SOC monitoring (e.g., Seceon) differ, and when must they investigate an incident together?",
    contextHint: "Consider CPU/bandwidth spikes vs brute-force or DDoS log correlation.",
    requiredConcepts: [
      { label: "NOC focuses on uptime, performance, CPU/RAM/disk/link health", keywords: ["noc", "zabbix", "uptime", "performance", "cpu", "availability", "threshold"] },
      { label: "SOC focuses on security events, log correlation, threats & attacks", keywords: ["soc", "seceon", "siem", "log", "threat", "security", "correlat", "alert"] },
      { label: "Joint triage (e.g., traffic spike = DDoS or cryptominer CPU spike)", keywords: ["ddos", "spike", "together", "coordinate", "incident", "triage"] },
    ],
    misconceptions: [
      { pattern: /soc.*replaces.*noc|zabbix.*is.*siem/i, correction: "Zabbix is primarily an infrastructure/NOC monitoring tool (items, triggers, availability), whereas Seceon performs SIEM log correlation and threat detection for the SOC." },
    ],
    idealExplanation:
      "NOC tools like Zabbix monitor host availability, CPU/RAM/disk thresholds, and network links to prevent downtime. SOC platforms like Seceon ingest firewall, server, and endpoint logs to correlate attack patterns (like distributed failed logins or lateral movement). When Zabbix fires a sudden traffic or CPU alert, NOC and SOC coordinate to verify whether it's normal load, hardware failure, or a DDoS/malware incident.",
    followUpPrompt:
      "Walk through the six phases of the Incident Response lifecycle when a brute-force alert escalates to a confirmed compromise.",
    studyConcepts: ["NOC vs SOC Responsibilities", "SIEM Log Correlation", "NIST Incident Response Lifecycle"],
  },
  {
    id: "sec-csp-headers",
    mode: "CYBERSECURITY",
    difficulty: "Advanced",
    topic: "AppSec · Security Headers & CSRF/XSS Defense",
    prompt:
      "What concrete threats do `Content-Security-Policy`, `X-Frame-Options: DENY`, and `HttpOnly; SameSite=Lax` cookies mitigate in a modern Next.js application?",
    contextHint: "Map each control to the exact attack class (XSS, clickjacking, CSRF).",
    requiredConcepts: [
      { label: "CSP restricts script/connect origins (XSS blast radius)", keywords: ["csp", "xss", "script", "origin", "inline"] },
      { label: "X-Frame-Options / frame-ancestors prevents clickjacking", keywords: ["frame", "clickjack", "iframe", "embed"] },
      { label: "HttpOnly blocks JS cookie theft; SameSite limits CSRF", keywords: ["httponly", "samesite", "csrf", "cookie", "document.cookie"] },
    ],
    misconceptions: [],
    idealExplanation:
      "`Content-Security-Policy` restricts where scripts, styles, and network requests can load from, limiting XSS payload execution and exfiltration. `X-Frame-Options: DENY` (and `frame-ancestors 'none'`) stops UI redressing/clickjacking inside attacker iframes. `HttpOnly` prevents injected JS from reading session tokens via `document.cookie`, while `SameSite=Lax` blocks cross-site state-changing POST requests (CSRF).",
    followUpPrompt:
      "Why does `'unsafe-inline'` in `script-src` weaken CSP against XSS, and how do nonces solve it?",
    studyConcepts: ["CSP Nonces", "Clickjacking Defense", "SameSite Cookie Semantics"],
  },

  // ================= RESUME CROSS-EXAMINATION =================
  {
    id: "res-vsecure-honesty",
    mode: "RESUME_CROSS_EXAMINATION",
    difficulty: "Intermediate",
    topic: "Resume · VSecure Internship Scope",
    prompt:
      "Your resume lists a Cyber Security Internship at VSecure Networks (Dec 2025 – Jan 2026). If an interviewer asks whether you performed live enterprise penetration tests or triaged real customer SOC incidents, what is the accurate answer?",
    contextHint: "Be precise about training, virtual labs, and tool exposure vs production employment.",
    requiredConcepts: [
      { label: "Guided 1-month training & lab exposure (not independent pentesting)", keywords: ["training", "lab", "exposure", "guided", "month", "not", "independent"] },
      { label: "Practical Zabbix host/trigger setup & Seceon workflow observation", keywords: ["zabbix", "seceon", "host", "trigger", "observ", "kali", "vmware"] },
      { label: "Clear distinction from full-time SOC analyst production claims", keywords: ["production", "analyst", "honest", "scope", "boundary"] },
    ],
    misconceptions: [
      { pattern: /led.*enterprise.*pentest|managed.*production.*soc/i, correction: "Overclaiming production SOC leadership or independent pentesting contradicts the documented internship scope and fails technical cross-examination." },
    ],
    idealExplanation:
      "The accurate answer is that it was a structured one-month cybersecurity internship centered on networking, NIST/ISO/MITRE frameworks, Incident Response theory, virtualized Kali/VMware labs, practical Zabbix host/alert configuration, and observing Seceon SOC log correlation workflows—not independent production penetration testing or autonomous SOC Tier-1/2 incident ownership.",
    followUpPrompt:
      "Which specific engineering safeguards in AgentShield or ContextOS grew directly out of what you learned during that internship?",
    studyConcepts: ["Accurate Technical Framing", "Zabbix Triggers & Items", "SOC Log Triage"],
  },
  {
    id: "res-patent-status",
    mode: "RESUME_CROSS_EXAMINATION",
    difficulty: "Beginner",
    topic: "Resume · Patent Application 202541107144 A",
    prompt:
      "Your credentials list Indian Patent Application 202541107144 A. Explain the difference between a 'Published Patent Application' and a 'Granted Patent', and your role on it.",
    contextHint: "Reference IPO Journal publication, co-inventor status, and examination status.",
    requiredConcepts: [
      { label: "Published application is not a granted patent", keywords: ["not granted", "published", "publication", "examination", "pending", "grant"] },
      { label: "Named co-inventor in a team filing with faculty mentor", keywords: ["co-inventor", "team", "faculty", "mentor"] },
    ],
    misconceptions: [
      { pattern: /patent.*was.*granted|own.*exclusive.*patent/i, correction: "IP India status confirms 202541107144 A is published (Nov 2025) and awaiting Request for Examination—grant is not established." },
    ],
    idealExplanation:
      "Publication in the Patent Office Journal (Nov 28, 2025) simply means the application passed initial filing and became public—it is NOT a granted patent and confers no final grant rights. It is awaiting Request for Examination, and I am listed as a co-inventor alongside our faculty mentor and student team.",
    followUpPrompt:
      "How did the TerraFarm concept evolve technically from a Flask/React prototype toward OAuth and bid/booking flows?",
    studyConcepts: ["Indian Patent Lifecycle (Filed -> Published -> Examined -> Granted)", "Technical Integrity in Resumes"],
  },
  {
    id: "res-ai-assisted",
    mode: "RESUME_CROSS_EXAMINATION",
    difficulty: "Expert",
    topic: "Resume · Ownership in AI-Assisted Development",
    prompt:
      "You transparently note that you used AI coding assistants across your projects. How do you prove in an interview that you understand the architecture and didn't just copy-paste generated code?",
    contextHint: "Think about debugging bugs, reading test failures, making architectural rejections, and explaining trade-offs.",
    requiredConcepts: [
      { label: "Ability to explain data flow, schema invariants & edge cases", keywords: ["explain", "data flow", "schema", "invariant", "edge", "debug"] },
      { label: "Documented trade-offs & rejecting flawed approaches (e.g., graph default)", keywords: ["trade-off", "tradeoff", "reject", "limit", "benchmark", "test"] },
      { label: "Verification via tests, typechecks & security audits", keywords: ["test", "vitest", "pytest", "audit", "verify", "review"] },
    ],
    misconceptions: [],
    idealExplanation:
      "AI accelerates boilerplate and refactoring, but ownership shows up in design constraints, debugging, and verification: knowing why Giggle Gallery locks payment rows in integer paise, why ContextOS kept graph retrieval opt-in after synthetic Recall@5 dropped, why AgentShield keeps policy rules deterministic above Gemini, and backing modules with Vitest/Pytest suites.",
    followUpPrompt:
      "Pick any bug you encountered in ContextOS, Giggle Gallery, or AgentShield where generated code made a subtle wrong assumption—how did you catch and fix it?",
    studyConcepts: ["Code Review & Verification Discipline", "Architectural Trade-Off Reasoning"],
  },

  // ================= MOCK PLACEMENT INTERVIEW =================
  {
    id: "mpi-system-design-url",
    mode: "MOCK_PLACEMENT_INTERVIEW",
    difficulty: "Intermediate",
    topic: "Mock Interview · Practical System Design",
    prompt:
      "Walk me through how you would design a scalable URL shortener or event ticket QR verification system (like Civora's QR tickets) that prevents duplicate check-ins under flaky mobile connectivity.",
    contextHint: "Combine backend uniqueness, atomic check-in state, and client retry safety.",
    requiredConcepts: [
      { label: "Cryptographically random / unguessable token", keywords: ["random", "token", "unguessable", "uuid", "hash", "entropy"] },
      { label: "Atomic conditional state transition (attended: false -> true)", keywords: ["atomic", "transaction", "condition", "attended", "once", "idempotent"] },
      { label: "Handling offline/retry duplicates cleanly", keywords: ["retry", "duplicate", "offline", "conflict", "409", "status"] },
    ],
    misconceptions: [],
    idealExplanation:
      "Generate high-entropy tokens bound to `eventId_userId` (preventing enumeration) and enforce attendance marking via a server transaction that checks `attended == false` atomically before setting `attended = true` with `checkedBy` and timestamp. If a scanner retries due to flaky network, return an idempotent 'already checked in by X at Y' status rather than silently double-counting.",
    followUpPrompt:
      "If 2,000 students arrive at one auditorium gate in 10 minutes, where is the bottleneck and how do you avoid hot-row contention?",
    studyConcepts: ["High-Entropy Tokens", "Atomic Check-And-Set", "Hot-Key Contention"],
  },
  {
    id: "mpi-debugging-latency",
    mode: "MOCK_PLACEMENT_INTERVIEW",
    difficulty: "Advanced",
    topic: "Mock Interview · Production Debugging",
    prompt:
      "A Next.js + PostgreSQL marketplace endpoint suddenly takes 4 seconds at p95 after traffic grows 5x. Walk through your systematic debugging steps before rewriting any code.",
    contextHint: "Measure first: DB query plans, N+1 queries, connection pool, cache, cold starts.",
    requiredConcepts: [
      { label: "Inspect latency breakdown (DB vs network vs app render)", keywords: ["measure", "trace", "log", "breakdown", "p95", "bottleneck"] },
      { label: "Check SQL EXPLAIN ANALYZE, missing indexes & N+1 queries", keywords: ["explain", "index", "n+1", "query", "join", "postgres"] },
      { label: "Check connection pooling & payload size", keywords: ["pool", "connection", "payload", "pagination", "cache"] },
    ],
    misconceptions: [],
    idealExplanation:
      "First isolate where the 4 seconds go using timing logs/traces (server compute vs DB vs external APIs). Check slow SQL logs and run `EXPLAIN ANALYZE` for sequential scans or missing composite indexes, audit loops for N+1 ORM queries, verify Neon/Postgres connection pooling limits, and check unpaginated payload sizes before considering caching or architecture changes.",
    followUpPrompt:
      "When would adding a database index actually hurt write throughput?",
    studyConcepts: ["EXPLAIN ANALYZE", "N+1 Query Elimination", "Read vs Write Index Trade-off"],
  },
];

export function toPublicQuestion(q: GrillQuestion): PublicGrillQuestion {
  return {
    id: q.id,
    mode: q.mode,
    difficulty: q.difficulty,
    topic: q.topic,
    projectSlug: q.projectSlug,
    prompt: q.prompt,
    contextHint: q.contextHint,
  };
}
