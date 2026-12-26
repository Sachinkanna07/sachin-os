"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, FlaskConical } from "lucide-react";
import type {
  PublicCredentialHighlight,
  PublicPatentSummary,
} from "@/data/credentials";
import { getProjectBySlug } from "@/data/projects";
import { useSafeReducedMotion } from "@/components/motion/MotionPrimitives";

const SWISS_EASE = [0.22, 1, 0.36, 1] as const;

interface CapabilityEntry {
  id: string;
  capability: string;
  summary: string;
  primarySlug: string;
  secondarySlug?: string;
  statusTag: string;
  evidence: string[];
  stack: string[];
  honestScope: string;
}

const CAPABILITY_MATRIX: readonly CapabilityEntry[] = [
  {
    id: "ai-systems",
    capability: "AI Systems",
    summary: "Hybrid BM25 + dense RRF retrieval, temporal memory, and MCP",
    primarySlug: "contextos",
    secondarySlug: "sachin-ai-chat",
    statusTag: "LOCAL",
    evidence: [
      "Built local-first ContextOS retrieval daemon using BM25 + vector cosine fused with Reciprocal Rank Fusion (k = 60)",
      "Implemented SQLite Schema v7 (WAL) temporal superseding keys and knapsack token-budget compilation",
      "Exposed read-only-default STDIO MCP server after pre-persistence secret scanning",
    ],
    stack: [
      "Python",
      "FastAPI",
      "SQLite WAL",
      "BM25 + Dense",
      "MCP",
      "Gemini API",
    ],
    honestScope: "Local single-machine prerelease (v1.0.0-rc4)",
  },
  {
    id: "full-stack",
    capability: "Full-Stack",
    summary: "Role-scoped Next.js marketplaces, uploads, and idempotent checkout",
    primarySlug: "giggle-gallery",
    secondarySlug: "solvynk",
    statusTag: "LIVE",
    evidence: [
      "Enforced server-owned Buyer, Seller, and Admin role guards with Auth.js sessions and published-only queries",
      "Scoped Vercel Blob uploads via UUID intents, MIME allowlists, and 12 MB server limits",
      "Unified browser payment callbacks and raw-body HMAC webhooks behind one row-locked PostgreSQL finalizer",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Auth.js",
      "Razorpay",
    ],
    honestScope: "Live MVP · Razorpay test mode only",
  },
  {
    id: "backend",
    capability: "Backend",
    summary: "Deterministic workflow state machines, RBAC APIs, and schemas",
    primarySlug: "kish",
    secondarySlug: "college-event-registration-portal",
    statusTag: "DEMO",
    evidence: [
      "Modeled sequential agricultural procurement flow (intake → queue → weighbridge → receipt) in bilingual EN / தமிழ் UI",
      "Designed relational MySQL/JDBC seat-allocation and PostgreSQL transactional locking patterns across builds",
      "Applied explicit validation boundaries and clear failure states instead of optimistic silent writes",
    ],
    stack: [
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "MySQL",
    ],
    honestScope:
      "KISH runs client-side state only; live API prototypes documented separately",
  },
  {
    id: "mobile",
    capability: "Mobile",
    summary: "Native Android Compose workspaces and custom-claim workflows",
    primarySlug: "civora",
    statusTag: "ANDROID",
    evidence: [
      "Engineered 7 role-scoped campus workspaces using Kotlin, Jetpack Compose, Material 3, and StateFlow",
      "Backed role transitions with Firebase Auth custom claims and Node 22 transactional Cloud Functions",
      "Locked down Firestore security rules and captured emulator-verified workflow screens",
    ],
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Firebase Auth",
      "Firestore",
      "Cloud Functions",
    ],
    honestScope: "Emulator-verified KPRIET prototype (no Play Store release)",
  },
  {
    id: "security",
    capability: "Security",
    summary: "Deterministic policy gates, secret redaction, and approval tokens",
    primarySlug: "agentshield",
    secondarySlug: "contextos",
    statusTag: "PROTOTYPE",
    evidence: [
      "Built 7-stage AgentShield interceptor where deterministic policy rules strictly outrank advisory LLM risk scans",
      "Implemented single-use approval window tokens with replay rejection and pattern-based audit redaction",
      "Authored PatternSecretScanner in ContextOS combining pattern rules and entropy checks prior to persistence",
    ],
    stack: [
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Prisma",
      "SSE",
      "Policy Rules",
    ],
    honestScope: "Development prototype using simulated mock tool handlers",
  },
];

export interface ProofStripProps {
  highlights: readonly PublicCredentialHighlight[];
  patentSummary: PublicPatentSummary;
  totalCredentialsCount: number;
}

