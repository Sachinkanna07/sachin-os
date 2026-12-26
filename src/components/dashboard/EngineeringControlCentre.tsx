"use client";

import { useState } from "react";
import { Cpu, Layers, ShieldCheck } from "lucide-react";
import { flagshipProjects } from "@/data/projects";
import {
  ArchitectureDiagram,
  type ArchitectureEdgeSpec,
  type ArchitectureNodeSpec,
  type ArchitectureScopeTone,
} from "@/components/visualizations/ArchitectureDiagram";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { ProjectActionBar } from "@/components/projects/ProjectActionBar";
import {
  SectionHeadingReveal,
  TextMorph,
  TextScramble,
} from "@/components/motion/TypographyPrimitives";

interface VerifiedArchitectureSpec {
  title: string;
  scopeLabel: string;
  scopeTone: ArchitectureScopeTone;
  sourceLabel: string;
  architectureNote: string;
  nodes: ArchitectureNodeSpec[];
  edges: ArchitectureEdgeSpec[];
  dataFlow: string[];
  traceSequence: string[];
}

const VERIFIED_ARCHITECTURES: Record<string, VerifiedArchitectureSpec> = {
  "giggle-gallery": {
    title: "Giggle Gallery Marketplace Lifecycle",
    scopeLabel: "Test-Mode Payments (Razorpay)",
    scopeTone: "test-mode",
    sourceLabel: "Verified vs. Giggle Gallery source (app/, lib/, db/)",
    architectureNote:
      "Scope disclosure: checkout runs strictly in Razorpay test mode. Live merchant onboarding and production ₹1 payment gates remain unexecuted.",
    nodes: [
      {
        id: "ui",
        label: "Next.js App Router UI",
        sublabel: "Catalog, Cart & Auctions",
        layer: "client",
        fileRefs: ["app/*", "lib/search.ts"],
        responsibility:
          "Renders published-only art discovery, URL-restorable mood/style filters, persistent carts, single-edition auction views, and role dashboards without leaking moderation fields.",
      },
      {
        id: "auth",
        label: "Auth.js Role Guard",
        sublabel: "Buyer / Seller / Admin",
        layer: "core",
        fileRefs: ["auth.ts", "lib/authz.ts"],
        responsibility:
          "Derives buyer, approved seller, and admin identities strictly from server-owned Auth.js sessions and re-verifies active account status before every mutation.",
      },
      {
        id: "blob",
        label: "Vercel Blob Upload Intent",
        sublabel: "UUID · 12 MB · MIME List",
        layer: "external",
        fileRefs: ["lib/blob-validation.ts"],
        responsibility:
          "Issues short-lived, UUID-scoped upload intents bound to the authenticated seller prefix with strict JPG/PNG/WebP allowlisting and a 12 MB ceiling.",
      },
      {
        id: "db",
        label: "Neon PostgreSQL + Drizzle",
        sublabel: "Row-Locked Inv & Auctions",
        layer: "data",
        fileRefs: ["db/*", "lib/money.ts"],
        responsibility:
          "Stores users, artworks, upload intents, orders, integer-paise totals, append-only row-locked auction bids, and durable webhook event claims.",
      },
      {
        id: "razorpay",
        label: "Razorpay Test-Mode Finalizer",
        sublabel: "Idempotent Callback & Hook",
        layer: "external",
        fileRefs: [
          "lib/razorpay.ts",
          "lib/razorpay-signatures.ts",
          "lib/webhook-events.ts",
        ],
        note: "Test mode only — no live payment capture is claimed.",
        responsibility:
          "Reconciles browser payment callbacks and HMAC-verified raw-body Razorpay webhooks through a single idempotent, row-locked finalizer so duplicate retries never double-decrement stock.",
      },
    ],
    edges: [
      { from: "ui", to: "auth", label: "session" },
      {
        from: "auth",
        to: "blob",
        label: "upload intent",
        dashed: true,
        kind: "branch",
      },
      { from: "auth", to: "db", label: "role query" },
      { from: "ui", to: "razorpay", label: "test checkout" },
      { from: "razorpay", to: "db", label: "locked tx" },
    ],
    dataFlow: [
      "1. Next.js App Router loads published-only catalog & URL-encoded filters via lib/search.ts.",
      "2. Auth.js Role Guard (auth.ts, lib/authz.ts) verifies Buyer, Seller, or Admin session on the server.",
      "3. Approved sellers obtain UUID-scoped Vercel Blob upload intents (lib/blob-validation.ts, max 12 MB).",
      "4. Checkout computes authoritative integer-paise totals from Neon PostgreSQL + Drizzle row locks.",
      "5. Razorpay test-mode callback or HMAC-verified webhook triggers the shared idempotent finalizer.",
    ],
    traceSequence: ["ui", "auth", "blob", "db", "razorpay"],
  },
  contextos: {
    title: "ContextOS Local Memory & Retrieval Runtime",
    scopeLabel: "Local Runtime · v1.0.0-rc4",
    scopeTone: "verified",
    sourceLabel: "Verified vs. ContextOS/src/contextos/",
    architectureNote:
      "Opt-in graph retrieval: GraphAugmentedRetrievalEngine (services/graph_retrieval.py) stays disabled by default after synthetic Recall@5 dropped 0.950 → 0.600 and latency rose 20.8ms → 72.7ms.",
    nodes: [
      {
        id: "entry",
        label: "FastAPI / CLI Entry",
        sublabel: "Loopback Daemon & Typer CLI",
        layer: "client",
        fileRefs: ["cli/app.py", "api/server.py"],
        responsibility:
          "Thin Typer CLI (`contextos`) communicating over localhost HTTP with the loopback FastAPI daemon; zero business logic executes inside CLI formatting.",
      },
      {
        id: "scanner",
        label: "PatternSecretScanner",
        sublabel: "Pre-Persistence Quarantine",
        layer: "core",
        fileRefs: ["services/secret_scanner.py"],
        responsibility:
          "Runs 21 structured credential pattern detectors (API keys, JWTs, private keys, connection strings, OTPs) plus Shannon entropy scanning before anything enters storage.",
      },
      {
        id: "temporal-db",
        label: "Temporal + SQLite v7 WAL",
        sublabel: "SCHEMA_VERSION = 7",
        layer: "data",
        fileRefs: ["services/temporal.py", "storage/database.py"],
        responsibility:
          "TemporalMemoryService resolves slot-key supersession peers and contradiction states, persisting durable memories, provenance events, and relations inside SQLite Schema v7 (WAL).",
      },
      {
        id: "hybrid",
        label: "HybridRetrievalEngine",
        sublabel: "BM25 + Dense + RRF (k=60)",
        layer: "core",
        fileRefs: ["services/retrieval.py"],
        note: "Graph retrieval is strictly opt-in and disabled by default.",
        responsibility:
          "Executes BM25 lexical search and dense cosine similarity against synchronized ephemeral indexes, then fuses ranks using Reciprocal Rank Fusion (k = 60) with a bounded 5% metadata factor.",
      },
      {
        id: "graph-opt",
        label: "Graph Retrieval (Opt-In)",
        sublabel: "Disabled by Default",
        layer: "core",
        isOptional: true,
        fileRefs: ["services/graph_retrieval.py"],
        note: "Opt-in only: excluded from default retrieval after synthetic Recall@5 dropped 0.950 → 0.600.",
        responsibility:
          "GraphAugmentedRetrievalEngine expands graph candidates only in GRAPH / HYBRID_GRAPH modes and merges them via rank fusion (k = 60), never raw score addition.",
      },
      {
        id: "compiler-mcp",
        label: "Compiler & STDIO MCP",
        sublabel: "Knapsack · allow_write=False",
        layer: "external",
        fileRefs: [
          "services/compilation.py",
          "services/optimization.py",
          "mcp/server.py",
        ],
        responsibility:
          "Token-bounded whole-memory knapsack selection + QueryAwareContextCompiler emit source-supported facts. Local STDIO MCP exposes bounded read-only-default tools (`allow_write=False`, 8,000-token cap).",
      },
    ],
    edges: [
      { from: "entry", to: "scanner", label: "ingest" },
      { from: "scanner", to: "temporal-db", label: "clean" },
      { from: "temporal-db", to: "hybrid", label: "sync index" },
      {
        from: "hybrid",
        to: "graph-opt",
        label: "opt-in",
        dashed: true,
        kind: "optional",
      },
      {
        from: "graph-opt",
        to: "hybrid",
        label: "RRF merge",
        dashed: true,
        kind: "optional",
      },
      { from: "hybrid", to: "compiler-mcp", label: "RRF hits" },
      {
        from: "compiler-mcp",
        to: "entry",
        label: "compiled",
        dashed: true,
        kind: "audit",
      },
    ],
    dataFlow: [
      "1. CLI (`cli/app.py`) sends requests over localhost to the FastAPI daemon (`api/server.py`).",
      "2. PatternSecretScanner (`services/secret_scanner.py`) detects/quarantines secrets before persistence.",
      "3. TemporalMemoryService resolves active vs. superseded slot-key peers into SQLite Schema v7 WAL.",
      "4. HybridRetrievalEngine runs BM25 + dense cosine search and merges ranks via RRF (k = 60).",
      "5. Opt-in GraphAugmentedRetrievalEngine (`services/graph_retrieval.py`) runs only if explicitly requested.",
      "6. Knapsack optimization & QueryAwareContextCompiler emit token-bounded facts to CLI / STDIO MCP.",
    ],
    traceSequence: [
      "entry",
      "scanner",
      "temporal-db",
      "hybrid",
      "graph-opt",
      "compiler-mcp",
    ],
  },
  kish: {
    title: "KISH Bilingual Procurement Flow",
    scopeLabel: "DEMO · Client-Side Simulated Flow",
    scopeTone: "simulated",
    sourceLabel: "Simulated browser DEMO workflow (kish-app.vercel.app)",
    architectureNote:
      "Simulation disclosure: KISH runs strictly as a client-side React + TypeScript state machine. No remote database, weighbridge hardware, or payout rails are connected.",
    nodes: [
      {
        id: "bilingual",
        label: "Bilingual React UI State",
        sublabel: "EN / தமிழ் Toggle",
        layer: "client",
        responsibility:
          "Switches every field label, crop name, status chip, and receipt heading cleanly between English and Tamil (தமிழ்) via client-side translation dictionaries.",
      },
      {
        id: "intake",
        label: "Farmer & Crop Intake",
        sublabel: "Variety & Est. Quintals",
        layer: "core",
        responsibility:
          "Captures farmer registration details, crop variety selection, and estimated drop-off quantity with client-side TypeScript input validation.",
      },
      {
        id: "queue",
        label: "Queue Slot Assignment",
        sublabel: "Center Slot Token",
        layer: "core",
        responsibility:
          "Assigns a simulated procurement time slot and tracks sequential progression inside the collection center queue in browser state.",
      },
      {
        id: "weighbridge",
        label: "Weighbridge & Quality Grading",
        sublabel: "Weight, Moisture, A/B/C",
        layer: "core",
        responsibility:
          "Enforces sequential entry of measured weight, moisture percentage, and quality grade (A/B/C) before unlocking receipt generation.",
      },
      {
        id: "receipt",
        label: "Itemized Receipt State",
        sublabel: "Browser Demo Memory",
        layer: "data",
        note: "Simulated local output only — no persistent backend or payout API.",
        responsibility:
          "Calculates estimated crop value from graded weight and renders an itemized bilingual procurement receipt stored solely in client state.",
      },
    ],
    edges: [
      { from: "bilingual", to: "intake", label: "locale" },
      { from: "intake", to: "queue", label: "validated" },
      { from: "queue", to: "weighbridge", label: "called" },
      { from: "weighbridge", to: "receipt", label: "graded" },
    ],
    dataFlow: [
      "1. Operator or farmer toggles Bilingual React UI State between English and Tamil (தமிழ்).",
      "2. Farmer & Crop Intake captures identity, crop variety, and estimated quintals in React state.",
      "3. Queue Slot Assignment issues a simulated collection-center ticket and slot order.",
      "4. Weighbridge & Quality Grading records weight, moisture %, and grade (A/B/C) before proceeding.",
      "5. Itemized Receipt State renders the bilingual payout summary locally inside the browser.",
    ],
    traceSequence: ["bilingual", "intake", "queue", "weighbridge", "receipt"],
  },
  civora: {
    title: "Civora Campus Navigation & Backend",
    scopeLabel: "Emulator-Verified Prototype · KPRIET",
    scopeTone: "emulator",
    sourceLabel: "Verified vs. CIVORA/ (app/, functions/, firestore.rules)",
    architectureNote:
      "Scope disclosure: independently developed prototype targeting KPRIET (Asia/Kolkata), verified on Android API 35 emulator & Firebase emulators. No live production activation or institutional endorsement is claimed.",
    nodes: [
      {
        id: "compose",
        label: "Kotlin + Jetpack Compose",
        sublabel: "7 Role-Scoped Workspaces",
        layer: "client",
        fileRefs: ["app/src/*"],
        responsibility:
          "Declarative Material 3 Android UI rendering 7 role-scoped campus workspaces (Student, Faculty, Admin, Vendor, Driver, Mess, Maintenance) backed by StateFlow ViewModels.",
      },
      {
        id: "auth",
        label: "Firebase Auth Custom Claims",
        sublabel: "Server-Issued Role Authority",
        layer: "core",
        fileRefs: ["firestore.rules"],
        responsibility:
          "Authoritative role checks come exclusively from verified Firebase Auth custom claims (`request.auth.token.role`)—editable user profile fields are never trusted as privilege.",
      },
      {
        id: "functions",
        label: "Node 22 Cloud Functions",
        sublabel: "Transactional Workflows",
        layer: "core",
        fileRefs: ["functions/package.json", "functions/workflows/*.js"],
        responsibility:
          "Node 22 Admin SDK workflows (`food.js`, `events.js`, `admission.js`, `provisioning.js`, `reports.js`, `transport.js`, `mess.js`) enforce integer-paise pricing, capacity locks, and audit logs.",
      },
      {
        id: "firestore",
        label: "Locked Firestore Security Rules",
        sublabel: "No Direct Workflow Writes",
        layer: "data",
        fileRefs: ["firestore.rules", "storage.rules"],
        note: "Emulator-verified rules deny direct client workflow writes; only own-profile, read-state, follow & assigned GPS updates pass.",
        responsibility:
          "Blocks client mutations against `foodOrders`, `eventRegistrations`, and `roleAudit`; persists server-authoritative writes and bounded student read queries.",
      },
    ],
    edges: [
      { from: "compose", to: "auth", label: "ID token" },
      { from: "auth", to: "functions", label: "callable tx" },
      { from: "functions", to: "firestore", label: "Admin SDK" },
      {
        from: "compose",
        to: "firestore",
        label: "scoped read",
        dashed: true,
        kind: "branch",
      },
    ],
    dataFlow: [
      "1. Kotlin + Jetpack Compose renders one of 7 role-scoped campus workspaces from StateFlow.",
      "2. Firebase Auth Custom Claims establish verified email membership and authoritative role.",
      "3. Mutations route through Node 22 transactional Cloud Functions (`functions/workflows/*.js`).",
      "4. Locked Firestore Security Rules permit Admin SDK workflow writes while denying direct client tampering.",
    ],
    traceSequence: ["compose", "auth", "functions", "firestore"],
  },
  agentshield: {
    title: "AgentShield Policy-Flow Gateway",
    scopeLabel: "Prototype · Simulated Mock Tools",
    scopeTone: "prototype",
    sourceLabel: "Prototype architecture (private source · mock tools)",
    architectureNote:
      "Prototype disclosure: allowed actions route strictly to local mock tool handlers protected by HMAC-signed execution tokens—never live production SaaS APIs.",
    nodes: [
      {
        id: "proxy",
        label: "Proxy Interceptor",
        sublabel: "Identity & Tool Registry",
        layer: "client",
        fileRefs: ["Gateway Proxy Layer", "Identity Middleware"],
        responsibility:
          "Intercepts agent tool requests (`REQUEST_RECEIVED`), verifies agent & tool registry membership in the workspace, and hard-blocks unknown tools fail-closed.",
      },
      {
        id: "policy",
        label: "Deterministic Policy Evaluator",
        sublabel: "Rules > Advisory LLM",
        layer: "core",
        fileRefs: [
          "Policy Rule Engine",
          "Risk Classifier",
          "Decision Router",
        ],
        note: "Hard rule invariant: deterministic policy decisions strictly overrule advisory LLM outputs.",
        responsibility:
          "Evaluates active workspace policy rules (`ALLOW`, `APPROVAL_REQUIRED`, `BLOCK`) and deterministic risk classification before routing final execution authority.",
      },
      {
        id: "gemini",
        label: "Gemini Flash Advisory Scan",
        sublabel: "Pattern Match + Advisory",
        layer: "external",
        fileRefs: ["Threat Scanner", "Gemini Advisory Service"],
        responsibility:
          "Scans payloads for deterministic prompt-injection/exfiltration patterns and invokes optional Gemini Flash advisory scoring; degrades safely without failing open.",
      },
      {
        id: "approval",
        label: "Single-Use Approval Gate",
        sublabel: "Approval Window · 409 Replay",
        layer: "core",
        fileRefs: ["Approval Queue Module", "HMAC Execution Guard"],
        responsibility:
          "Pauses `APPROVAL_REQUIRED` / high-risk actions behind a single-use approval window with atomic replay detection and short-lived HMAC-SHA256 execution tokens.",
      },
      {
        id: "redactor",
        label: "PII/Secret Audit Redactor",
        sublabel: "Pattern-Based Redaction",
        layer: "data",
        fileRefs: ["Pattern Redactor", "Audit Event Stream"],
        responsibility:
          "Applies pattern-based redaction, with known limits (e.g., unstructured natural-language PII or encoded/split secrets can evade static matchers), replacing matched keys, card numbers, JWTs, and sensitive object keys with `[REDACTED_*]` before PostgreSQL audit persistence and SSE streams.",
      },
      {
        id: "mock-exec",
        label: "Simulated Mock Tool Exec",
        sublabel: "Local Mock Handlers Only",
        layer: "external",
        fileRefs: ["Simulated Tool Proxy"],
        note: "Prototype simulation: no live external database, email, or SaaS mutations execute.",
        responsibility:
          "Verifies the timing-safe HMAC execution token bound to `tool_name` and expiry before running local mock tool handlers and returning simulated outcomes.",
      },
    ],
    edges: [
      { from: "proxy", to: "policy", label: "verified" },
      { from: "policy", to: "gemini", label: "risk ctx" },
      {
        from: "gemini",
        to: "approval",
        label: "if gated",
        dashed: true,
        kind: "branch",
      },
      { from: "gemini", to: "redactor", label: "ALLOW / BLOCK" },
      {
        from: "approval",
        to: "mock-exec",
        label: "HMAC token",
        dashed: true,
        kind: "branch",
      },
      { from: "mock-exec", to: "redactor", label: "audit result" },
    ],
    dataFlow: [
      "1. Proxy Interceptor verifies workspace agent & registered tool.",
      "2. Deterministic Policy Evaluator enforces rules strictly above advisory LLM output.",
      "3. Gemini Flash Advisory Scan checks injection signatures fail-safely.",
      "4. Gated calls pause behind the Single-Use Approval Gate (`409` on replay).",
      "5. Pattern-based redactor scrubs matched payloads (known limits on unstructured/split secrets) prior to PostgreSQL & SSE storage.",
      "6. Approved calls invoke Simulated Mock Tool Execution protected by a timing-safe HMAC token.",
    ],
    traceSequence: [
      "proxy",
      "policy",
      "gemini",
      "approval",
      "redactor",
      "mock-exec",
    ],
  },
};

