export type ProjectTier = "featured" | "product" | "archive";
export type TechnicalDepth = "brief" | "systems" | "deep";
export type ProjectStatusKind =
  | "LIVE"
  | "DEMO"
  | "SOURCE"
  | "ANDROID"
  | "LOCAL"
  | "PROTOTYPE"
  | "PLANNED";
export type RepoVisibility = "public" | "private";
export type DeploymentVisibility =
  | "public-live"
  | "sso-protected"
  | "local-only"
  | "android-build"
  | "none";

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: "client" | "core" | "data" | "external";
  responsibility: string;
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
  dataFlow: string[];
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
  isFlagship: boolean;
  category: string;
  systemBadge: string;
  statusLabel: string;
  statusKind: ProjectStatusKind;
  repoVisibility: RepoVisibility;
  deploymentVisibility: DeploymentVisibility;
  period: string;
  problemLine: string;
  builtLine: string;
  summary: string;
  depthDescriptions: Record<TechnicalDepth, string>;
  stack: string[];
  highlights: string[];
  caveat: string;
  repoUrl?: string;
  demoUrl?: string;
  releaseUrl?: string;
  includeSoftwareSchema?: boolean;
  labAnchor?: string;
  labLabel?: string;
  screenshots?: ProjectScreenshot[];
  caseStudy: CaseStudyContent;
}

