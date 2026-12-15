export type ProjectTier = "featured" | "product" | "archive";

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: "client" | "core" | "data" | "external";
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ProjectScreenshot {
  src: string;
  caption: string;
  alt: string;
}

export interface CaseStudyContent {
  overview: string;
  problem: string;
  solution: string;
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  architectureEdges: ArchitectureEdge[];
  technologyDetails: { area: string; stack: string; rationale: string }[];
  keyFeatures: string[];
  myImplementation: string[];
  challenges: { challenge: string; resolution: string }[];
  tradeOffs: string[];
  testingAndResults: string[];
  limitationsAndNextSteps: string[];
}

export interface PortfolioProject {
  slug: string;
  index: string;
  name: string;
  tier: ProjectTier;
  category: string;
  systemBadge: string;
  statusLabel: string;
  period: string;
  summary: string;
  stack: string[];
  highlights: string[];
  caveat: string;
  repoUrl: string;
  demoUrl?: string;
  releaseUrl?: string;
  includeSoftwareSchema?: boolean;
  hasInteractivePlayground?: "contextos" | "agentshield";
  screenshots?: ProjectScreenshot[];
  caseStudy: CaseStudyContent;
}

export const projects: PortfolioProject[] = [
  {
    slug: "contextos",
    index: "01",
    name: "ContextOS",
    tier: "featured",
    category: "Flagship AI System · Local-First Memory Runtime",
    systemBadge: "AI MEMORY ENGINE",
    statusLabel: "DOCUMENTED RELEASE (v1.0.0-rc4)",
    period: "2026",
    summary:
      "Local-first, model-independent AI memory runtime with temporal lifecycle tracking, privacy boundary scanning, hybrid BM25 + dense retrieval, token-aware context compilation, CLI, FastAPI daemon, and optional STDIO MCP server.",
    stack: ["Python", "SQLite", "FastAPI", "BM25 + Dense Retrieval", "MCP"],
    highlights: [
      "Temporal memory state handling (supersession, contradiction, coexistence)",
      "Hybrid lexical (BM25) + dense retrieval merged via Reciprocal Rank Fusion (RRF)",
      "Pre-persistence secret scanning & terminal output sanitization",
      "Token-aware knapsack selector & Context Compiler with provenance",
      "813 passing tests documented for v1.0.0-rc4 prerelease",
    ],
    caveat:
      "Benchmark figures come from controlled local synthetic runs (100 and 1,000 records); answer quality and commercial-provider billing savings are not claimed.",
    repoUrl: "https://github.com/Sachinkanna07/ContextOS",
    releaseUrl: "https://github.com/Sachinkanna07/ContextOS/releases/tag/v1.0.0-rc4",
    includeSoftwareSchema: true,
    hasInteractivePlayground: "contextos",
    caseStudy: {
      overview:
        "ContextOS is a local-first, model-independent AI memory runtime—not a chatbot or hosted SaaS account. It accepts user activity and facts through a privacy boundary, extracts candidate facts, resolves temporal state, persists durable memories in SQLite, and compiles bounded context for local (Ollama) or opt-in cloud model providers.",
      problem:
        "Long raw conversation histories waste context budget and frequently re-inject stale, superseded, or contradictory facts into LLM prompts. Storing memory inside a single vendor's chat history also locks user knowledge to one provider without inspectable retrieval or privacy controls.",
      solution:
        "Built a single-machine local daemon and CLI (`contextos`) backed by SQLite Schema v7. Every memory write passes through `PatternSecretScanner` and `TemporalMemoryService`, while every read synchronizes ephemeral BM25 and dense indexes, fuses ranks via RRF, selects within a strict token budget, and compiles provenance-backed context.",
      architectureSummary:
        "A local FastAPI daemon on loopback composes repositories, privacy/extraction/temporal services, retrieval indexes, graph projection, knapsack optimizer, fact compiler, model router, telemetry, connectors, and explainability via `wire_services()`. Optional STDIO MCP (`contextos-mcp`) exposes bounded read/write/telemetry permissions.",
      architectureNodes: [
        { id: "entry", label: "CLI / API / MCP", sublabel: "contextos CLI & STDIO MCP", layer: "client" },
        { id: "privacy", label: "Ingestion & Privacy", sublabel: "PatternSecretScanner", layer: "core" },
        { id: "temporal", label: "Temporal Service", sublabel: "Supersession & Conflicts", layer: "core" },
        { id: "sqlite", label: "SQLite (Schema v7)", sublabel: "WAL + Provenance Events", layer: "data" },
        { id: "hybrid", label: "Hybrid Retrieval", sublabel: "BM25 + Dense + RRF", layer: "core" },
        { id: "compiler", label: "Optimizer & Compiler", sublabel: "Knapsack Budget + Facts", layer: "core" },
        { id: "router", label: "Model Router", sublabel: "Ollama / OpenAI / Gemini", layer: "external" },
      ],
      architectureEdges: [
        { from: "entry", to: "privacy", label: "activity" },
        { from: "privacy", to: "temporal", label: "clean candidates" },
        { from: "temporal", to: "sqlite", label: "durable tx" },
        { from: "sqlite", to: "hybrid", label: "index sync" },
        { from: "hybrid", to: "compiler", label: "ranked hits" },
        { from: "compiler", to: "router", label: "bounded context" },
      ],
      technologyDetails: [
        {
          area: "Runtime & API",
          stack: "Python 3.13, FastAPI, Loopback Daemon",
          rationale: "Lightweight local-first execution with OS lifecycle locks (`msvcrt`/`flock`) and listener PID verification.",
        },
        {
          area: "Persistence & Graph",
          stack: "SQLite (Schema v7, WAL mode)",
          rationale: "Zero-dependency durable single-file store for memories, temporal relations, telemetry, and deterministic graph projections.",
        },
        {
          area: "Retrieval & Selection",
          stack: "BM25 + Deterministic / SentenceTransformer Dense + RRF + Knapsack",
          rationale: "Combines exact keyword recall with semantic similarity while strictly respecting context token limits.",
        },
        {
          area: "Agent Integration",
          stack: "STDIO MCP + Local File/JSONL Connectors",
          rationale: "Opt-in interoperability with external AI tools under explicit permission boundaries.",
        },
      ],
      keyFeatures: [
        "Privacy boundary: `PatternSecretScanner` rejects, quarantines, or redacts credential shapes before SQLite persistence.",
        "Temporal eligibility: current-scope queries automatically exclude stale/superseded facts while retaining historical auditability.",
        "Explainability & RAG Inspector: `contextos inspect` outputs retrieval scores, optimizer decisions, and compiler evidence without firing an LLM call.",
        "Provider-agnostic routing (RC4): native adapters for Ollama (live validated), OpenAI Responses, Anthropic Messages, Gemini Interactions, and OpenAI-compatible endpoints.",
        "Telemetry isolation: records token counts and measurement basis (`APPROXIMATED` vs `cl100k_base`) without logging raw prompts or credentials.",
      ],
      myImplementation: [
        "Designed the modular `wire_services()` architecture separating ingestion, temporal resolution, retrieval indexing, optimization, and routing.",
        "Implemented deterministic offline defaults (hashed deterministic embeddings + word-token accounting) so the core package installs without heavyweight ML weights.",
        "Added OS-level daemon startup serialization and TCP listener ownership verification for Windows and POSIX.",
        "Built the synthetic benchmarking suite (`contextos.benchmarks.final`) and release artifact validator (`tools/validate_release_artifacts.py`).",
      ],
      challenges: [
        {
          challenge: "Preventing stale or negated facts from polluting retrieval results",
          resolution:
            "Added slot-key temporal state tracking in `TemporalMemoryService.accept()` with peer lookup so superseded facts drop out of default current-scope queries.",
        },
        {
          challenge: "Mixing provider-reported tokens with local preflight estimates",
          resolution:
            "Separated telemetry measurements by explicit basis (`provider` vs `local context`) so dashboards never add incompatible token counts together.",
        },
      ],
      tradeOffs: [
        "Opt-in graph retrieval: benchmarks showed graph augmentation lowered Recall@5 (`0.950 -> 0.600` at 100 records) and raised latency (`20.8ms -> 72.7ms`), so it remains off by default.",
        "Offline hashed embeddings: guarantees zero-download installation at the cost of lower semantic accuracy unless the optional `[embeddings]` extra is configured.",
        "Single-machine loopback architecture: prioritizes local privacy and simplicity over multi-user authentication or distributed syncing.",
      ],
      testingAndResults: [
        "813 passing tests documented for the v1.0.0-rc4 prerelease (following 760 passed, 0 failed, 0 skipped on v1.0.0-rc3).",
        "Synthetic 100-memory benchmark: Hybrid Recall@5 = 0.950; ContextOS final = 0.900 Recall@5, 0.800 MRR, reducing compiled context tokens by 69.59% (2,854 to 868 tokens).",
        "Synthetic 1,000-memory benchmark: Hybrid Recall@5 = 0.900; ContextOS final = 0.850 Recall@5, 0.800 MRR, reducing compiled context tokens by 77.46% (2,884 to 650 tokens).",
        "RC4 security & release review recorded 0 Critical, 0 High, and 0 Medium findings across SSRF checks, error sanitization, and API key handling.",
      ],
      limitationsAndNextSteps: [
        "Synthetic benchmark results measure retrieval ranking and compiled body size—not end-to-end LLM answer quality.",
        "OpenAI, Anthropic, and Gemini adapters are protocol-contract tested with mocked HTTP; only Ollama has live validation so far.",
        "Rule-based fact extraction is intentionally narrower than LLM extraction and may miss ambiguous statements.",
      ],
    },
  },
  {
    slug: "giggle-gallery",
    index: "02",
    name: "Giggle Gallery",
    tier: "featured",
    category: "Flagship Full-Stack Product · Art Marketplace",
    systemBadge: "FULL-STACK MARKETPLACE",
    statusLabel: "LIVE DEMO (TEST MODE)",
    period: "2026",
    summary:
      "Full-stack art marketplace with buyer, seller, and admin workflows, Auth.js authentication, server-authorized Blob uploads, artwork moderation, persistent cart, auctions, and idempotent Razorpay checkout.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Razorpay"],
    highlights: [
      "Role-separated workflows for buyers, approved sellers, and admins",
      "Server-issued short-lived Vercel Blob upload intents with MIME/size checks",
      "Idempotent payment finalization shared across browser callbacks and raw-body webhooks",
      "Row-locked inventory decrement and conflict-triggered provider refund recording",
    ],
    caveat:
      "Payment integration operates in Razorpay test mode; production auction flags remain gated behind test-key and manual verification checks.",
    repoUrl: "https://github.com/Sachinkanna07/Giggle-Gallery",
    demoUrl: "https://giggle-gallery-pi.vercel.app",
    includeSoftwareSchema: true,
    screenshots: [
      {
        src: "/images/projects/giggle-gallery/midnight-tide.png",
        caption: "Sample seeded gallery artwork asset ('Midnight Tide') from repository public/",
        alt: "Midnight Tide sample artwork from Giggle Gallery repository",
      },
      {
        src: "/images/projects/giggle-gallery/blue-thread.png",
        caption: "Sample seeded gallery artwork asset ('Blue Thread') from repository public/",
        alt: "Blue Thread sample artwork from Giggle Gallery repository",
      },
    ],
    caseStudy: {
      overview:
        "Giggle Gallery is a production-oriented art marketplace built with Next.js App Router, Drizzle ORM, and Neon PostgreSQL. It enables buyers to discover artworks by mood and visual attributes while giving artists a moderated, server-verified path to list, sell, and fulfill orders.",
      problem:
        "Marketplace prototypes often trust browser-submitted totals, expose unmoderated uploads, or fail under concurrent purchases and duplicate payment webhooks. A credible marketplace must enforce authoritative pricing, strict role boundaries, and atomic inventory transitions on the server.",
      solution:
        "Structured the entire marketplace around a published-only public catalog boundary and server-owned state transitions. Buyers, sellers, and admins operate inside role-checked server actions and route handlers, while checkout, webhooks, and single-edition auctions share locked PostgreSQL transactions.",
      architectureSummary:
        "Next.js App Router (Server Components, Server Actions, Route Handlers) paired with Auth.js Google OAuth, Neon PostgreSQL via Drizzle ORM, Vercel Blob client uploads with server-signed intents, Razorpay test-mode orders/webhooks, and Resend email verification.",
      architectureNodes: [
        { id: "ui", label: "Next.js App Router", sublabel: "Buyer / Seller / Admin UI", layer: "client" },
        { id: "auth", label: "Auth.js & Role Guard", sublabel: "Session + Active Status", layer: "core" },
        { id: "actions", label: "Server Actions & API", sublabel: "Checkout / Auctions / Fulfillment", layer: "core" },
        { id: "db", label: "Neon PostgreSQL", sublabel: "Drizzle ORM + Row Locks", layer: "data" },
        { id: "blob", label: "Vercel Blob", sublabel: "Scoped Upload Intents", layer: "external" },
        { id: "razorpay", label: "Razorpay + Webhooks", sublabel: "Signature + Finalizer", layer: "external" },
      ],
      architectureEdges: [
        { from: "ui", to: "auth", label: "authenticated requests" },
        { from: "auth", to: "actions", label: "session role" },
        { from: "actions", to: "db", label: "transactional SQL" },
        { from: "ui", to: "blob", label: "short-lived token" },
        { from: "razorpay", to: "actions", label: "signed webhook" },
      ],
      technologyDetails: [
        {
          area: "Web Framework",
          stack: "Next.js App Router, React, TypeScript",
          rationale: "Server components keep unpublished artwork and internal seller/admin metadata off public client bundles.",
        },
        {
          area: "Database & Locking",
          stack: "Neon PostgreSQL + Drizzle ORM",
          rationale: "Supports row-level locks on payment finalization, stock decrements, and auction bid placement.",
        },
        {
          area: "Storage & Payments",
          stack: "Vercel Blob + Razorpay (Test Mode)",
          rationale: "Seller-scoped upload intents prevent arbitrary storage writes; unified finalizer handles both callback and webhook delivery.",
        },
      ],
      keyFeatures: [
        "URL-encoded multi-facet catalog search (mood, style, medium, format, color, availability, price, sort).",
        "Guarded seller upload pipeline enforcing UUID intent, expiry, seller pathname prefix, MIME allowlist (JPG/PNG/WebP), and 12 MB cap.",
        "Authoritative server-side checkout recalculating integer paise amounts directly from PostgreSQL rows.",
        "Single-edition auction module with append-only bids under row lock and 24-hour winner settlement.",
        "Least-privilege seller fulfillment preventing cross-seller, unpaid, or backward order transitions.",
      ],
      myImplementation: [
        "Modeled the PostgreSQL schema and Drizzle migrations covering users, seller applications, artworks, upload intents, orders, payments, payouts, and auctions.",
        "Implemented the idempotent payment finalization service shared by both same-origin browser signature verification and raw-body Razorpay webhook handlers.",
        "Added inventory conflict handling that triggers refund state recording rather than overselling single-stock art.",
        "Configured CSP and security response headers plus Vitest unit tests for pricing, authz, signatures, and cart edge cases.",
      ],
      challenges: [
        {
          challenge: "Duplicate payment completion from simultaneous browser callback and Razorpay webhook",
          resolution:
            "Locked the payment row inside a PostgreSQL transaction and guarded stock decrement on `PUBLISHED` status and sufficient quantity, returning the confirmed result idempotently.",
        },
        {
          challenge: "Preventing rejected or sold-out cart items from breaking buyer checkout",
          resolution:
            "Preserved unavailable item state in the cart with explicit explanation and removal controls instead of silently dropping items or crashing checkout.",
        },
      ],
      tradeOffs: [
        "Order-level fulfillment state: mixed-seller orders block single-seller status transitions rather than mutating another seller's line item; item-level fulfillment is deferred post-MVP.",
        "Visible-tab polling for auctions instead of dedicated WebSockets: keeps serverless Vercel deployment simple while keeping the server clock and row-locked bid table authoritative.",
      ],
      testingAndResults: [
        "Unit test suite via Vitest covering authentication policy, checkout pricing, Razorpay signature verification, webhook deduplication, inventory conflicts, and role boundaries.",
        "Verified locally with `npm run lint`, `npm run typecheck`, `vitest`, and `npm run build`, plus live deployment on Vercel (`giggle-gallery-pi.vercel.app`).",
      ],
      limitationsAndNextSteps: [
        "Payment flow runs in Razorpay test mode; live merchant onboarding and production ₹1 payment gate are intentionally deferred.",
        "No fabricated user count, revenue, or conversion metrics are claimed.",
      ],
    },
  },
  {
    slug: "agentshield",
    index: "03",
    name: "AgentShield",
    tier: "featured",
    category: "Flagship AI Security Project · Control Plane",
    systemBadge: "AGENT SECURITY",
    statusLabel: "DEVELOPMENT PROTOTYPE",
    period: "2026",
    summary:
      "Deterministic AI agent security gateway that intercepts tool execution requests through a 7-stage evaluation pipeline: identity, policy engine, risk scoring, advisory prompt-injection scan, human approval gates, and redacted audit logs.",
    stack: ["React", "TypeScript", "Express", "PostgreSQL", "Prisma"],
    highlights: [
      "Server-side 7-stage evaluation pipeline (`ALLOW`, `APPROVAL_REQUIRED`, `BLOCK`)",
      "Deterministic policy engine strictly overrules advisory Gemini LLM signals",
      "Single-use 300s expiring cryptographic approval tokens with anti-replay checks",
      "Mandatory regex redaction sanitizer before PostgreSQL audit writes and SSE streams",
    ],
    caveat:
      "Development prototype using simulated/mock backend tools rather than live enterprise production connectors.",
    repoUrl: "https://github.com/Sachinkanna07/AgentShield",
    includeSoftwareSchema: true,
    hasInteractivePlayground: "agentshield",
    caseStudy: {
      overview:
        "AgentShield is an AI agent security control plane and gateway prototype built to govern tool calls requested by autonomous AI agents. Rather than letting LLMs invoke databases, email dispatchers, or shell/file tools directly, every request routes through a server-side policy and risk pipeline.",
      problem:
        "Autonomous agents equipped with tool access face prompt injection, privilege escalation, and unintended destructive actions (e.g., dropping records or exfiltrating secrets). Prompt-level guardrails alone are non-deterministic and easily bypassed.",
      solution:
        "Enforced a non-bypassable server-side gateway (`POST /api/v1/actions/execute`) where a deterministic Policy Engine holds final authority over advisory LLM threat detection. High-risk actions pause in a Human Approval Queue with 300-second single-use tokens.",
      architectureSummary:
        "A React + Vite + Tailwind control-plane frontend consumes live SSE telemetry while an Express/TypeScript API gateway enforces tenant isolation, deterministic policy matching, risk scoring, optional Gemini advisory scanning, single-use human approval tokens, and Prisma/PostgreSQL audit logging.",
      architectureNodes: [
        { id: "agent", label: "AI Agent Client", sublabel: "Bearer Key (sh_live_...)", layer: "client" },
        { id: "gateway", label: "Security Gateway", sublabel: "Auth, Tenant, Schema, Rate Limit", layer: "core" },
        { id: "policy", label: "Deterministic Policy", sublabel: "Hard Rules (Overrules LLM)", layer: "core" },
        { id: "risk", label: "Risk & Gemini Advisor", sublabel: "0-100 Score + Injection Scan", layer: "external" },
        { id: "router", label: "Decision Router", sublabel: "ALLOW / APPROVAL / BLOCK", layer: "core" },
        { id: "human", label: "Approval Queue", sublabel: "300s Single-Use Token", layer: "core" },
        { id: "audit", label: "Redaction & Audit", sublabel: "Sanitizer -> Postgres + SSE", layer: "data" },
      ],
      architectureEdges: [
        { from: "agent", to: "gateway", label: "tool call" },
        { from: "gateway", to: "policy", label: "validated" },
        { from: "policy", to: "risk", label: "risk + scan" },
        { from: "risk", to: "router", label: "verdict" },
        { from: "router", to: "human", label: "if risky" },
        { from: "router", to: "audit", label: "redacted log" },
      ],
      technologyDetails: [
        {
          area: "Control Plane UI",
          stack: "React 18, TypeScript, Vite, Tailwind CSS",
          rationale: "Displays command center telemetry, approval countdowns, and audit streams with zero security logic on the client.",
        },
        {
          area: "Gateway & Real-Time",
          stack: "Node.js, TypeScript, Express, SSE",
          rationale: "Lightweight server-side enforcement proxy with live Server-Sent Events for operator visibility.",
        },
        {
          area: "Persistence & Advisory",
          stack: "PostgreSQL + Prisma ORM + Gemini Flash (Advisory)",
          rationale: "ACID audit trails and scoped policies paired with fail-safe advisory prompt-injection scanning.",
        },
      ],
      keyFeatures: [
        "Default-deny posture: unregistered agents, unknown tools, or unmatched rules fail closed (`401`/`403`).",
        "Policy supremacy: even if the advisory LLM marks a prompt clean, hard deterministic rules still block forbidden actions.",
        "Fail-safe advisory fallback: if Gemini is unreachable or times out, deterministic rules continue enforcing without crashing or failing open.",
        "Anti-replay human approvals: 300-second expiry countdown and single-use tokens invalidated atomically on decision (`409 Conflict` on replay).",
        "Redaction engine: strips API keys, passwords, and PII (`[REDACTED_SECRET]`, `[REDACTED_PII]`) prior to PostgreSQL storage.",
      ],
      myImplementation: [
        "Architected the 7-stage evaluation flow and strict boundary between advisory LLM risk signals and deterministic policy enforcement.",
        "Defined the Prisma/PostgreSQL schema for workspaces, agents, policy versions, approval queues, and redacted audit events.",
        "Built the simulated safe tool executor proxy (mock DB query, email, and git handlers) to demonstrate end-to-end interception safely.",
      ],
      challenges: [
        {
          challenge: "Preventing LLM latency or downtime from breaking gateway enforcement",
          resolution:
            "Isolated Gemini Flash strictly as an advisory input with timeout handling so deterministic rules always execute fail-closed.",
        },
        {
          challenge: "Preventing duplicate or expired human approval execution",
          resolution:
            "Used atomic database status transitions and single-use `tok_live_...` tokens with background expiry sweeping.",
        },
      ],
      tradeOffs: [
        "Deterministic rule supremacy over pure ML classification: trades adaptive fuzzy matching for predictable, auditable fail-closed behavior.",
        "Mock tool sandbox vs live SaaS connectors: keeps local testing safe without risking unintended side effects on real infrastructure.",
      ],
      testingAndResults: [
        "Verified prototype architecture, policy evaluation paths, and simulated tool execution locally in development.",
        "Documented full system architecture, security model, API contract, and real-time event specifications.",
      ],
      limitationsAndNextSteps: [
        "Currently operates as a development prototype with simulated mock tools rather than live enterprise SaaS adapters.",
        "Next: add signed webhook/HMAC verification for external tool workers and automated policy regression test suites.",
      ],
    },
  },
  {
    slug: "civora",
    index: "04",
    name: "Civora",
    tier: "product",
    category: "Android Campus Application",
    systemBadge: "ANDROID APPLICATION",
    statusLabel: "PROTOTYPE / PRE-RELEASE",
    period: "2026",
    summary:
      "Native Kotlin & Jetpack Compose campus platform unifying student timetables, academic overrides, announcements, event QR tickets, canteen food orders, mess passes, and campus bus tracking.",
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Firebase Auth", "Cloud Firestore", "Cloud Functions"],
    highlights: [
      "7 distinct role workspaces (Student, Faculty, Admin, Vendor, Driver, Mess, Maintenance) governed by Firebase custom claims",
      "Today dashboard aggregating next authoritative class, active notice, event, trip, and food order",
      "Trusted Cloud Functions workflows preventing direct client mutations on orders, tickets, and attendance",
      "Foreground bus trip tracking and expiring QR passes for campus events and mess halls",
    ],
    caveat:
      "Independently developed prototype targeting KPRIET (`Asia/Kolkata`); live Firestore production activation and institutional endorsement are not claimed.",
    repoUrl: "https://github.com/Sachinkanna07/Civora",
    includeSoftwareSchema: true,
    screenshots: [
      {
        src: "/images/projects/civora/student-today.png",
        caption: "Student Today dashboard in Android emulator (local demo environment)",
        alt: "Civora Android app Student Today screen showing next class and campus loop",
      },
      {
        src: "/images/projects/civora/student-dark.png",
        caption: "Student Profile & Dark Theme preferences in Android emulator",
        alt: "Civora Android app Profile screen in Dark mode",
      },
      {
        src: "/images/projects/civora/vendor-order.png",
        caption: "Vendor order workspace in Android emulator",
        alt: "Civora Vendor workspace order management screen",
      },
      {
        src: "/images/projects/civora/admin-workspace.png",
        caption: "Admin workspace in Android emulator",
        alt: "Civora Admin operations workspace screen",
      },
    ],
    caseStudy: {
      overview:
        "Civora is a native Android application built with Kotlin and Jetpack Compose that consolidates daily campus workflows—academic timetables, date-specific class overrides, department notices, event QR ticketing, canteen ordering, mess eligibility passes, maintenance reports, and bus trip status.",
      problem:
        "Campus workflows are typically fragmented across PDF notice boards, messaging groups, and disconnected portals, leaving students without a unified view and staff without role-isolated operational tooling.",
      solution:
        "Built a single Compose application backed by Firebase Auth custom claims, Firestore listeners, and Node 22 Cloud Functions (`functions/workflows`). Firestore rules deny direct client writes on privileged workflows so all mutations run server-side.",
      architectureSummary:
        "`data/model` defines immutable domain models; `data/repository` manages bounded Firestore listeners and callable invocations; `ui` screens consume `StateFlow` ViewModels; `functions/workflows` executes transactional server logic.",
      architectureNodes: [
        { id: "compose", label: "Jetpack Compose UI", sublabel: "7 Role Workspaces (Material 3)", layer: "client" },
        { id: "vm", label: "ViewModels & StateFlow", sublabel: "CampusGateway Interface", layer: "core" },
        { id: "auth", label: "Firebase Auth Claims", sublabel: "Server-Issued Role Tokens", layer: "core" },
        { id: "fn", label: "Cloud Functions (Node 22)", sublabel: "Orders / QR / Role Audit", layer: "core" },
        { id: "fs", label: "Cloud Firestore + Storage", sublabel: "Rules-Enforced Collections", layer: "data" },
      ],
      architectureEdges: [
        { from: "compose", to: "vm", label: "UI intents" },
        { from: "vm", to: "auth", label: "verified claim" },
        { from: "vm", to: "fn", label: "callable workflow" },
        { from: "fn", to: "fs", label: "transactional write" },
      ],
      technologyDetails: [
        {
          area: "Android UI",
          stack: "Kotlin, Jetpack Compose, Material 3, Navigation Compose",
          rationale: "Declarative multi-workspace UI with saved tab state and large-font accessibility support.",
        },
        {
          area: "Backend & Auth",
          stack: "Firebase Auth Custom Claims, Cloud Firestore, Cloud Functions (Node 22)",
          rationale: "Prevents client-side role spoofing or order price tampering via strict Firestore security rules.",
        },
      ],
      keyFeatures: [
        "Today overview resolving next class with date-specific `academicOverrides` (`CLASS` / `CANCEL`).",
        "Event registration with deterministic `eventId_userId` records, capacity locks, and ZXing QR check-in.",
        "Single-canteen food cart with server-priced integer paise totals (`pay at counter` pickup tokens).",
        "Staff lifecycle administration with named responsibility transfer and audit trail (`roleAudit`).",
      ],
      myImplementation: [
        "Adopted a lean repository/ViewModel architecture behind a `CampusGateway` abstraction for fake-backed ViewModel tests rather than over-engineering Clean Architecture layers.",
        "Enforced server-issued custom claims so email domain checks never grant staff permissions automatically.",
        "Added bounded daily JPEG upload permits for private campus report photos.",
      ],
      challenges: [
        {
          challenge: "Preventing client-side price manipulation or race conditions on capped events",
          resolution:
            "Moved order total calculation and registration capacity checks exclusively inside transactional Cloud Functions.",
        },
      ],
      tradeOffs: [
        "Repository/ViewModel structure vs multi-module Clean Architecture: faster iteration and clearer test boundaries via `CampusGateway`.",
        "External Maps directions link instead of in-app Google Maps SDK: avoids managing an extra Maps SDK key for basic campus locations.",
      ],
      testingAndResults: [
        "Validated emulator demo flows across Student, Vendor, Faculty, Maintenance, and Admin workspaces (API 35 screenshots documented in repo).",
      ],
      limitationsAndNextSteps: [
        "Live Firestore production API remains disabled and institutional endorsement is not claimed.",
        "Release signing and Play Store publication remain separate human release gates.",
      ],
    },
  },
  {
    slug: "kish",
    index: "05",
    name: "KISH",
    tier: "product",
    category: "Agricultural Procurement Platform",
    systemBadge: "PROCUREMENT SYSTEM",
    statusLabel: "INTERACTIVE DEMO",
    period: "2026",
    summary:
      "Bilingual agricultural procurement interface supporting crop booking, queue tracking, weight and grading workflows, and digital receipt generation for collection centers.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    highlights: [
      "Bilingual interface tailored for accessible farmer and procurement operator workflows",
      "End-to-end slot booking, weighbridge queue tracking, grading, and receipt generation",
    ],
    caveat:
      "Current live demo runs on local device state with simulated procurement operations.",
    repoUrl: "https://github.com/Sachinkanna07/Kish",
    demoUrl: "https://kish-app.vercel.app",
    includeSoftwareSchema: true,
    caseStudy: {
      overview:
        "KISH is a bilingual frontend procurement interface demonstrating structured slot booking, weighbridge queue visibility, quality grading entry, and receipt issuance for agricultural collection centers.",
      problem:
        "Unstructured crop arrival queues and paper-only weight/grading slips cause long wait times, language friction, and opaque payout records at procurement centers.",
      solution:
        "Designed a responsive, bilingual React + TypeScript application guiding both farmers and center operators through booking, queue progression, grading capture, and printable/digital receipts.",
      architectureSummary:
        "Client-side React + TypeScript state architecture persisted in local browser storage so stakeholders can test every step interactively with zero backend setup.",
      architectureNodes: [
        { id: "ui", label: "Bilingual React UI", sublabel: "Farmer & Operator Views", layer: "client" },
        { id: "workflow", label: "Procurement State Machine", sublabel: "Booking -> Queue -> Grade -> Receipt", layer: "core" },
        { id: "local", label: "Local Device State", sublabel: "Simulated Persistence", layer: "data" },
      ],
      architectureEdges: [
        { from: "ui", to: "workflow", label: "actions" },
        { from: "workflow", to: "local", label: "state updates" },
      ],
      technologyDetails: [
        {
          area: "Frontend",
          stack: "React, TypeScript, Tailwind CSS",
          rationale: "Strict TypeScript interfaces enforce valid transitions across booking, weighing, and receipt states.",
        },
      ],
      keyFeatures: [
        "Language switcher supporting accessible bilingual terminology.",
        "Collection slot booking and live queue-position simulation.",
        "Weight/moisture grading inputs calculating receipt summaries.",
      ],
      myImplementation: [
        "Modeled the multi-stage procurement state transitions in TypeScript and deployed the interactive demo on Vercel.",
      ],
      challenges: [
        {
          challenge: "Keeping multi-step weighing and grading forms clear on small mobile screens",
          resolution:
            "Broken down into step-focused cards with clear visual status badges and bilingual labels.",
        },
      ],
      tradeOffs: [
        "Local browser state vs remote backend: enables instant offline-friendly demonstration while deferring multi-user persistence and weighbridge hardware integration.",
      ],
      testingAndResults: [
        "Live interactive demo deployed and accessible at `kish-app.vercel.app`.",
      ],
      limitationsAndNextSteps: [
        "Uses simulated local device data; real deployment would require authenticated operator APIs and database persistence.",
      ],
    },
  },
  {
    slug: "solvynk",
    index: "06",
    name: "Solvynk / BuildSocial",
    tier: "archive",
    category: "Builder & Problem-Solving Platform Prototype",
    systemBadge: "WEB PROTOTYPE",
    statusLabel: "PROTOTYPE",
    period: "2025–2026",
    summary:
      "Problem-solving and builder showcase platform where challengers post structured requirements and indie developers link working project solutions.",
    stack: ["HTML5", "CSS3", "JavaScript", "TypeScript"],
    highlights: [
      "Structured problem requirements paired with builder solution coverage and BuildLog updates",
      "Iterative frontend prototype and product/architecture specification exploration",
    ],
    caveat: "Prototype built with demonstration workflows.",
    repoUrl: "https://github.com/Sachinkanna07/solvynk",
    caseStudy: {
      overview:
        "Solvynk (also explored as BuildSocial) is a builder-and-problem discovery prototype connecting real-world problem statements with indie developer solutions and incremental BuildLogs.",
      problem:
        "Student portfolios often showcase isolated toy apps without tying them to concrete requirements or verifiable problem ownership.",
      solution:
        "Specified and prototyped structured Problem Cards, Solution Coverage matrices, Project Passports, and BuildLog timelines with Playwright-verified prototype checks.",
      architectureSummary:
        "Modular static/prototype bundle with typed core domain helpers, UI component packages, and Playwright functional/responsive test specs (`solvynk-v4`).",
      architectureNodes: [
        { id: "ui", label: "Builder Web UI", sublabel: "Problems / Solutions / Passports", layer: "client" },
        { id: "core", label: "Domain Validation", sublabel: "Zod Schemas & Coverage Matrix", layer: "core" },
        { id: "demo", label: "Demo State Store", sublabel: "Prototype Fixture Data", layer: "data" },
      ],
      architectureEdges: [
        { from: "ui", to: "core" },
        { from: "core", to: "demo" },
      ],
      technologyDetails: [
        {
          area: "Web & Specs",
          stack: "HTML5, CSS3, JavaScript, TypeScript, Zod, Playwright",
          rationale: "Validated layout, accessibility (`axe-core`), and demo flows before full backend investment.",
        },
      ],
      keyFeatures: [
        "Problem-to-solution coverage mapping showing which requirements a build satisfies.",
        "Project Passport metadata & chronological BuildLog updates.",
      ],
      myImplementation: [
        "Authored product specs, security invariants, and prototype build/test tooling across iterative snapshots.",
      ],
      challenges: [
        {
          challenge: "Preventing scope creep across GitHub OAuth, moderation queues, and analytics",
          resolution:
            "Separated strict MVP boundaries (`MVP` vs `LATER` vs `NO`) in `01_PRODUCT_SPEC.md` and validated the frontend prototype first.",
        },
      ],
      tradeOffs: [
        "Prototype demo state instead of live multi-tenant Postgres hosting to validate UX ergonomics early.",
      ],
      testingAndResults: [
        "Included Playwright specs for demo state, design system, and responsive viewports in the `solvynk-v4` iteration.",
      ],
      limitationsAndNextSteps: [
        "Runs on demonstration data rather than live GitHub App authentication and hosted PostgreSQL.",
      ],
    },
  },
  {
    slug: "terrafarm",
    index: "07",
    name: "TerraFarm",
    tier: "archive",
    category: "Urban Rooftop Farming Marketplace Concept",
    systemBadge: "CONCEPT + PATENT CONTEXT",
    statusLabel: "PROTOTYPE",
    period: "2025",
    summary:
      "Full-stack concept connecting urban terrace owners with aspiring growers for space discovery, rental scheduling, and cultivation workflows.",
    stack: ["React", "Flask", "SQLite", "OAuth 2.0"],
    highlights: [
      "Terrace listing, availability booking, and location-based browsing prototype",
      "Associated with published Indian patent application 202541107144 A (team filing)",
    ],
    caveat: "Academic and prototype marketplace concept.",
    repoUrl: "https://github.com/Sachinkanna07/TerraFarm",
    screenshots: [
      {
        src: "/images/projects/terrafarm/system-architecture.png",
        caption: "TerraFarm System Architecture diagram from project records",
        alt: "TerraFarm system architecture diagram",
      },
      {
        src: "/images/projects/terrafarm/flow-diagram.png",
        caption: "TerraFarm application workflow diagram from project records",
        alt: "TerraFarm workflow diagram",
      },
    ],
    caseStudy: {
      overview:
        "TerraFarm explores a marketplace connecting unused urban residential/commercial terraces with aspiring urban growers for short-term cultivation bookings.",
      problem:
        "Urban residents interested in small-scale growing often lack cultivable space while rooftop areas remain underutilized.",
      solution:
        "Built a React + Flask + SQLite prototype supporting terrace listings, availability/rental terms, Google OAuth login exploration, and booking records.",
      architectureSummary:
        "Vite/React frontend communicating with a Python Flask API (`app.py`) backed by SQLAlchemy/SQLite (`terrafarm.db`) and Authlib OAuth.",
      architectureNodes: [
        { id: "react", label: "React Frontend", sublabel: "Browse / List / Book Terrace", layer: "client" },
        { id: "flask", label: "Flask Backend", sublabel: "Authlib OAuth + REST Routes", layer: "core" },
        { id: "sqlite", label: "SQLAlchemy / SQLite", sublabel: "Listings, Bids & Bookings", layer: "data" },
      ],
      architectureEdges: [
        { from: "react", to: "flask", label: "REST JSON" },
        { from: "flask", to: "sqlite", label: "ORM" },
      ],
      technologyDetails: [
        {
          area: "Full-Stack Prototype",
          stack: "React, Python Flask, SQLAlchemy, SQLite, Authlib",
          rationale: "Rapid iteration on relational booking/listing models and OAuth redirect validation.",
        },
      ],
      keyFeatures: [
        "Terrace owner listing registration, pricing terms, and booking workflows.",
        "Google OAuth 2.0 callback state/nonce CSRF validation in Flask.",
      ],
      myImplementation: [
        "Built the Flask backend models (`User`, `TerraceListing`, `TerraceBooking`) and hardened local OAuth callback URL validation.",
      ],
      challenges: [
        {
          challenge: "Preventing open-redirect abuse on OAuth callback parameters",
          resolution:
            "Restricted the optional `cb` parameter in `login_google()` to explicit localhost HTTP schemes during development.",
        },
      ],
      tradeOffs: [
        "SQLite and local development session config (`SESSION_COOKIE_SECURE=False`) kept iteration fast but requires production HTTPS hardening before public launch.",
      ],
      testingAndResults: [
        "Tested local Flask client and OAuth flows; documented architecture alongside published Indian Patent Application 202541107144 A.",
      ],
      limitationsAndNextSteps: [
        "Prototype concept only; real payments, structural safety audits, and legal lease agreements are out of scope.",
      ],
    },
  },
  {
    slug: "smart-scheduler",
    index: "08",
    name: "Smart Scheduler",
    tier: "archive",
    category: "Timetable Generation & Conflict Detection",
    systemBadge: "SCHEDULING TOOL",
    statusLabel: "PROJECT",
    period: "2025",
    summary:
      "Automated academic timetable generator with constraint checking and faculty/room conflict detection.",
    stack: ["React", "Python", "Flask"],
    highlights: [
      "Constraint validation preventing overlapping room, faculty, and cohort allocations",
    ],
    caveat: "Academic scheduling utility prototype.",
    repoUrl: "https://github.com/Sachinkanna07/Smart-Scheduler",
    caseStudy: {
      overview:
        "Smart Scheduler automates college timetable generation while checking room, faculty, and student cohort constraints to flag scheduling collisions.",
      problem:
        "Manual spreadsheet timetabling frequently introduces double-booked classrooms or overlapping faculty slots.",
      solution:
        "Created a React + Flask scheduling tool that evaluates slot assignments against hard conflict rules before rendering the weekly grid.",
      architectureSummary:
        "React frontend submitting courses, faculty, and room constraints to a Python/Flask conflict-checking backend.",
      architectureNodes: [
        { id: "ui", label: "React Grid UI", sublabel: "Constraint & Timetable Views", layer: "client" },
        { id: "api", label: "Flask Scheduler", sublabel: "Conflict & Slot Solver", layer: "core" },
      ],
      architectureEdges: [{ from: "ui", to: "api", label: "constraints JSON" }],
      technologyDetails: [
        {
          area: "Web Stack",
          stack: "React, Python, Flask",
          rationale: "Clean separation between constraint-checking logic in Python and interactive schedule rendering.",
        },
      ],
      keyFeatures: [
        "Automated clash detection across faculty, classroom, and time-slot tuples.",
        "Structured weekly grid visualization.",
      ],
      myImplementation: [
        "Implemented the core conflict detection rules and React schedule views.",
      ],
      challenges: [
        {
          challenge: "Modeling multi-hour lab blocks alongside single-hour lectures",
          resolution:
            "Represented time slots uniformly so contiguous blocks check every covered period for collisions.",
        },
      ],
      tradeOffs: [
        "Greedy/heuristic constraint placement over heavy ILP solvers: keeps generation instant for medium departments though global optimality isn't guaranteed.",
      ],
      testingAndResults: [
        "Validated collision detection across sample department course inputs.",
      ],
      limitationsAndNextSteps: [
        "Academic utility prototype; multi-campus soft preference weighting is a future improvement.",
      ],
    },
  },
  {
    slug: "college-event-registration-portal",
    index: "09",
    name: "College Event Registration Portal",
    tier: "archive",
    category: "Student Event & Seat Allocation System",
    systemBadge: "JAVA WEB APP",
    statusLabel: "PROJECT",
    period: "2025",
    summary:
      "Java Servlets and JSP web portal managing student event discovery, registration forms, and database-backed seat allocation.",
    stack: ["Java", "Servlets", "JSP", "MySQL"],
    highlights: [
      "Server-rendered JSP flows backed by relational MySQL seat capacity tracking",
    ],
    caveat: "Coursework/campus utility project.",
    repoUrl: "https://github.com/Sachinkanna07/college-event-registration-portal",
    caseStudy: {
      overview:
        "A classic Java EE web application built with Servlets, JSP, and MySQL for browsing campus events, registering participants, and enforcing seat capacity limits.",
      problem:
        "Manual Google Forms for college events fail to enforce real-time seat limits or prevent duplicate registrations cleanly.",
      solution:
        "Built JDBC-backed Servlets and JSP views with relational MySQL constraints checking available seats before confirming student registration.",
      architectureSummary:
        "MVC-style Servlet controllers processing HTTP form submissions, querying MySQL via JDBC, and forwarding state to JSP templates.",
      architectureNodes: [
        { id: "jsp", label: "JSP Views", sublabel: "Event Catalog & Forms", layer: "client" },
        { id: "servlet", label: "Java Servlets", sublabel: "Registration & Seat Logic", layer: "core" },
        { id: "mysql", label: "MySQL Database", sublabel: "Events & Registrations", layer: "data" },
      ],
      architectureEdges: [
        { from: "jsp", to: "servlet" },
        { from: "servlet", to: "mysql", label: "JDBC" },
      ],
      technologyDetails: [
        {
          area: "Backend Stack",
          stack: "Java, Servlets, JSP, MySQL (JDBC)",
          rationale: "Strengthened foundational understanding of HTTP request lifecycles, server-side rendering, and relational SQL without heavy framework magic.",
        },
      ],
      keyFeatures: [
        "Event listing, student registration, and database-backed seat decrement.",
      ],
      myImplementation: [
        "Wrote Servlet request handlers, JDBC prepared statements, and MySQL table schemas.",
      ],
      challenges: [
        {
          challenge: "Preventing SQL injection and seat over-allocation on form submits",
          resolution:
            "Used parameterized `PreparedStatement` calls and capacity checks before insert.",
        },
      ],
      tradeOffs: [
        "Server-rendered JSP vs SPA: simpler deployment on Apache Tomcat while trading modern client interactivity.",
      ],
      testingAndResults: [
        "Verified locally on Apache Tomcat + MySQL.",
      ],
      limitationsAndNextSteps: [
        "Coursework/campus utility project; lacks SSO authentication and QR attendance scanning (later built into Civora).",
      ],
    },
  },
  {
    slug: "plant-disease-diagnosis",
    index: "10",
    name: "Plant Disease Diagnosis",
    tier: "archive",
    category: "Symptom-Based Plant Diagnostic App",
    systemBadge: "DIAGNOSTIC APP",
    statusLabel: "PROJECT",
    period: "2025",
    summary:
      "Web application matching observed plant leaf and crop symptoms to candidate diseases and treatment guidance.",
    stack: ["Python", "Flask", "React"],
    highlights: [
      "Symptom-matching lookup workflow paired with actionable care recommendations",
    ],
    caveat: "Rule/symptom-matching prototype; not an agronomic diagnostic substitute.",
    repoUrl: "https://github.com/Sachinkanna07/Plant-Disease-Diagnosis",
    caseStudy: {
      overview:
        "A web utility helping users select a plant species and observed visual symptoms to surface matching plant diseases and structured care steps.",
      problem:
        "Growers often struggle to map non-technical leaf symptoms (spots, wilting, discoloration) to potential causes quickly.",
      solution:
        "Built a React symptom-checker interface backed by a Python Flask diagnosis API and seeded SQLite/Python plant-disease knowledge base.",
      architectureSummary:
        "React SPA (`PlantSelection`, `SymptomChecker`, `DiagnosisResults`, `TreatmentRecommendations`) querying Flask routes (`diagnosis.py`, `plant.py`, `seed_database.py`).",
      architectureNodes: [
        { id: "ui", label: "React Symptom Checker", sublabel: "Plant & Symptom Selection", layer: "client" },
        { id: "flask", label: "Flask Diagnosis API", sublabel: "Symptom Scoring & Matching", layer: "core" },
        { id: "db", label: "Seeded Disease DB", sublabel: "Symptoms & Treatments", layer: "data" },
      ],
      architectureEdges: [
        { from: "ui", to: "flask" },
        { from: "flask", to: "db" },
      ],
      technologyDetails: [
        {
          area: "Application Stack",
          stack: "React, Python, Flask",
          rationale: "Fast symptom lookup and structured treatment presentation without requiring heavy CV inference servers.",
        },
      ],
      keyFeatures: [
        "Guided plant selection, multi-symptom checklist, ranked candidate diseases, and treatment notes.",
      ],
      myImplementation: [
        "Structured the seeded plant/symptom mapping and built both the Flask diagnosis endpoint and React result cards.",
      ],
      challenges: [
        {
          challenge: "Handling overlapping symptoms across multiple fungal or bacterial conditions",
          resolution:
            "Returned ranked matches with symptom match ratios rather than forcing a single deterministic label.",
        },
      ],
      tradeOffs: [
        "Structured symptom matching vs computer-vision leaf classification: avoids unreliable dataset overfitting on small sample sets, though it relies on accurate user symptom observation.",
      ],
      testingAndResults: [
        "Verified lookup and treatment recommendations across seeded plant profiles locally.",
      ],
      limitationsAndNextSteps: [
        "Educational prototype; not a validated agricultural diagnostic tool.",
      ],
    },
  },
  {
    slug: "sachin-ai-chat",
    index: "11",
    name: "Sachin AI Chat",
    tier: "archive",
    category: "LLM Q&A Assistant",
    systemBadge: "AI UTILITY",
    statusLabel: "PROJECT",
    period: "2025",
    summary:
      "Interactive Python and Streamlit question-and-answer chatbot powered by the Gemini API.",
    stack: ["Python", "Streamlit", "Gemini API"],
    highlights: [
      "Conversational prompt interface exploring Gemini API integration and response streaming",
    ],
    caveat: "Early applied AI exploration project.",
    repoUrl: "https://github.com/Sachinkanna07/AI-app",
    caseStudy: {
      overview:
        "An early applied AI project built with Python, Streamlit, and `google-generativeai` to experiment with conversational Gemini prompts, persona instructions, and rapid UI prototyping.",
      problem:
        "Needed a fast testbed to explore Gemini API prompt behavior, system instructions, and session state handling in Python.",
      solution:
        "Built a lightweight Streamlit chat application storing turn history in session state and dispatching prompts to Gemini.",
      architectureSummary:
        "Single-process Streamlit app reading API credentials from environment config and invoking the Gemini SDK.",
      architectureNodes: [
        { id: "st", label: "Streamlit Chat UI", sublabel: "Session State History", layer: "client" },
        { id: "gemini", label: "Gemini API SDK", sublabel: "Prompt & Response", layer: "external" },
      ],
      architectureEdges: [{ from: "st", to: "gemini", label: "HTTPS API" }],
      technologyDetails: [
        {
          area: "AI Prototype",
          stack: "Python, Streamlit, google-generativeai",
          rationale: "Minimal boilerplate for testing prompt structures and conversational UX.",
        },
      ],
      keyFeatures: [
        "Conversational Q&A interface with prompt templates and session history.",
      ],
      myImplementation: [
        "Built the Streamlit interface and integrated Gemini API calls with environment-variable key loading.",
      ],
      challenges: [
        {
          challenge: "Managing long conversation context without bloating API requests",
          resolution:
            "Highlighted the core problem—ephemeral unindexed chat history—that later motivated designing ContextOS.",
        },
      ],
      tradeOffs: [
        "Streamlit session memory vs persistent retrieval: great for quick experiments, inadequate for long-term multi-session memory.",
      ],
      testingAndResults: [
        "Verified conversational flows locally in Streamlit.",
      ],
      limitationsAndNextSteps: [
        "Early exploration prototype superseded architecturally by ContextOS.",
      ],
    },
  },
];

export const featuredProjects = projects.filter((p) => p.tier === "featured");
export const productProjects = projects.filter((p) => p.tier === "product");
export const archiveProjects = projects.filter((p) => p.tier === "archive");

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return projects.find((p) => p.slug === slug);
}