export function EngineeringControlCentre() {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    flagshipProjects[0].slug
  );

  const active =
    flagshipProjects.find((p) => p.slug === selectedSlug) ??
    flagshipProjects[0];

  const verifiedSpec = VERIFIED_ARCHITECTURES[active.slug];

  return (
    <section
      aria-labelledby="control-centre-heading"
      className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8"
    >
      <div className="swiss-surface-paper p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-4 border-b border-[#0F141C] pb-5 md:flex-row md:items-end">
          <SectionHeadingReveal
            eyebrow="ENGINEERING CONTROL CENTRE // VERIFIED ARCHITECTURE INDEX"
            headingId="control-centre-heading"
            showRule
            titleClassName="mt-1.5 font-display text-2xl font-bold text-[#0F141C] sm:text-3xl"
            title={
              <>
                Interactive Systems{" "}
                <span className="font-serif font-normal italic text-[#0035C5] swiss-italic-buffer">
                  Inspector
                </span>
              </>
            }
            subtitle="Select any of the five flagship builds to inspect source-verified component graphs, inbound/outbound edge tracing, real module paths, and explicit prototype or test-mode boundaries."
          />
          <div className="inline-flex shrink-0 items-center gap-2 rounded border border-[#273142] bg-[#0F141C] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#7AA2FF]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Zero Invented Capabilities</span>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-2.5 lg:col-span-4">
            {flagshipProjects.map((item) => {
              const isSelected = item.slug === active.slug;
              const itemSpec = VERIFIED_ARCHITECTURES[item.slug];
              return (
                <button
                  key={item.slug}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedSlug(item.slug)}
                  className={`w-full rounded border p-4 text-left transition-colors ${
                    isSelected
                      ? "border-[#0047FF] bg-[#0F141C] text-[#F3F5F8]"
                      : "border-[#CBD2DF] bg-[#F3F5F8] text-[#0F141C] hover:border-[#0047FF]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                    <span
                      className={
                        isSelected ? "text-[#7AA2FF]" : "text-[#0035C5]"
                      }
                    >
                      {item.index} · {item.systemBadge}
                    </span>
                    <StatusBadge
                      kind={item.statusKind}
                      label={item.slug === "kish" ? "DEMO" : undefined}
                      size="xs"
                    />
                  </div>
                  <div className="mt-1.5 font-display text-lg font-bold">
                    {item.name}
                  </div>
                  <div
                    className={`mt-0.5 font-mono text-[11px] ${
                      isSelected ? "text-[#B3BDCC]" : "text-[#46505E]"
                    }`}
                  >
                    {item.statusLabel}
                  </div>
                  {itemSpec && (
                    <div
                      className={`mt-2 border-t pt-1.5 font-mono text-[10px] ${
                        isSelected
                          ? "border-[#273142] text-[#7AA2FF]"
                          : "border-[#CBD2DF] text-[#46505E]"
                      }`}
                    >
                      {itemSpec.nodes.length} stages · {itemSpec.edges.length}{" "}
                      verified edges
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="min-w-0 space-y-5 rounded border border-[#CBD2DF] bg-[#F3F5F8] p-5 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#CBD2DF] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="font-semibold text-[#0035C5]">
                    <TextScramble
                      text={`SYSTEM ${active.index}`}
                      trigger="change"
                      durationMs={240}
                    />
                  </span>
                  <span className="text-[#CBD2DF]">/</span>
                  <span className="text-[#46505E]">
                    <TextMorph text={active.category} />
                  </span>
                </div>
                <h3 className="mt-1 font-display text-3xl font-bold text-[#0F141C]">
                  <TextMorph text={active.name} />
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-[#46505E]">
                  <TextMorph
                    text={verifiedSpec?.sourceLabel ?? active.statusLabel}
                  />
                </p>
              </div>
              <StatusBadge
                kind={active.statusKind}
                label={active.slug === "kish" ? "DEMO" : undefined}
                size="sm"
              />
            </div>

            <p className="text-sm leading-relaxed text-[#0F141C]">
              <TextMorph text={active.summary} />
            </p>

            <div className="grid gap-3 rounded border border-[#CBD2DF] bg-[#FFFFFF] p-4 text-xs sm:grid-cols-2">
              <div>
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#46505E]">
                  Problem
                </span>
                <p className="mt-1 leading-relaxed text-[#0F141C]">
                  {active.problemLine}
                </p>
              </div>
              <div className="border-t border-[#CBD2DF] pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0035C5]">
                  What Was Built
                </span>
                <p className="mt-1 leading-relaxed text-[#0F141C]">
                  {active.builtLine}
                </p>
              </div>
            </div>

            <ArchitectureDiagram
              key={active.slug}
              title={
                verifiedSpec?.title ??
                `${active.name} Pipeline & Component Graph`
              }
              nodes={verifiedSpec?.nodes ?? active.caseStudy.architectureNodes}
              edges={verifiedSpec?.edges ?? active.caseStudy.architectureEdges}
              dataFlow={verifiedSpec?.dataFlow ?? active.caseStudy.dataFlow}
              scopeLabel={verifiedSpec?.scopeLabel}
              scopeTone={verifiedSpec?.scopeTone}
              architectureNote={verifiedSpec?.architectureNote}
              traceSequence={verifiedSpec?.traceSequence}
            />

            <div>
              <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#46505E]">
                <Layers
                  className="h-3.5 w-3.5 text-[#0035C5]"
                  aria-hidden="true"
                />
                <span>Technology Stack</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {active.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#CBD2DF] bg-[#FFFFFF] px-2.5 py-1 font-mono text-xs text-[#0F141C]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#46505E]">
                <Cpu className="h-3.5 w-3.5 text-[#0035C5]" aria-hidden="true" />
                <span>Implemented Capabilities</span>
              </div>
              <ul className="space-y-1.5 text-sm text-[#0F141C]">
                {active.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0047FF]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded border border-[#CBD2DF] bg-[#E8ECF2] px-3.5 py-2.5 text-xs text-[#46505E]">
              <span className="font-mono font-semibold text-[#0F141C]">
                Scope note:{" "}
              </span>
              {active.caveat}
            </div>

            <ProjectActionBar
              project={active}
              variant="showcase"
              labUseHashOnSystems
              className="pt-1"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
