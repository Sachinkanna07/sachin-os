"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, FlaskConical } from "lucide-react";
import { credentials, publishedPatent } from "@/data/credentials";
import { getProjectBySlug } from "@/data/projects";
import { StatusBadge } from "@/components/projects/StatusBadge";

const SELECTED_CREDENTIAL_IDS = [
  "mongodb-ai-powered-search",
  "meta-backend-dev",
  "samsung-sic-ai",
] as const;

interface CapabilityEntry {
  id: string;
  capability: string;
  summary: string;
  primarySlug: string;
  secondarySlug?: string;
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
    evidence: [
      "Built local-first ContextOS retrieval daemon using BM25 + vector cosine fused with Reciprocal Rank Fusion (k = 60)",
      "Implemented SQLite Schema v7 (WAL) temporal superseding keys and knapsack token-budget compilation",
      "Exposed read-only-default STDIO MCP server after pre-persistence secret scanning",
    ],
    stack: ["Python", "FastAPI", "SQLite WAL", "BM25 + Dense", "MCP", "Gemini API"],
    honestScope: "Local single-machine prerelease (v1.0.0-rc4)",
  },
  {
    id: "full-stack",
    capability: "Full-Stack",
    summary: "Role-scoped Next.js marketplaces, uploads, and idempotent checkout",
    primarySlug: "giggle-gallery",
    secondarySlug: "solvynk",
    evidence: [
      "Enforced server-owned Buyer, Seller, and Admin role guards with Auth.js sessions and published-only queries",
      "Scoped Vercel Blob uploads via UUID intents, MIME allowlists, and 12 MB server limits",
      "Unified browser payment callbacks and raw-body HMAC webhooks behind one row-locked PostgreSQL finalizer",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Auth.js", "Razorpay"],
    honestScope: "Live MVP · Razorpay test mode only",
  },
  {
    id: "backend",
    capability: "Backend",
    summary: "Deterministic workflow state machines, RBAC APIs, and schemas",
    primarySlug: "kish",
    secondarySlug: "college-event-registration-portal",
    evidence: [
      "Modeled sequential agricultural procurement flow (intake → queue → weighbridge → receipt) in bilingual EN / தமிழ் UI",
      "Designed relational MySQL/JDBC seat-allocation and PostgreSQL transactional locking patterns across builds",
      "Applied explicit validation boundaries and clear failure states instead of optimistic silent writes",
    ],
    stack: ["TypeScript", "React", "Node.js", "Express", "PostgreSQL", "MySQL"],
    honestScope: "KISH runs client-side state only; live API prototypes documented separately",
  },
  {
    id: "mobile",
    capability: "Mobile",
    summary: "Native Android Compose workspaces and custom-claim workflows",
    primarySlug: "civora",
    evidence: [
      "Engineered 7 role-scoped campus workspaces using Kotlin, Jetpack Compose, Material 3, and StateFlow",
      "Backed role transitions with Firebase Auth custom claims and Node 22 transactional Cloud Functions",
      "Locked down Firestore security rules and captured 4 emulator-verified workflow screens",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Firebase Auth", "Firestore", "Cloud Functions"],
    honestScope: "Emulator-verified KPRIET prototype (no Play Store release)",
  },
  {
    id: "security",
    capability: "Security",
    summary: "Deterministic policy gates, secret redaction, and approval tokens",
    primarySlug: "agentshield",
    secondarySlug: "contextos",
    evidence: [
      "Built 7-stage AgentShield interceptor where deterministic policy rules strictly outrank advisory LLM risk scans",
      "Implemented single-use approval window tokens with replay rejection and PII/secret audit trail redaction",
      "Authored PatternSecretScanner in ContextOS combining pattern rules and entropy checks prior to persistence",
    ],
    stack: ["TypeScript", "Express", "PostgreSQL", "Prisma", "SSE", "Policy Rules"],
    honestScope: "Development prototype using simulated mock tool handlers",
  },
];

export function ProofStrip() {
  const [expandedId, setExpandedId] = useState<string>("ai-systems");

  const selectedCourses = SELECTED_CREDENTIAL_IDS.map((id) =>
    credentials.find((item) => item.id === id)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="grid gap-10 border-t border-[#DAD6CC] pt-10 lg:grid-cols-12 lg:gap-12">
      {/* Left: Verified Courses & Patent Disclosure */}
      <div className="min-w-0 space-y-6 lg:col-span-5">
        <div className="border border-[#DAD6CC] bg-[#FAF8F4] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
              Indian Patent Application
            </span>
            <span className="border border-[#141413]/25 bg-[#EFECE3] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#141413]">
              Published application — not granted
            </span>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold text-[#141413]">
            Application No. {publishedPatent.applicationNumber}
          </h3>
          <p className="mt-1.5 font-serif text-base italic text-[#141413]">
            &ldquo;{publishedPatent.title}&rdquo;
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#5E5C57]">
            Published {publishedPatent.publicationDate} in{" "}
            {publishedPatent.journalRef}. {publishedPatent.disclaimer}
          </p>
        </div>

        <div className="border-t border-[#DAD6CC] pt-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E5C57]">
              Selected Verified Credentials
            </h3>
            <Link
              href="/credentials"
              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#A82E12] hover:underline"
            >
              <span>View all {credentials.length}</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-3 divide-y divide-[#DAD6CC] border-y border-[#DAD6CC]">
            {selectedCourses.map((course) => (
              <li
                key={course.id}
                className="flex flex-wrap items-baseline justify-between gap-2 py-3 text-xs"
              >
                <span className="font-medium text-[#141413]">{course.name}</span>
                <span className="font-mono text-[11px] text-[#5E5C57]">
                  {course.issuer} · {course.date}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right: Animated Interactive Capability Matrix (Zero fake percentages) */}
      <div className="min-w-0 lg:col-span-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A82E12]">
            Project-Backed Capabilities
          </h3>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5E5C57]">
            Select domain to expand evidence
          </span>
        </div>

        <div className="divide-y divide-[#DAD6CC] border-y border-[#141413]">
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
                  isExpanded ? "bg-[#FAF8F4]" : "bg-transparent hover:bg-[#FAF8F4]/70"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() =>
                    setExpandedId((prev) => (prev === row.id ? "" : row.id))
                  }
                  className="flex w-full items-center justify-between gap-4 px-3 py-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`font-display text-sm font-bold transition-colors ${
                          isExpanded ? "text-[#A82E12]" : "text-[#141413]"
                        }`}
                      >
                        {row.capability}
                      </span>
                      {primaryProject && (
                        <StatusBadge kind={primaryProject.statusKind} size="xs" />
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-[#5E5C57]">
                      {row.summary}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] font-semibold text-[#141413]">
                    <span className="hidden sm:inline">
                      {primaryProject?.name ?? row.primarySlug}
                    </span>
                    <motion.span
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-flex h-6 w-6 items-center justify-center rounded-sm border border-[#DAD6CC] bg-[#F6F3EC] text-[#141413]"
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
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 border-t border-[#DAD6CC]/80 bg-[#F6F3EC]/65 px-3 pb-4 pt-3.5">
                        <ul className="space-y-1.5 text-xs leading-relaxed text-[#141413]/85">
                          {row.evidence.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#E84A27]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                          {row.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] px-2 py-0.5 font-mono text-[10px] text-[#141413]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DAD6CC] pt-2.5">
                          <span className="font-mono text-[10px] text-[#5E5C57]">
                            Scope: {row.honestScope}
                          </span>

                          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-semibold">
                            {primaryProject && (
                              <Link
                                href={`/projects/${primaryProject.slug}`}
                                className="inline-flex items-center gap-1 text-[#A82E12] hover:underline"
                              >
                                <span>{primaryProject.name}</span>
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </Link>
                            )}
                            {primaryProject?.labAnchor && (
                              <Link
                                href={primaryProject.labAnchor}
                                className="inline-flex items-center gap-1 text-[#141413] hover:text-[#A82E12]"
                              >
                                <FlaskConical className="h-3 w-3" aria-hidden="true" />
                                <span>Lab</span>
                              </Link>
                            )}
                            {secondaryProject && (
                              <Link
                                href={`/projects/${secondaryProject.slug}`}
                                className="inline-flex items-center gap-1 text-[#5E5C57] hover:text-[#141413] hover:underline"
                              >
                                <span>+{secondaryProject.name}</span>
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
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
            className="inline-flex items-center gap-1 font-semibold text-[#141413] underline decoration-[#DAD6CC] underline-offset-4 transition-colors hover:text-[#A82E12] hover:decoration-[#A82E12]"
          >
            <span>Experience &amp; VSecure Report</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/resume"
            className="inline-flex items-center gap-1 font-semibold text-[#141413] underline decoration-[#DAD6CC] underline-offset-4 transition-colors hover:text-[#A82E12] hover:decoration-[#A82E12]"
          >
            <span>3 Targeted Résumé Editions</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