export const projects: PortfolioProject[] = [
  {
    slug: "giggle-gallery",
    index: "01",
    name: "Giggle Gallery",
    tier: "featured",
    isFlagship: true,
    category: "Full-Stack Art Marketplace",
    systemBadge: "FULL-STACK MARKETPLACE",
    statusLabel: "DEPLOYED MVP · TEST-MODE PAYMENTS",
    statusKind: "LIVE",
    repoVisibility: "public",
    deploymentVisibility: "public-live",
    period: "2026",
    problemLine:
      "Client-heavy marketplace prototypes often trust browser price totals, expose unmoderated uploads, or oversell limited editions during concurrent checkout retries.",
    builtLine:
      "Engineered a role-scoped Next.js + Neon PostgreSQL art marketplace with UUID Vercel Blob upload intents, single-edition auctions, and an idempotent Razorpay test-mode checkout finalizer.",
    summary:
      "Full-stack art marketplace with buyer, seller, and admin roles, Auth.js authentication, server-scoped Blob uploads, moderation queues, auctions, and idempotent Razorpay test-mode checkout.",
    depthDescriptions: {
      brief:
        "Curated art marketplace where buyers discover works by mood, approved sellers upload and fulfill orders, and admins moderate listings.",
      systems:
        "Next.js App Router + Neon PostgreSQL (Drizzle ORM) enforcing published-only public queries, short-lived Vercel Blob upload intents, and integer-paise checkout.",
      deep:
        "Unifies same-origin browser payment verification and raw-body Razorpay webhooks behind one row-locked PostgreSQL finalizer (`FOR UPDATE` pattern) that decrements stock conditionally or records conflict refunds.",
    },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Razorpay"],
    highlights: [
      "Server-owned role boundaries for Buyer, Seller, and Admin workflows",
      "UUID-scoped Vercel Blob upload intents (MIME allowlist, 12 MB limit, seller prefix)",
      "Shared idempotent payment finalizer across browser callbacks and raw-body webhooks",
      "Single-edition auction module with row-locked append-only bids & 24h settlement",
    ],
    caveat:
      "Payments run strictly in Razorpay test mode; live merchant onboarding and production ₹1 payment gates remain unexecuted.",
    repoUrl: "https://github.com/Sachinkanna07/Giggle-Gallery",
    demoUrl: "https://giggle-gallery-pi.vercel.app",
    includeSoftwareSchema: true,
    labAnchor: "/systems#giggle-gallery-lab",
    labLabel: "Open Marketplace Demo",
    screenshots: [
      {
        src: "/images/projects/giggle-gallery/marketplace-home.png",
        caption: "Live Giggle Gallery marketplace storefront and mood-driven art discovery grid",
        alt: "Giggle Gallery live marketplace homepage",
      },
      {
        src: "/images/projects/giggle-gallery/artwork-detail.png",
        caption: "Artwork detail view with pricing, edition availability, and cart actions",
        alt: "Giggle Gallery artwork detail page",
      },
      {
        src: "/images/projects/giggle-gallery/midnight-tide.png",
        caption: "Seeded artwork asset ('Midnight Tide') from repository public/",
        alt: "Midnight Tide sample artwork from Giggle Gallery",
      },
      {
        src: "/images/projects/giggle-gallery/blue-thread.png",
        caption: "Seeded artwork asset ('Blue Thread') from repository public/",
        alt: "Blue Thread sample artwork from Giggle Gallery",
      },
    ],
    caseStudy: {
      overview:
        "Giggle Gallery is a production-oriented art marketplace MVP built with Next.js App Router, Drizzle ORM, and Neon PostgreSQL. It pairs mood-driven discovery with persistent favorites/carts, moderated seller publishing, test-mode Razorpay checkout, and fulfillment.",
      problem:
        "Client-heavy marketplace prototypes often trust browser totals, expose unmoderated images, or oversell limited-edition works during concurrent checkout or duplicate webhook retries.",
      solution:
        "Enforced server-owned identity, published-only catalog boundaries, seller-scoped Vercel Blob upload tokens, and a unified PostgreSQL-locked payment finalizer shared by browser callbacks and webhooks.",
      architectureSummary:
        "Next.js Server Components & Route Handlers backed by Auth.js Google OAuth, Neon PostgreSQL + Drizzle ORM, Vercel Blob upload authorization, Razorpay test-mode orders/webhooks, and Resend email verification.",
      dataFlow: [
        "1. Visitor filters published catalog via URL-encoded query parameters",
        "2. Approved seller requests UUID upload intent -> uploads directly to Vercel Blob",
        "3. Admin reviews submission -> artwork transitions to PUBLISHED",
        "4. Buyer checkout recalculates exact integer paise total from PostgreSQL",
        "5. Signed Razorpay callback or verified raw-body webhook triggers shared finalizer",
        "6. Locked payment row conditionally decrements stock and updates seller payout/order",
      ],
      architectureNodes: [
        {
          id: "ui",
          label: "Next.js App Router",
          sublabel: "Buyer / Seller / Admin",
          layer: "client",
          responsibility: "Renders catalog, persistent cart, auctions, and role dashboards without exposing private admin or seller revenue fields.",
        },
        {
          id: "auth",
          label: "Auth.js Role Guard",
          sublabel: "Session + Status Check",
          layer: "core",
          responsibility: "Derives user/seller IDs strictly from verified server sessions and rechecks active account status on writes.",
        },
        {
          id: "finalizer",
          label: "Checkout & Finalizer",
          sublabel: "Idempotent Paise Logic",
          layer: "core",
          responsibility: "Computes authoritative prices in integer paise and reconciles callback/webhook completion once per payment.",
        },
        {
          id: "db",
          label: "Neon PostgreSQL",
          sublabel: "Drizzle + Row Locks",
          layer: "data",
          responsibility: "Stores users, artworks, upload intents, orders, payments, auction bids, and durable webhook event claims.",
        },
        {
          id: "blob",
          label: "Vercel Blob",
          sublabel: "Scoped Upload Intents",
          layer: "external",
          responsibility: "Accepts JPG/PNG/WebP uploads up to 12 MB only for the exact server-issued seller pathname.",
        },
        {
          id: "razorpay",
          label: "Razorpay (Test)",
          sublabel: "Orders + Webhooks",
          layer: "external",
          responsibility: "Creates test-mode provider orders and delivers HMAC-signed payment/webhook verification payloads.",
        },
      ],
      architectureEdges: [
        { from: "ui", to: "auth", label: "session" },
        { from: "auth", to: "finalizer", label: "authorized" },
        { from: "finalizer", to: "db", label: "locked tx" },
        { from: "ui", to: "blob", label: "upload token" },
        { from: "razorpay", to: "finalizer", label: "HMAC webhook" },
      ],
      technologyDetails: [
        {
          area: "App & Security",
          stack: "Next.js App Router, TypeScript, Auth.js, CSP headers",
          rationale: "Keeps unpublished items and internal moderation metadata strictly on the server.",
        },
        {
          area: "Database & Money",
          stack: "Neon PostgreSQL, Drizzle ORM, Integer Paise",
          rationale: "Prevents floating-point rounding bugs and supports transactional row locks on inventory and auctions.",
        },
      ],
      keyFeatures: [
        "Multi-facet URL-restorable search (mood, style, medium, color, year, price, sort).",
        "Guarded Blob upload intents tied to seller account, MIME allowlist, and expiry.",
        "Single-edition auctions with append-only row-locked bids and 24-hour winner checkout.",
        "Least-privilege seller fulfillment preventing cross-seller or backward status jumps.",
      ],
      myImplementation: [
        "Designed the PostgreSQL/Drizzle schema for seller onboarding, upload intents, orders, payouts, and auctions.",
        "Unified browser signature verification and raw-body Razorpay webhooks behind one idempotent finalization service.",
        "Wrote Vitest suites covering pricing, signature verification, webhook deduplication, and cart unavailable states.",
      ],
      challenges: [
        {
          challenge: "Simultaneous browser callback and webhook delivery",
          resolution: "Claimed durable webhook event IDs and locked the payment record so duplicate completions return the confirmed order without double-decrementing stock.",
        },
        {
          challenge: "Rejected or sold-out artworks inside existing buyer carts",
          resolution: "Retained unavailable cart history with clear explanations and removal controls instead of crashing checkout.",
        },
      ],
      tradeOffs: [
        "Order-level fulfillment blocks transitions on mixed-seller orders rather than mutating another seller's line item.",
        "Visible-tab polling for auction detail instead of WebSockets simplifies serverless hosting while keeping server clocks authoritative.",
      ],
      testingAndResults: [
        "Verified via Vitest unit suites, TypeScript, ESLint, production `next build`, and Vercel deployment (`giggle-gallery-pi.vercel.app`).",
      ],
      limitationsAndNextSteps: [
        "Operates in Razorpay test mode; no user count, revenue, or live payment completion is claimed.",
      ],
    },
  },
  {
    slug: "contextos",
    index: "02",
    name: "ContextOS",
    tier: "featured",
    isFlagship: true,
    category: "Local-First AI Memory & Retrieval Runtime",
    systemBadge: "AI MEMORY ENGINE",
    statusLabel: "PRERELEASE · v1.0.0-rc4",
    statusKind: "LOCAL",
    repoVisibility: "public",
    deploymentVisibility: "local-only",
    period: "2026",
    problemLine:
      "Long LLM conversation histories waste context tokens, re-inject stale or contradictory facts, and lock personal knowledge inside vendor clouds without inspectable retrieval.",
    builtLine:
      "Built a local-first Python + SQLite v7 memory runtime with secret scanning, slot-key temporal resolution, hybrid BM25 + dense RRF retrieval, knapsack context compilation, and STDIO MCP tools.",
    summary:
      "Local-first, model-independent AI memory runtime with temporal lifecycle tracking, privacy scanning, hybrid BM25 + dense retrieval, token-aware context compilation, CLI, FastAPI daemon, and optional STDIO MCP server.",
    depthDescriptions: {
      brief:
        "Stores long-term personal/project facts locally in SQLite so AI tools receive relevant, non-stale context without relying on cloud chat history.",
      systems:
        "FastAPI loopback daemon wired via wire_services(): ingests text through PatternSecretScanner and TemporalMemoryService, rebuilds BM25 + dense vector indexes, fuses scores via RRF, and packs facts under a token budget.",
      deep:
        "SQLite Schema v7 (WAL) separates append-only provenance events, slot-key supersession peers, and measurement-basis telemetry (APPROXIMATED vs cl100k_base). Opt-in 3-hop graph augmentation stays disabled by default after synthetic Recall@5 dropped 0.950 -> 0.600.",
    },
    stack: ["Python", "SQLite", "FastAPI", "BM25 + Dense", "MCP"],
    highlights: [
      "Slot-key temporal lifecycle (supersession, contradiction, coexistence)",
      "Hybrid BM25 lexical + dense retrieval merged with Reciprocal Rank Fusion (RRF)",
      "PatternSecretScanner pre-persistence privacy boundary & terminal sanitization",
      "Token-budget knapsack Context Compiler & `contextos inspect` explainability",
      "813 passing tests documented for the v1.0.0-rc4 prerelease",
    ],
    caveat:
      "Benchmark metrics reflect controlled local synthetic corpora (100 and 1,000 records); answer quality and cloud billing reductions are not claimed.",
    repoUrl: "https://github.com/Sachinkanna07/ContextOS",
    releaseUrl: "https://github.com/Sachinkanna07/ContextOS/releases/tag/v1.0.0-rc4",
    includeSoftwareSchema: true,
    labAnchor: "/systems#contextos-lab",
    labLabel: "Open ContextOS Lab",
    caseStudy: {
      overview:
        "ContextOS is a single-machine, model-independent AI memory runtime—not a chatbot or hosted SaaS account. It accepts activity through a privacy boundary, resolves temporal state, persists durable memories in SQLite, and compiles bounded context for Ollama or opt-in cloud adapters.",
      problem:
        "Long raw conversation transcripts waste context tokens and re-inject outdated or contradictory facts. Relying on a single LLM vendor's hosted memory also locks knowledge away without inspectable retrieval or local privacy controls.",
      solution:
        "Built a local loopback FastAPI daemon and CLI (`contextos`) backed by SQLite Schema v7. Writes pass through secret scanning and temporal state resolution; reads synchronize BM25 + dense indexes, fuse ranks via RRF, and compile provenance-backed facts under a strict token budget.",
      architectureSummary:
        "`wire_services()` composes repositories, privacy/temporal services, ephemeral retrieval indexes, optional graph projection, knapsack optimizer, context compiler, model router, telemetry, and STDIO MCP permissions.",
      dataFlow: [
        "1. CLI / REST / STDIO MCP submits memory text or query",
        "2. PatternSecretScanner rejects, quarantines, or redacts credential shapes",
        "3. TemporalMemoryService resolves active vs superseded slot-key peers",
        "4. SQLite Schema v7 (WAL) commits durable memory & provenance event",
        "5. Query syncs BM25 + dense indexes and merges via RRF",
        "6. Knapsack optimizer & Context Compiler emit bounded facts to Model Router",
      ],
      architectureNodes: [
        {
          id: "entry",
          label: "CLI / API / MCP",
          sublabel: "contextos + STDIO MCP",
          layer: "client",
          responsibility:
            "Exposes CLI commands (`remember`, `inspect`, `ask`, `stats`), loopback FastAPI endpoints, and permission-scoped STDIO MCP tools.",
        },
        {
          id: "privacy",
          label: "Privacy Boundary",
          sublabel: "PatternSecretScanner",
          layer: "core",
          responsibility:
            "Scans incoming text for credential shapes before persistence and strips control/ANSI sequences on terminal output.",
        },
        {
          id: "temporal",
          label: "Temporal Service",
          sublabel: "Slot-Key Resolution",
          layer: "core",
          responsibility:
            "Checks same-subject/property peers so superseded facts drop out of default `current` scope queries while preserving history.",
        },
        {
          id: "sqlite",
          label: "SQLite (v7 WAL)",
          sublabel: "Memories & Telemetry",
          layer: "data",
          responsibility:
            "Stores memories, relations, provenance events, connector cursors, and model telemetry grouped by tokenizer basis.",
        },
        {
          id: "hybrid",
          label: "Hybrid Retrieval",
          sublabel: "BM25 + Dense + RRF",
          layer: "core",
          responsibility:
            "Rebuilds ephemeral BM25 and dense vector indexes from persisted-memory fingerprints and merges rankings via Reciprocal Rank Fusion.",
        },
        {
          id: "compiler",
          label: "Context Compiler",
          sublabel: "Knapsack + Provenance",
          layer: "core",
          responsibility:
            "Selects candidate memories within token limits and compiles non-redundant facts with inspection traces.",
        },
        {
          id: "router",
          label: "Model Router",
          sublabel: "Ollama / Cloud Opt-In",
          layer: "external",
          responsibility:
            "Dispatches compiled context to local Ollama or explicit consent-gated OpenAI, Anthropic, and Gemini HTTP adapters.",
        },
      ],
      architectureEdges: [
        { from: "entry", to: "privacy", label: "ingest" },
        { from: "privacy", to: "temporal", label: "clean" },
        { from: "temporal", to: "sqlite", label: "commit" },
        { from: "sqlite", to: "hybrid", label: "sync" },
        { from: "hybrid", to: "compiler", label: "RRF hits" },
        { from: "compiler", to: "router", label: "compiled" },
      ],
      technologyDetails: [
        {
          area: "Runtime & Concurrency",
          stack: "Python 3.13, FastAPI, msvcrt / flock OS locks",
          rationale: "Single-machine loopback daemon with startup lock serialization and verified listener PID ownership.",
        },
        {
          area: "Persistence",
          stack: "SQLite Schema v7 (WAL mode)",
          rationale: "Zero-config embedded ACID storage for memories, temporal links, and telemetry.",
        },
        {
          area: "Retrieval & Selection",
          stack: "BM25 + Hashed/Dense Vectors + RRF + Knapsack",
          rationale: "Pairs exact lexical matching with semantic proximity without heavyweight mandatory downloads.",
        },
      ],
      keyFeatures: [
        "Pre-persistence credential scanning (`PatternSecretScanner`) and non-bypassable secret guard.",
        "Temporal supersession keeping stale facts out of current retrieval scope.",
        "Explainability & RAG Inspector (`contextos inspect`) with zero external LLM calls.",
        "Consent-gated RC4 provider routing (Ollama live-validated; OpenAI/Anthropic/Gemini contract-tested).",
      ],
      myImplementation: [
        "Structured `wire_services()` dependency composition across ingestion, temporal, retrieval, compiler, and router layers.",
        "Separated local preflight token measurement (`APPROXIMATED` / `cl100k_base`) from provider-reported billing usage.",
        "Built the synthetic benchmarking framework (`contextos.benchmarks.final`) and release artifact validator.",
      ],
      challenges: [
        {
          challenge: "Preventing outdated preferences from resurfacing in prompts",
          resolution: "Added slot-key temporal state tracking with full peer lookup beyond the old 500-row limit.",
        },
        {
          challenge: "Avoiding hidden daemon port conflicts across concurrent CLI invocations",
          resolution: "Implemented cross-platform file locks and OS TCP listener PID verification on loopback.",
        },
      ],
      tradeOffs: [
        "Opt-in graph retrieval: kept off by default because synthetic benchmarks showed higher latency (72.7ms vs 20.8ms) and lower Recall@5 (0.600 vs 0.950).",
        "Deterministic hashed embeddings by default: zero external weights required, trading semantic ceiling unless `[embeddings]` extra is enabled.",
        "Single-user loopback boundary: focuses on local privacy rather than multi-tenant cloud auth.",
      ],
      testingAndResults: [
        "813 passing tests documented for v1.0.0-rc4 prerelease (following 760 passed, 0 failed on RC3).",
        "Synthetic 100/1,000-memory benchmark: 0.800 MRR and 69.59% / 77.46% reduction in compiled body tokens (2,854 -> 868 and 2,884 -> 650).",
        "RC4 security review reported 0 Critical, 0 High, and 0 Medium findings.",
      ],
      limitationsAndNextSteps: [
        "Synthetic benchmarks measure retrieval and payload size—not end-to-end LLM answer quality.",
        "Cloud adapters are contract-tested with mocked HTTP; live validation is documented only for local Ollama.",
      ],
    },
  },
  {
    slug: "kish",
    index: "03",
    name: "KISH",
    tier: "featured",
    isFlagship: true,
    category: "Bilingual Agricultural Procurement Platform",
    systemBadge: "PROCUREMENT SYSTEM",
    statusLabel: "DEMO · SIMULATED WORKFLOW",
    statusKind: "DEMO",
    repoVisibility: "public",
    deploymentVisibility: "public-live",
    period: "2026",
    problemLine:
      "Paper-based agricultural collection centers create opaque wait queues, language barriers for regional farmers, and error-prone crop grading calculations.",
    builtLine:
      "Built a bilingual (English / தமிழ்) React + TypeScript procurement state machine enforcing sequential crop booking, weighbridge grading, and itemized digital receipt generation.",
    summary:
      "Bilingual (English / தமிழ்) agricultural procurement demonstration supporting farmer crop booking, collection center queue progression, weight and grading capture, and digital receipt issuance.",
    depthDescriptions: {
      brief:
        "Helps farmers and procurement operators book crop drop-off slots, track weighbridge queues, record quality grades, and generate receipts in English or Tamil.",
      systems:
        "React + TypeScript state machine modeling sequential procurement transitions (Registered -> Booked -> Weighed & Graded -> Receipt Issued) with bilingual UI dictionary mapping.",
      deep:
        "Strict TypeScript discriminated state transitions prevent skipping weighbridge grading before receipt issuance while storing simulated procurement records locally for zero-backend demonstration.",
    },
    stack: ["React", "TypeScript", "Tailwind CSS"],
    highlights: [
      "Bilingual English / தமிழ் (Tamil) UI tailored for regional procurement accessibility",
      "End-to-end slot booking, queue tracking, weight/moisture grading, and receipt generation",
    ],
    caveat:
      "Live demo operates on local device/browser state with simulated procurement operations.",
    repoUrl: "https://github.com/Sachinkanna07/Kish",
    demoUrl: "https://kish-app.vercel.app",
    includeSoftwareSchema: true,
    labAnchor: "/systems#kish-lab",
    labLabel: "Open KISH Bilingual Lab",
    screenshots: [
      {
        src: "/images/projects/kish/procurement-en.png",
        caption: "KISH English procurement workflow covering crop slot booking, queue tracking, and grading",
        alt: "KISH agricultural procurement interface in English",
      },
      {
        src: "/images/projects/kish/procurement-ta.png",
        caption: "KISH Tamil (தமிழ்) bilingual procurement workflow with localized grading and digital receipts",
        alt: "KISH agricultural procurement interface in Tamil",
      },
    ],
    caseStudy: {
      overview:
        "KISH is a bilingual (English / தமிழ்) agricultural procurement workflow prototype demonstrating transparent slot booking, collection queue visibility, weight/quality grading, and itemized receipts.",
      problem:
        "Paper-based crop intake at collection centers leads to unpredictable wait queues, language barriers, and opaque grading/payout calculations.",
      solution:
        "Built a responsive bilingual React + TypeScript interface guiding farmers and operators step-by-step from crop booking through weighbridge grading and receipt export.",
      architectureSummary:
        "Client-side React + TypeScript workflow state engine with bilingual translation dictionaries and simulated local storage.",
      dataFlow: [
        "1. Select interface language (English / தமிழ்)",
        "2. Register farmer & select crop variety + estimated quintals",
        "3. Book procurement slot & enter active center queue",
        "4. Record measured weight, moisture %, and quality grade (A/B/C)",
        "5. Compute estimated value and generate itemized procurement receipt",
      ],
      architectureNodes: [
        {
          id: "i18n",
          label: "Bilingual UI Layer",
          sublabel: "English / தமிழ் Toggle",
          layer: "client",
          responsibility: "Switches all field labels, crop terms, status stages, and receipt headers cleanly between English and Tamil.",
        },
        {
          id: "sm",
          label: "Workflow State Engine",
          sublabel: "Booking -> Queue -> Grade",
          layer: "core",
          responsibility: "Enforces sequential procurement stages and validates weight/moisture inputs before receipt generation.",
        },
        {
          id: "store",
          label: "Local Demo Store",
          sublabel: "Simulated Records",
          layer: "data",
          responsibility: "Maintains simulated queue tickets and receipts strictly in browser memory/storage.",
        },
      ],
      architectureEdges: [
        { from: "i18n", to: "sm" },
        { from: "sm", to: "store" },
      ],
      technologyDetails: [
        {
          area: "Frontend & Types",
          stack: "React, TypeScript, Tailwind CSS",
          rationale: "Type-safe state transitions and fast responsive mobile layout for field/center use.",
        },
      ],
      keyFeatures: [
        "Live English / Tamil bilingual interface.",
        "Crop booking, queue progression, grading calculation, and receipt preview.",
      ],
      myImplementation: [
        "Designed the procurement workflow state machine and bilingual dictionary structure, deployed at `kish-app.vercel.app`.",
      ],
      challenges: [
        {
          challenge: "Keeping bilingual agricultural labels concise on mobile viewports",
          resolution: "Structured compact step cards and clear numeric badges across both scripts.",
        },
      ],
      tradeOffs: [
        "Local browser state vs remote backend: enables instant offline-friendly demonstration while deferring weighbridge hardware and payout APIs.",
      ],
      testingAndResults: [
        "Deployed interactive demo at `kish-app.vercel.app`.",
      ],
      limitationsAndNextSteps: [
        "Simulated demo only; real deployment requires authenticated center operator accounts, database persistence, and payment rails.",
      ],
    },
  },
  {
    slug: "civora",
    index: "04",
    name: "Civora",
    tier: "product",
    isFlagship: true,
    category: "Android Campus Application",
    systemBadge: "ANDROID APPLICATION",
    statusLabel: "PROTOTYPE · EMULATOR VERIFIED",
    statusKind: "ANDROID",
    repoVisibility: "public",
    deploymentVisibility: "android-build",
    period: "2026",
    problemLine:
      "Campus timetables, department notices, event passes, canteen orders, and bus updates live across fragmented chats and PDFs without unified role-scoped state.",
    builtLine:
      "Engineered a native Kotlin & Jetpack Compose Android platform across 7 Firebase custom-claim workspaces backed by transactional Node 22 Cloud Functions and locked-down Firestore rules.",
    summary:
      "Native Kotlin & Jetpack Compose campus platform unifying student timetables, academic overrides, notices, event QR tickets, canteen food orders, mess passes, and campus bus tracking.",
    depthDescriptions: {
      brief:
        "Everything on campus in one Android app—combining students' next class, notices, QR event passes, canteen food ordering, and bus tracking.",
      systems:
        "Kotlin + Jetpack Compose + Material 3 client backed by Firebase Auth custom claims, bounded Firestore listeners, and Node 22 Cloud Functions.",
      deep:
        "Denies direct client Firestore mutations on workflows (`foodOrders`, `eventRegistrations`, `roleAudit`); transactional Cloud Functions enforce server pricing (integer paise), event capacity, and `CampusGateway` ViewModel testability.",
    },
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Firebase Auth", "Cloud Firestore", "Cloud Functions"],
    highlights: [
      "7 role workspaces (Student, Faculty, Admin, Vendor, Driver, Mess, Maintenance) via Firebase custom claims",
      "Today screen resolving next class with date-specific `academicOverrides` (`CLASS`/`CANCEL`)",
      "Server-priced canteen food orders & transactional event QR check-in via Cloud Functions",
      "Admin staff lifecycle management with responsibility transfer & `roleAudit` trail",
    ],
    caveat:
      "Independently developed prototype targeting KPRIET (`Asia/Kolkata`); live Firestore production activation and institutional endorsement are not claimed.",
    repoUrl: "https://github.com/Sachinkanna07/Civora",
    includeSoftwareSchema: true,
    labAnchor: "/systems#civora-lab",
    labLabel: "Open Civora Walkthrough",
    screenshots: [
      {
        src: "/images/projects/civora/student-today.png",
        caption: "Student Today dashboard in Android emulator (API 35 demo data)",
        alt: "Civora Android Student Today dashboard",
      },
      {
        src: "/images/projects/civora/student-dark.png",
        caption: "Student Profile & Dark Appearance preferences in Android emulator",
        alt: "Civora Android Dark Theme profile screen",
      },
      {
        src: "/images/projects/civora/vendor-order.png",
        caption: "Canteen Vendor order queue workspace in Android emulator",
        alt: "Civora Vendor order screen",
      },
      {
        src: "/images/projects/civora/admin-workspace.png",
        caption: "Administrator workspace & operations controls in Android emulator",
        alt: "Civora Admin workspace screen",
      },
    ],
    caseStudy: {
      overview:
        "Civora is a native Kotlin & Jetpack Compose Android application connecting students, faculty, admins, canteen vendors, bus drivers, mess operators, and maintenance staff through role-scoped workspaces.",
      problem:
        "Campus schedules, department notices, event sign-ups, canteen queues, and transport tracking live across fragmented WhatsApp groups and PDFs with zero shared state.",
      solution:
        "Built a Material 3 Compose client organized around `data/model`, `data/repository`, `StateFlow` ViewModels (`CampusGateway`), and server-authoritative Node 22 Cloud Functions.",
      architectureSummary:
        "Jetpack Compose UI consumes immutable `StateFlow` ViewModels; Firebase Auth custom claims govern 7 workspaces; Cloud Functions execute transactional writes because Firestore security rules reject direct client workflow mutations.",
      dataFlow: [
        "1. User authenticates via Firebase Auth; server custom claims assign role",
        "2. Compose UI collects immutable StateFlow from ViewModel",
        "3. Bounded Firestore listeners hydrate Today classes, overrides & notices",
        "4. Mutations (food orders, QR tickets, role audit) invoke Cloud Functions",
        "5. Functions price items/check capacity transactionally & write Firestore",
      ],
      architectureNodes: [
        {
          id: "compose",
          label: "Jetpack Compose",
          sublabel: "Material 3 · 7 Roles",
          layer: "client",
          responsibility: "Renders Student Today/Services/Inbox/Profile tabs plus dedicated Vendor, Faculty, Maintenance, Driver, Mess, and Admin workspaces.",
        },
        {
          id: "vm",
          label: "ViewModels",
          sublabel: "StateFlow + CampusGateway",
          layer: "core",
          responsibility: "Retains list state on transient listener errors with retry actions and supports fake-backed unit tests.",
        },
        {
          id: "auth",
          label: "Custom Claims Auth",
          sublabel: "Firebase Auth",
          layer: "core",
          responsibility: "Enforces role privileges strictly from server-issued token claims rather than editable user profile fields.",
        },
        {
          id: "fn",
          label: "Cloud Functions",
          sublabel: "Node 22 Workflows",
          layer: "core",
          responsibility: "Computes integer-paise order totals, locks event capacity, verifies QR attendance, and logs `roleAudit` transfers.",
        },
        {
          id: "fs",
          label: "Firestore & Storage",
          sublabel: "Rules-Protected DB",
          layer: "data",
          responsibility: "Stores timetables, overrides, orders, trips, and daily-budgeted private report images.",
        },
      ],
      architectureEdges: [
        { from: "compose", to: "vm" },
        { from: "vm", to: "auth" },
        { from: "vm", to: "fn", label: "callable" },
        { from: "fn", to: "fs", label: "tx write" },
      ],
      technologyDetails: [
        {
          area: "Android Client",
          stack: "Kotlin, Jetpack Compose, Material 3, StateFlow, Coil, ZXing",
          rationale: "Single-codebase declarative UI supporting dark mode and large-font accessibility.",
        },
        {
          area: "Server & Security",
          stack: "Firebase Auth, Cloud Firestore, Node 22 Cloud Functions, FCM",
          rationale: "Zero direct client workflow writes; server functions enforce prices and capacity.",
        },
      ],
      keyFeatures: [
        "Today dashboard resolving next class with date-specific `academicOverrides`.",
        "Event discovery, capacity-locked registration, and ZXing QR ticket verification.",
        "Single-canteen food ordering with server-priced pickup tokens (`pay at counter`).",
        "Private report JPEG uploads gated by server-issued permits and daily user budgets.",
      ],
      myImplementation: [
        "Used a pragmatic repository/ViewModel architecture behind `CampusGateway` instead of an over-abstracted Clean Architecture boilerplate.",
        "Enforced strict separation between profile role mirror fields and authoritative Firebase custom claims.",
      ],
      challenges: [
        {
          challenge: "Preventing students from spoofing staff permissions or order totals",
          resolution: "Locked down Firestore security rules and moved privileged role/order logic into Cloud Functions.",
        },
      ],
      tradeOffs: [
        "Repository/ViewModel vs multi-module Clean Architecture: faster feature delivery while maintaining unit testability via `CampusGateway`.",
        "External Maps deep-linking instead of embedded Maps SDK: removes API key overhead for campus location directions.",
      ],
      testingAndResults: [
        "Verified across Android API 35 emulator walkthroughs covering Student, Vendor, Faculty, Maintenance, and Admin screens.",
      ],
      limitationsAndNextSteps: [
        "Live Firestore production API remains disabled; institutional endorsement and Play Store signing are not claimed.",
      ],
    },
  },
  {
    slug: "agentshield",
    index: "05",
    name: "AgentShield",
    tier: "product",
    isFlagship: true,
    category: "AI Agent Security Control Plane",
    systemBadge: "AGENT SECURITY",
    statusLabel: "DEVELOPMENT PROTOTYPE",
    statusKind: "PROTOTYPE",
    repoVisibility: "private",
    deploymentVisibility: "none",
    period: "2026",
    problemLine:
      "Autonomous AI agents with direct tool credentials risk destructive mutations, prompt-injection bypasses, and unredacted secret leaks in audit logs.",
    builtLine:
      "Architected a 7-stage Express + Prisma/PostgreSQL security gateway where deterministic policy rules overrule advisory Gemini scans, enforce a single-use approval window, and apply pattern-based redaction before logging.",
    summary:
      "Deterministic AI agent security gateway prototype evaluating tool requests through a 7-stage server pipeline: identity, policy rules, risk scoring, advisory Gemini scan, human approval gates, and redacted audit trails.",
    depthDescriptions: {
      brief:
        "Acts as a security checkpoint between autonomous AI agents and tools—allowing safe reads, blocking restricted access, and pausing risky actions for human sign-off.",
      systems:
        "Express + PostgreSQL (Prisma) tool action gateway with SSE telemetry, request validation and abuse throttling, a single-use approval window, and pattern-based redaction, with known limits (e.g., unstructured natural-language PII or encoded/split secrets can evade static matchers).",
      deep:
        "Isolates Gemini Flash strictly as an advisory signal beneath deterministic PolicyVersion capability rules: if the LLM fails or passes an injection, hard server policy rules still fail-closed without crashing.",
    },
    stack: ["React", "TypeScript", "Express", "PostgreSQL", "Prisma"],
    highlights: [
      "Default-deny 7-stage evaluation pipeline (`ALLOW`, `APPROVAL_REQUIRED`, `BLOCK`)",
      "Deterministic Policy Engine strictly overrules advisory Gemini Flash signals",
      "Single-use approval window (`demo_approval_token_XXXX`) with `409` anti-replay",
      "Mandatory pattern-based redaction, with known limits (e.g., unstructured natural-language PII or encoded/split secrets can evade static matchers), before PostgreSQL audit writes and SSE streams",
    ],
    caveat:
      "Development prototype routing allowed actions to safe local mock/sandbox tools rather than live production SaaS APIs.",
    includeSoftwareSchema: true,
    labAnchor: "/systems#agentshield-lab",
    labLabel: "Open Policy Lab",
    caseStudy: {
      overview:
        "AgentShield is an AI agent security gateway prototype built to govern autonomous tool invocations. No AI agent talks directly to backend tools—every request passes through server-side identity, schema, policy, risk, human-gate, and audit stages.",
      problem:
        "Agents given database, email, or code tools face prompt injection and unintended destructive mutations. Prompt-only guardrails inside the LLM are non-deterministic and can be bypassed.",
      solution:
        "Built a non-bypassable server proxy where deterministic policy rules always overrule advisory LLM checks, high-blast-radius calls pause for a single-use approval window, and payloads pass through pattern-based redaction before audit storage.",
      architectureSummary:
        "React control plane frontend (view-only SSE telemetry + approval queue) paired with an Express/TypeScript API gateway, deterministic Policy Engine, Gemini Flash advisory scanner, Prisma/PostgreSQL audit log, and mock tool proxy.",
      dataFlow: [
        "1. Agent submits tool execution request with workspace credentials & arguments",
        "2. Gateway verifies workspace tenant, request validation and abuse throttling & JSON schema",
        "3. Deterministic Policy Engine checks agent-tool capability bounds",
        "4. Risk Engine + advisory Gemini scan score payload sensitivity (0–100)",
        "5. Decision Router emits ALLOW, APPROVAL_REQUIRED (single-use approval window), or BLOCK",
        "6. Redaction Engine strips detected secrets/PII before PostgreSQL & SSE logging",
      ],
      architectureNodes: [
        {
          id: "agent",
          label: "AI Agent Client",
          sublabel: "Scoped Agent Credential",
          layer: "client",
          responsibility: "Submits structured tool call intentions; holds zero direct credentials for downstream tools.",
        },
        {
          id: "gateway",
          label: "Security Gateway",
          sublabel: "Auth & Schema Check",
          layer: "core",
          responsibility: "Authenticates workspace credentials, enforces request validation and abuse throttling, and rejects unknown tools (`401`/`403`).",
        },
        {
          id: "policy",
          label: "Policy Engine",
          sublabel: "Deterministic Authority",
          layer: "core",
          responsibility: "Evaluates active workspace rules (`PolicyVersion`) and strictly overrules all advisory model outputs.",
        },
        {
          id: "advisor",
          label: "Risk & LLM Advisor",
          sublabel: "0–100 + Gemini Scan",
          layer: "external",
          responsibility: "Computes risk heuristics and runs optional Gemini prompt-injection scan; degrades safely if unreachable.",
        },
        {
          id: "human",
          label: "Approval Queue",
          sublabel: "Single-Use Approval Window",
          layer: "core",
          responsibility: "Holds high-risk calls with expiration and atomic single-use confirmation (`409` on replay).",
        },
        {
          id: "audit",
          label: "Redaction & Audit",
          sublabel: "Postgres + SSE",
          layer: "data",
          responsibility: "Applies pattern-based redaction, with known limits (e.g., unstructured natural-language PII or encoded/split secrets can evade static matchers), replacing matched secrets/PII with `[REDACTED_*]` markers before committing immutable PostgreSQL audit records.",
        },
      ],
      architectureEdges: [
        { from: "agent", to: "gateway" },
        { from: "gateway", to: "policy" },
        { from: "policy", to: "advisor" },
        { from: "advisor", to: "human", label: "if gated" },
        { from: "advisor", to: "audit", label: "decision" },
      ],
      technologyDetails: [
        {
          area: "Control Plane UI",
          stack: "React 18, TypeScript, Vite, Tailwind CSS, SSE",
          rationale: "Streams live decisions and approval timers with zero security enforcement in client JS.",
        },
        {
          area: "Gateway & Audit",
          stack: "Node.js, Express, TypeScript, PostgreSQL, Prisma",
          rationale: "ACID audit trail integrity, tenant foreign keys, and atomic token invalidation.",
        },
      ],
      keyFeatures: [
        "Default-deny posture for unregistered agents, unknown tools, or unmatched policies.",
        "Fail-safe advisory isolation: Gemini outages degrade to deterministic rules instead of failing open.",
        "Atomic single-use approval window tokens preventing replay attacks.",
        "Pattern-based redaction, with known limits (e.g., unstructured natural-language PII or encoded/split secrets can evade static matchers), prior to PostgreSQL storage and SSE broadcasting.",
      ],
      myImplementation: [
        "Architected the 7-stage evaluation flow and strict separation between deterministic rules and advisory LLM signals.",
        "Modeled the Prisma schema for workspaces, policy versions, approval tokens, and redacted audit events.",
      ],
      challenges: [
        {
          challenge: "Preventing LLM API latency or errors from halting or bypassing enforcement",
          resolution: "Wrapped advisory Gemini scans with safe timeouts so deterministic rules always govern execution.",
        },
        {
          challenge: "Eliminating duplicate approval execution",
          resolution: "Invalidated single-use approval tokens (e.g., `demo_approval_token_XXXX`) inside the approval decision transaction and logged replay attempts.",
        },
      ],
      tradeOffs: [
        "Deterministic rule supremacy over ML-only moderation: trades fuzzy flexibility for predictable, auditable fail-closed gates.",
        "Mock downstream tools in prototype scope: prevents real destructive execution while proving gateway mechanics.",
      ],
      testingAndResults: [
        "Verified gateway pipeline, policy decisions, approval countdowns, and audit redaction locally with simulated tools.",
      ],
      limitationsAndNextSteps: [
        "Prototype targets mock local handlers (`mock DB`, `mock email`, `mock git`) rather than production SaaS APIs.",
      ],
    },
  },
  {
    slug: "solvynk",
    index: "06",
    name: "Solvynk / BuildSocial",
    tier: "archive",
    isFlagship: false,
    category: "Builder & Problem-Solving Platform Prototype",
    systemBadge: "WEB PROTOTYPE",
    statusLabel: "PROTOTYPE",
    statusKind: "PROTOTYPE",
    repoVisibility: "public",
    deploymentVisibility: "sso-protected",
    period: "2025–2026",
    problemLine:
      "Student and indie portfolios often show isolated code demos without mapping deliverables to explicit problem requirements or iterative proof of work.",
    builtLine:
      "Prototyped a builder discovery platform featuring Zod-validated Project Passports, requirement coverage matrices, BuildLog timelines, and Playwright accessibility checks.",
    summary:
      "A platform concept connecting problem creators with builders through structured requirements, solution coverage, and BuildLogs.",
    depthDescriptions: {
      brief: "Connects real problem creators with student/indie builders who ship solutions and track incremental BuildLog updates.",
      systems: "Modular static/prototype specs with Zod schemas, Project Passports, and Playwright responsive/accessibility test suites.",
      deep: "Separates MVP boundaries (`01_PRODUCT_SPEC.md`) from later features, enforcing handle syntax and GitHub-only auth assumptions.",
    },
    stack: ["HTML5", "CSS3", "JavaScript", "TypeScript"],
    highlights: [
      "Problem-to-solution requirement coverage mapping",
      "Project Passport metadata & Playwright functional checks (`solvynk-v4`)",
    ],
    caveat: "Prototype built with demonstration workflows.",
    repoUrl: "https://github.com/Sachinkanna07/solvynk",
    caseStudy: {
      overview:
        "Solvynk (BuildSocial) is a builder discovery prototype pairing structured problem challenges with indie solutions and BuildLog timelines.",
      problem:
        "Student portfolios often showcase isolated apps without tying them to concrete problem criteria or iterative proof of work.",
      solution:
        "Specified and prototyped Problem Cards, Solution Coverage matrices, and Project Passports backed by Zod schemas and Playwright checks.",
      architectureSummary:
        "Frontend prototype bundle with typed domain helpers and automated Playwright/axe-core verification specs.",
      dataFlow: [
        "1. Problem owner posts challenge with explicit requirements",
        "2. Builder links solution & maps requirement coverage",
        "3. Reviewers inspect Project Passport & BuildLog updates",
      ],
      architectureNodes: [
        {
          id: "ui",
          label: "Builder Web UI",
          sublabel: "Problems & Passports",
          layer: "client",
          responsibility: "Displays challenge requirements, builder coverage matrices, and updates.",
        },
        {
          id: "core",
          label: "Zod Domain Layer",
          sublabel: "Validation & State",
          layer: "core",
          responsibility: "Validates handles, outbound links, and prototype state fixtures.",
        },
      ],
      architectureEdges: [{ from: "ui", to: "core" }],
      technologyDetails: [
        {
          area: "Web & QA",
          stack: "HTML5, CSS3, JavaScript, TypeScript, Zod, Playwright",
          rationale: "Validated UI ergonomics and accessibility early without backend overhead.",
        },
      ],
      keyFeatures: [
        "Requirement coverage tracking and BuildLog timelines.",
      ],
      myImplementation: [
        "Authored product/architecture specifications (`01`–`08`) and built iterative frontend prototypes.",
      ],
      challenges: [
        {
          challenge: "Preventing scope creep across moderation, auth, and analytics",
          resolution: "Locked strict MVP boundaries before writing backend infrastructure.",
        },
      ],
      tradeOffs: [
        "Demonstration fixture state over live hosted Postgres to iterate rapidly on UX.",
      ],
      testingAndResults: [
        "Included Playwright functional, design-system, and responsive tests in `solvynk-v4`.",
      ],
      limitationsAndNextSteps: [
        "Runs on demo data rather than live GitHub OAuth and hosted Postgres.",
      ],
    },
  },
  {
    slug: "terrafarm",
    index: "07",
    name: "TerraFarm",
    tier: "archive",
    isFlagship: false,
    category: "Urban Rooftop Farming Marketplace Concept",
    systemBadge: "CONCEPT + PATENT CONTEXT",
    statusLabel: "PROTOTYPE",
    statusKind: "SOURCE",
    repoVisibility: "private",
    deploymentVisibility: "none",
    period: "2025",
    problemLine:
      "Aspiring urban growers lack accessible cultivation space while residential rooftops sit underutilized without structured discovery or booking.",
    builtLine:
      "Built a React + Python Flask + SQLite rooftop farming marketplace prototype with Authlib Google OAuth state/nonce verification and ORM listing/booking models.",
    summary:
      "A rooftop gardening marketplace concept connecting terrace owners with aspiring urban growers for space discovery and bookings.",
    depthDescriptions: {
      brief: "Connects underutilized urban rooftops with aspiring growers for space discovery and cultivation bookings.",
      systems: "React + Python Flask REST API backed by SQLAlchemy/SQLite persistence and Authlib Google OAuth.",
      deep: "Implements OAuth CSRF state/nonce checks and validated localhost callback URLs alongside `TerraceListing` and `TerraceBooking` ORM models.",
    },
    stack: ["React", "Flask", "SQLite", "OAuth 2.0"],
    highlights: [
      "Terrace listing, availability scheduling, and booking prototype",
      "Associated with published Indian Patent Application 202541107144 A (team filing)",
    ],
    caveat: "Academic and prototype marketplace concept.",
    screenshots: [
      {
        src: "/images/projects/terrafarm/system-architecture.png",
        caption: "TerraFarm System Architecture diagram from project documentation",
        alt: "TerraFarm system architecture diagram",
      },
      {
        src: "/images/projects/terrafarm/flow-diagram.png",
        caption: "TerraFarm workflow diagram from project documentation",
        alt: "TerraFarm workflow diagram",
      },
    ],
    caseStudy: {
      overview:
        "TerraFarm explores connecting unused urban terraces with growers for short-term rooftop cultivation bookings.",
      problem:
        "Urban growers often lack cultivable space while city rooftop areas sit unused.",
      solution:
        "Built a React + Flask + SQLite prototype supporting terrace listings, booking workflows, and Google OAuth sign-in exploration.",
      architectureSummary:
        "React SPA communicating with Flask REST routes, SQLAlchemy/SQLite storage, and Authlib OIDC.",
      dataFlow: [
        "1. User authenticates via Flask Authlib OAuth (state + nonce verified)",
        "2. Terrace owner publishes listing & rental availability",
        "3. Grower browses spaces and submits booking request to SQLite",
      ],
      architectureNodes: [
        {
          id: "react",
          label: "React Frontend",
          sublabel: "Listings & Bookings",
          layer: "client",
          responsibility: "Displays terrace search, booking forms, and user history.",
        },
        {
          id: "flask",
          label: "Flask Backend",
          sublabel: "Authlib + REST API",
          layer: "core",
          responsibility: "Handles OAuth callbacks, session cookies, and listing/booking endpoints.",
        },
        {
          id: "sqlite",
          label: "SQLite (SQLAlchemy)",
          sublabel: "Relational Store",
          layer: "data",
          responsibility: "Persists users, terrace listings, bids, and cultivation bookings.",
        },
      ],
      architectureEdges: [
        { from: "react", to: "flask" },
        { from: "flask", to: "sqlite" },
      ],
      technologyDetails: [
        {
          area: "Full-Stack Prototype",
          stack: "React, Python Flask, SQLAlchemy, SQLite, Authlib",
          rationale: "Fast relational prototyping with standard OAuth 2.0 OIDC discovery.",
        },
      ],
      keyFeatures: [
        "Terrace listing registration, booking state, and OAuth callback validation.",
      ],
      myImplementation: [
        "Built Flask REST endpoints, SQLAlchemy models, and localhost callback scheme validation.",
      ],
      challenges: [
        {
          challenge: "Preventing open-redirect abuse on OAuth callback hints",
          resolution: "Restricted the `cb` query hint strictly to localhost HTTP hostnames in dev.",
        },
      ],
      tradeOffs: [
        "Local SQLite storage prioritized fast prototyping while deferring managed relational DB hosting and HTTPS deployment hardening.",
      ],
      testingAndResults: [
        "Tested Flask client flows locally; documented alongside published Indian Patent Application 202541107144 A.",
      ],
      limitationsAndNextSteps: [
        "Concept prototype only; real payments and rooftop structural inspections are out of scope.",
      ],
    },
  },
  {
    slug: "smart-scheduler",
    index: "08",
    name: "Smart Scheduler",
    tier: "archive",
    isFlagship: false,
    category: "Academic Timetable & Conflict Detection",
    systemBadge: "SCHEDULING TOOL",
    statusLabel: "PROJECT",
    statusKind: "PROTOTYPE",
    repoVisibility: "private",
    deploymentVisibility: "none",
    period: "2025",
    problemLine:
      "Manual spreadsheet timetabling in colleges frequently introduces double-booked classrooms, faculty overlaps, and broken multi-hour lab blocks.",
    builtLine:
      "Created a React grid UI and Python Flask conflict solver evaluating hard faculty, room, and student-batch collisions across single and contiguous lab periods.",
    summary:
      "A scheduling system considering faculty, classrooms, and student batches with automated collision checks.",
    depthDescriptions: {
      brief: "Generates weekly academic timetables while catching double-booked rooms, faculty, and student cohorts.",
      systems: "React constraint/grid UI submitting batch/faculty/room rules to a Python Flask conflict solver.",
      deep: "Models multi-hour lab blocks uniformly across contiguous period tuples so every slot collision check runs deterministically.",
    },
    stack: ["React", "Python", "Flask"],
    highlights: [
      "Hard-constraint collision detection across faculty, rooms, and student batches",
    ],
    caveat: "Academic scheduling utility prototype.",
    caseStudy: {
      overview:
        "Smart Scheduler automates college timetable allocation across faculty, classrooms, and student batches while flagging conflicts.",
      problem:
        "Manual spreadsheet scheduling frequently causes overlapping classroom or faculty assignments.",
      solution:
        "Built a React + Flask scheduler evaluating hard collision constraints before outputting weekly grids.",
      architectureSummary:
        "React schedule builder communicating with a Python Flask constraint checker.",
      dataFlow: [
        "1. Input subjects, faculty, classrooms & student batches",
        "2. Flask solver validates hard collision tuples per period",
        "3. React renders conflict-free weekly timetable grid",
      ],
      architectureNodes: [
        {
          id: "ui",
          label: "React Grid UI",
          sublabel: "Constraints & Views",
          layer: "client",
          responsibility: "Collects course inputs and renders weekly timetable matrices.",
        },
        {
          id: "api",
          label: "Flask Solver",
          sublabel: "Conflict Detection",
          layer: "core",
          responsibility: "Evaluates room/faculty/batch uniqueness across contiguous slots.",
        },
      ],
      architectureEdges: [{ from: "ui", to: "api" }],
      technologyDetails: [
        {
          area: "Web Stack",
          stack: "React, Python, Flask",
          rationale: "Clean split between Python scheduling rules and interactive grid UI.",
        },
      ],
      keyFeatures: [
        "Faculty, classroom, and batch clash detection across single and multi-hour lab periods.",
      ],
      myImplementation: [
        "Implemented core conflict checks in Python and interactive schedule views in React.",
      ],
      challenges: [
        {
          challenge: "Modeling contiguous 2–3 hour lab blocks alongside 1-hour lectures",
          resolution: "Checked every covered period index inside block placement.",
        },
      ],
      tradeOffs: [
        "Heuristic placement over heavy ILP solvers: fast interactive runs without global optimality guarantees.",
      ],
      testingAndResults: [
        "Validated clash detection on sample department course schedules.",
      ],
      limitationsAndNextSteps: [
        "Academic utility prototype; soft faculty preferences are a future extension.",
      ],
    },
  },
  {
    slug: "college-event-registration-portal",
    index: "09",
    name: "College Event Registration Portal",
    tier: "archive",
    isFlagship: false,
    category: "Java Event & Seat Allocation App",
    systemBadge: "JAVA WEB APP",
    statusLabel: "PROJECT",
    statusKind: "SOURCE",
    repoVisibility: "public",
    deploymentVisibility: "none",
    period: "2025",
    problemLine:
      "Ad-hoc campus sign-up forms cannot enforce live event seat caps or prevent over-allocation in relational registration records.",
    builtLine:
      "Implemented a Java Servlets + JSP MVC portal backed by MySQL and parameterized JDBC transactions to enforce real-time seat capacity on registration.",
    summary:
      "A Java-based registration application with MySQL database connectivity and transactional seat allocation.",
    depthDescriptions: {
      brief: "Server-rendered campus event registration portal tracking available seats in MySQL.",
      systems: "Java Servlets + JSP MVC handlers communicating with MySQL via parameterized JDBC queries.",
      deep: "Checks remaining seat capacity inside JDBC transactions using PreparedStatement calls to prevent SQL injection and double-booking.",
    },
    stack: ["Java", "Servlets", "JSP", "MySQL"],
    highlights: [
      "Database-backed seat capacity allocation via Java Servlets, JSP & JDBC",
    ],
    caveat: "Coursework/campus utility project.",
    repoUrl: "https://github.com/Sachinkanna07/college-event-registration-portal",
    caseStudy: {
      overview:
        "A Java Servlets and JSP web portal managing campus event discovery, student registration, and MySQL seat capacity tracking.",
      problem:
        "Ad-hoc registration forms cannot enforce real-time seat caps or relational registration records.",
      solution:
        "Built Servlet controllers and JSP views backed by JDBC prepared statements and MySQL seat checks.",
      architectureSummary:
        "Servlet MVC controllers handling HTTP POST registrations, validating seat availability in MySQL, and rendering JSP responses.",
      dataFlow: [
        "1. Student views event capacity on JSP page",
        "2. Form POST hits Registration Servlet",
        "3. JDBC transaction checks & decrements seats in MySQL",
      ],
      architectureNodes: [
        {
          id: "jsp",
          label: "JSP Views",
          sublabel: "Event Forms",
          layer: "client",
          responsibility: "Renders available events and registration status messages.",
        },
        {
          id: "servlet",
          label: "Java Servlets",
          sublabel: "Seat Allocation",
          layer: "core",
          responsibility: "Validates inputs and orchestrates JDBC seat checks.",
        },
        {
          id: "mysql",
          label: "MySQL DB",
          sublabel: "JDBC",
          layer: "data",
          responsibility: "Stores event definitions, capacities, and student registrations.",
        },
      ],
      architectureEdges: [
        { from: "jsp", to: "servlet" },
        { from: "servlet", to: "mysql" },
      ],
      technologyDetails: [
        {
          area: "Backend Stack",
          stack: "Java, Servlets, JSP, MySQL (JDBC)",
          rationale: "Built foundational HTTP lifecycle and SQL transaction fluency without heavy abstractions.",
        },
      ],
      keyFeatures: [
        "Event listing, form validation, and MySQL seat capacity enforcement.",
      ],
      myImplementation: [
        "Wrote Servlet handlers, JDBC `PreparedStatement` queries, and MySQL table schemas.",
      ],
      challenges: [
        {
          challenge: "Preventing SQL injection and seat over-allocation",
          resolution: "Used parameterized JDBC queries and capacity checks before insert.",
        },
      ],
      tradeOffs: [
        "Server-rendered JSP vs SPA: straightforward Tomcat deployment at the cost of full-page form reloads.",
      ],
      testingAndResults: [
        "Verified locally on Apache Tomcat + MySQL.",
      ],
      limitationsAndNextSteps: [
        "Coursework utility; QR ticketing and SSO were later solved in Civora.",
      ],
    },
  },
  {
    slug: "plant-disease-diagnosis",
    index: "10",
    name: "Plant Disease Diagnosis",
    tier: "archive",
    isFlagship: false,
    category: "Symptom-Based Diagnostic App",
    systemBadge: "DIAGNOSTIC APP",
    statusLabel: "PROJECT",
    statusKind: "PROTOTYPE",
    repoVisibility: "private",
    deploymentVisibility: "none",
    period: "2025",
    problemLine:
      "Growers often struggle to map overlapping leaf and stem symptoms to candidate plant diseases and actionable care steps.",
    builtLine:
      "Developed a React symptom-checker interface paired with a Python Flask scoring endpoint ranking candidate plant conditions by multi-symptom overlap.",
    summary:
      "A plant disease diagnosis application using Python, Flask, and React to match observed symptoms to candidate treatments.",
    depthDescriptions: {
      brief: "Helps users match observed leaf/stem symptoms to candidate plant diseases and care steps.",
      systems: "Modular React symptom checker (`SymptomChecker`, `DiagnosisResults`) backed by Flask diagnosis routes and seeded data.",
      deep: "Ranks candidate diseases by multi-symptom overlap ratio rather than forcing fragile single-label predictions.",
    },
    stack: ["Python", "Flask", "React"],
    highlights: [
      "Multi-symptom lookup & ranked candidate disease matching with care recommendations",
    ],
    caveat: "Symptom-matching prototype; not an agronomic diagnostic substitute.",
    caseStudy: {
      overview:
        "A Python, Flask, and React web utility matching observed plant symptoms to ranked candidate diseases and treatment guidance.",
      problem:
        "Growers often struggle to translate visual leaf/stem symptoms into likely conditions and basic care steps.",
      solution:
        "Created a guided plant-and-symptom UI backed by Flask lookup endpoints and a seeded disease knowledge base.",
      architectureSummary:
        "React SPA querying Python Flask diagnosis and plant knowledge-base modules.",
      dataFlow: [
        "1. Select plant species & observed symptoms in React",
        "2. Flask diagnosis endpoint scores overlap against seeded DB",
        "3. Returns ranked candidate conditions & treatment steps",
      ],
      architectureNodes: [
        {
          id: "ui",
          label: "React UI",
          sublabel: "SymptomChecker",
          layer: "client",
          responsibility: "Guides plant selection, symptom checkboxes, and treatment cards.",
        },
        {
          id: "flask",
          label: "Flask API",
          sublabel: "Rule Match Engine",
          layer: "core",
          responsibility: "Computes symptom match scores against seeded disease records.",
        },
      ],
      architectureEdges: [{ from: "ui", to: "flask" }],
      technologyDetails: [
        {
          area: "Web Stack",
          stack: "React, Python, Flask",
          rationale: "Lightweight rule/symptom lookup without heavyweight vision inference servers.",
        },
      ],
      keyFeatures: [
        "Guided plant/symptom selection and ranked treatment cards.",
      ],
      myImplementation: [
        "Structured the seeded plant/symptom dataset, Flask scoring endpoint, and React UI components.",
      ],
      challenges: [
        {
          challenge: "Handling overlapping symptoms across multiple plant diseases",
          resolution: "Returned ranked matches by symptom overlap percentage.",
        },
      ],
      tradeOffs: [
        "Symptom matching vs vision ML: avoids brittle small-dataset overfitting, relying on accurate user symptom observation.",
      ],
      testingAndResults: [
        "Verified diagnosis matching locally across seeded plant species.",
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
    isFlagship: false,
    category: "Streamlit AI Q&A Application",
    systemBadge: "AI UTILITY",
    statusLabel: "PROJECT",
    statusKind: "SOURCE",
    repoVisibility: "public",
    deploymentVisibility: "none",
    period: "2025",
    problemLine:
      "Needed a lightweight Python testbed for rapid Gemini API prompt iteration, revealing how stateless chat histories bloat context windows.",
    builtLine:
      "Built a Streamlit conversational Q&A prototype integrating the Gemini SDK with session-state turn tracking—the direct precursor to ContextOS.",
    summary:
      "A Streamlit-based AI chat application using Python and the Gemini API for rapid prompt experimentation.",
    depthDescriptions: {
      brief: "Lightweight Python/Streamlit chat assistant built with the Gemini API.",
      systems: "Single-process Streamlit interface maintaining session history and dispatching prompts via google-generativeai.",
      deep: "Revealed the token-bloat and stateless memory limits of raw session chat—directly motivating the architecture of ContextOS.",
    },
    stack: ["Python", "Streamlit", "Gemini API"],
    highlights: [
      "Conversational prompt interface exploring Gemini API integration in Python",
    ],
    caveat: "Early applied AI exploration project.",
    repoUrl: "https://github.com/Sachinkanna07/AI-app",
    caseStudy: {
      overview:
        "An early Python + Streamlit AI chat prototype built with `google-generativeai` to test Gemini prompt workflows.",
      problem:
        "Needed a minimal testbed to experiment with Gemini API responses, system prompts, and conversational UX.",
      solution:
        "Built a clean Streamlit Q&A interface managing turn history in session state.",
      architectureSummary:
        "Single-process Python Streamlit app loading API keys from environment variables and calling Gemini.",
      dataFlow: [
        "1. User enters prompt in Streamlit chat UI",
        "2. App appends turn to session state & invokes Gemini SDK",
        "3. Renders assistant response inline",
      ],
      architectureNodes: [
        {
          id: "st",
          label: "Streamlit UI",
          sublabel: "Session State",
          layer: "client",
          responsibility: "Captures user queries and renders session conversation turns.",
        },
        {
          id: "gemini",
          label: "Gemini SDK",
          sublabel: "google-generativeai",
          layer: "external",
          responsibility: "Generates responses from environment-configured API credentials.",
        },
      ],
      architectureEdges: [{ from: "st", to: "gemini" }],
      technologyDetails: [
        {
          area: "AI Prototype",
          stack: "Python, Streamlit, google-generativeai",
          rationale: "Zero-overhead UI for early prompt iteration.",
        },
      ],
      keyFeatures: [
        "Interactive Q&A interface with session state turn persistence.",
      ],
      myImplementation: [
        "Built the Streamlit interface and environment-keyed Gemini integration.",
      ],
      challenges: [
        {
          challenge: "Unbounded chat history inflating prompt context across turns",
          resolution: "This limitation directly sparked designing ContextOS's hybrid retrieval and token-budget compiler.",
        },
      ],
      tradeOffs: [
        "Ephemeral session memory vs persistent SQLite retrieval: ideal for quick tests, insufficient for long-term context.",
      ],
      testingAndResults: [
        "Verified conversational flows locally in Streamlit.",
      ],
      limitationsAndNextSteps: [
        "Early exploration utility superseded by ContextOS.",
      ],
    },
  },
];

export const flagshipProjects = projects.filter((p) => p.isFlagship);
export const featuredTierProjects = projects.filter((p) => p.tier === "featured");
export const productTierProjects = projects.filter((p) => p.tier === "product");
export const archiveProjects = projects.filter((p) => p.tier === "archive");

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return projects.find((p) => p.slug === slug);
}