export function ProofStrip({
  highlights,
  patentSummary,
  totalCredentialsCount,
}: ProofStripProps) {
  const [expandedId, setExpandedId] = useState<string>("ai-systems");
  const prefersReduced = useSafeReducedMotion();

  return (
    <div className="grid gap-8 border-t border-[#CBD2DF] pt-10 lg:grid-cols-12 lg:gap-10">
      {/* Left: Dark Graphite Patent Plate + Verified Credentials */}
      <div className="min-w-0 space-y-6 lg:col-span-5">
        <div className="rounded border border-[#273142] bg-[#0F141C] p-6 text-[#F3F5F8]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7AA2FF]">
              Indian Patent Application
            </span>
            <span className="rounded border border-[#FF7A59]/50 bg-[#FF7A59]/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FF7A59]">
              Published application — not granted
            </span>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold text-[#F3F5F8]">
            Application No. {patentSummary.applicationNumber}
          </h3>
          <p className="mt-1.5 font-serif text-base italic text-[#F3F5F8]/95">
            &ldquo;{patentSummary.title}&rdquo;
          </p>
          <p className="mt-2.5 text-xs leading-relaxed text-[#B3BDCC]">
            Published {patentSummary.publicationDate} in{" "}
            {patentSummary.journalRef}. {patentSummary.disclaimer}
          </p>
        </div>

        <div className="rounded border border-[#CBD2DF] bg-[#FFFFFF] p-5">
          <div className="flex items-baseline justify-between gap-3 border-b border-[#CBD2DF] pb-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#46505E]">
              Selected Verified Credentials
            </h3>
            <Link
              href="/credentials"
              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#0035C5] hover:underline"
            >
              <span>View all {totalCredentialsCount}</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          <ul className="divide-y divide-[#CBD2DF]">
            {highlights.map((course) => (
              <li
                key={course.id}
                className="flex flex-wrap items-baseline justify-between gap-2 py-3 text-xs"
              >
                <span className="font-medium text-[#0F141C]">
                  {course.name}
                </span>
                <span className="font-mono text-[11px] text-[#46505E]">
                  {course.issuer} · {course.date}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right: Project-Backed Capabilities Matrix */}
      <div className="min-w-0 lg:col-span-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0035C5]">
            Project-Backed Capabilities
          </h3>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#46505E]">
            Select domain to inspect evidence
          </span>
        </div>

        <div className="divide-y divide-[#CBD2DF] overflow-hidden rounded border border-[#CBD2DF] bg-[#FFFFFF]">
          {CAPABILITY_MATRIX.map((row) => {
            const isExpanded = expandedId === row.id;
            const primaryProject = getProjectBySlug(row.primarySlug);
            const secondaryProject = row.secondarySlug
              ? getProjectBySlug(row.secondarySlug)
              : undefined;
            const panelId = `capability-panel-${row.id}`;

            return (
              <div
                key={row.id}
                className={`transition-colors ${
                  isExpanded ? "bg-[#F3F5F8]" : "bg-[#FFFFFF] hover:bg-[#F3F5F8]/70"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() =>
                    setExpandedId((prev) => (prev === row.id ? "" : row.id))
                  }
                  className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`font-display text-sm font-bold transition-colors ${
                          isExpanded ? "text-[#0035C5]" : "text-[#0F141C]"
                        }`}
                      >
                        {row.capability}
                      </span>
                      <span className="rounded border border-[#CBD2DF] bg-[#E8ECF2] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#0F141C]">
                        {row.statusTag}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#46505E]">
                      {row.summary}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] font-semibold text-[#0F141C]">
                    <span className="hidden sm:inline">
                      {primaryProject?.name ?? row.primarySlug}
                    </span>
                    <motion.span
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{
                        duration: prefersReduced ? 0 : 0.2,
                        ease: SWISS_EASE,
                      }}
                      className="inline-flex h-6 w-6 items-center justify-center rounded border border-[#CBD2DF] bg-[#FFFFFF] text-[#0F141C]"
                      aria-hidden="true"
                    >
                      <ChevronDown className="h-3.5 w-3.5" />
                    </motion.span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={panelId}
                      initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{
                        duration: prefersReduced ? 0 : 0.24,
                        ease: SWISS_EASE,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 border-t border-[#CBD2DF] bg-[#F3F5F8] px-4 pb-4 pt-3.5">
                        <ul className="space-y-1.5 text-xs leading-relaxed text-[#0F141C]">
                          {row.evidence.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#0047FF]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                          {row.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-[#CBD2DF] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[10px] text-[#0F141C]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#CBD2DF] pt-2.5">
                          <span className="font-mono text-[10px] text-[#46505E]">
                            Scope: {row.honestScope}
                          </span>

                          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-semibold">
                            {primaryProject && (
                              <Link
                                href={`/projects/${primaryProject.slug}`}
                                className="inline-flex items-center gap-1 text-[#0035C5] hover:underline"
                              >
                                <span>{primaryProject.name}</span>
                                <ArrowUpRight
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                              </Link>
                            )}
                            {primaryProject?.labAnchor && (
                              <Link
                                href={primaryProject.labAnchor}
                                className="inline-flex items-center gap-1 text-[#0F141C] hover:text-[#0035C5]"
                              >
                                <FlaskConical
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                                <span>Lab</span>
                              </Link>
                            )}
                            {secondaryProject && (
                              <Link
                                href={`/projects/${secondaryProject.slug}`}
                                className="inline-flex items-center gap-1 text-[#46505E] hover:text-[#0F141C] hover:underline"
                              >
                                <span>+{secondaryProject.name}</span>
                                <ArrowUpRight
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-6 font-mono text-xs">
          <Link
            href="/experience"
            className="inline-flex items-center gap-1 font-semibold text-[#0F141C] underline decoration-[#CBD2DF] underline-offset-4 transition-colors hover:text-[#0035C5] hover:decoration-[#0047FF]"
          >
            <span>Experience &amp; VSecure Training</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/resume"
            className="inline-flex items-center gap-1 font-semibold text-[#0F141C] underline decoration-[#CBD2DF] underline-offset-4 transition-colors hover:text-[#0035C5] hover:decoration-[#0047FF]"
          >
            <span>3 Targeted Résumé Editions</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
