"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  ExternalLink,
  Languages,
  MoveHorizontal,
  ShieldAlert,
  ShieldCheck,
  ShieldOff,
} from "lucide-react";
import { flagshipProjects, type PortfolioProject } from "@/data/projects";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { ProjectActionBar } from "@/components/projects/ProjectActionBar";
import { ScrollReveal } from "@/components/motion/MotionPrimitives";

interface FlagshipNarrativeProps {
  project: PortfolioProject;
}

function FlagshipHeader({ project }: FlagshipNarrativeProps) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="shrink-0 font-mono text-xs font-semibold tracking-widest text-[#67E8F9]">
          {project.index}
        </span>
        <span className="h-3 w-px shrink-0 bg-[#263449]" aria-hidden="true" />
        <span className="truncate font-mono text-[11px] uppercase tracking-[0.14em] text-[#9AA9BD]">
          {project.category}
        </span>
      </div>
      <StatusBadge kind={project.statusKind} className="shrink-0" />
    </div>
  );
}

function FlagshipNarrative({ project }: FlagshipNarrativeProps) {
  return (
    <div className="space-y-5">
      <div>
        <FlagshipHeader project={project} />
        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
          {project.name}
        </h3>
      </div>

      <dl className="space-y-4 border-l border-[#263449] pl-4">
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9AA9BD]">
            Problem
          </dt>
          <dd className="mt-1 text-sm leading-relaxed text-[#CBD5E1]">
            {project.problemLine}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#67E8F9]">
            Engineered
          </dt>
          <dd className="mt-1 text-sm leading-relaxed text-[#F8FAFC]">
            {project.builtLine}
          </dd>
        </div>
      </dl>

      <ProjectActionBar project={project} variant="showcase" />
    </div>
  );
}

/* ============================================================================
 * 01. GIGGLE GALLERY — Curator Marketplace Frame with Pointer Tilt & Crossfade
 * ========================================================================== */
const GIGGLE_SCREENS = [
  {
    id: "marketplace",
    label: "Marketplace",
    src: "/images/projects/giggle-gallery/marketplace-home.png",
    alt: "Giggle Gallery live marketplace storefront and mood-driven art discovery grid",
    path: "giggle-gallery-pi.vercel.app",
  },
  {
    id: "detail",
    label: "Artwork Detail",
    src: "/images/projects/giggle-gallery/artwork-detail.png",
    alt: "Giggle Gallery artwork detail page with edition pricing and checkout controls",
    path: "giggle-gallery-pi.vercel.app/artworks",
  },
] as const;

function GiggleGalleryShowcase({ project }: { project: PortfolioProject }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const prefersReduced = useReducedMotion();
  const activeScreen = GIGGLE_SCREENS[activeIdx];
  const liveHref = project.demoUrl ?? "https://giggle-gallery-pi.vercel.app";

  const onFrameMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: Number((-ny * 3.5).toFixed(2)), ry: Number((nx * 4).toFixed(2)) });
  };

  return (
    <ScrollReveal variant="clip">
      <article
        id="showcase-giggle-gallery"
        className="grid items-center gap-8 border-t border-[#1F2D42] pt-10 lg:grid-cols-12 lg:gap-10"
      >
        <div className="min-w-0 lg:col-span-5">
          <FlagshipNarrative project={project} />
          <div className="mt-5 flex flex-wrap gap-1.5 font-mono text-[10px] text-[#9AA9BD]">
            {["Next.js App Router", "Neon PostgreSQL", "Vercel Blob UUID", "Razorpay Test Mode"].map(
              (chip) => (
                <span
                  key={chip}
                  className="rounded-md border border-[#1F2D42] bg-[#0C1424] px-2.5 py-1"
                >
                  {chip}
                </span>
              )
            )}
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <motion.div
            onMouseMove={onFrameMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
            style={{ transformPerspective: 1000 }}
            className="overflow-hidden rounded-2xl border border-[#263449] bg-[#0C1424] shadow-2xl shadow-black/50 will-change-transform"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F2D42] bg-[#060A13] px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#9AA9BD]">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span className="truncate">{activeScreen.path}</span>
              </div>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="Giggle Gallery views">
                {GIGGLE_SCREENS.map((screen, idx) => (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={activeIdx === idx}
                    onClick={() => setActiveIdx(idx)}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      activeIdx === idx
                        ? "bg-[#67E8F9]/15 text-[#67E8F9] ring-1 ring-[#67E8F9]/40"
                        : "text-[#9AA9BD] hover:text-[#F8FAFC]"
                    }`}
                  >
                    {screen.label}
                  </button>
                ))}
              </div>
            </div>

            <a
              href={liveHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="LIVE ↗"
              aria-label={`Open ${project.name} live deployment in a new tab`}
              className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#060A13]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeScreen.id}
                  initial={prefersReduced ? false : { opacity: 0.25, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0.2 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeScreen.src}
                    alt={activeScreen.alt}
                    fill
                    sizes="(max-width: 1024px) 94vw, 660px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </motion.div>
              </AnimatePresence>

              <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[#263449] bg-[#060A13]/92 px-3 py-1 font-mono text-[11px] text-[#F8FAFC] backdrop-blur-sm transition-colors group-hover:border-emerald-400/60 group-hover:text-emerald-300">
                <span>Visit Live App</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </span>
            </a>
          </motion.div>
        </div>
      </article>
    </ScrollReveal>
  );
}

/* ============================================================================
 * 02. CONTEXTOS — Living Interactive Neural Memory Graph
 * ========================================================================== */
interface MemoryGraphNode {
  id: string;
  step: string;
  shortName: string;
  name: string;
  module: string;
  x: number;
  y: number;
  summary: string;
  stateTrace: string;
}

const CONTEXTOS_GRAPH_NODES: MemoryGraphNode[] = [
  {
    id: "scanner",
    step: "01",
    shortName: "Privacy Gate",
    name: "PatternSecretScanner",
    module: "contextos.privacy.scanner",
    x: 92,
    y: 72,
    summary:
      "Pre-persistence scanner rejects credential patterns and ANSI control sequences before SQLite indexing.",
    stateTrace: "ingest(\"sk-live-...\") -> QUARANTINED (blocked from FTS/vector)",
  },
  {
    id: "temporal",
    step: "02",
    shortName: "Temporal Slots",
    name: "TemporalMemoryService",
    module: "contextos.temporal.lifecycle",
    x: 268,
    y: 44,
    summary:
      "Evaluates same-subject/property slot keys so outdated beliefs transition cleanly to superseded provenance.",
    stateTrace: "slot:user.city = \"Bengaluru\" -> supersedes previous \"Chennai\" row",
  },
  {
    id: "hybrid",
    step: "03",
    shortName: "BM25 + RRF",
    name: "HybridRetrievalEngine",
    module: "contextos.retrieval.hybrid",
    x: 444,
    y: 72,
    summary:
      "Rebuilds ephemeral BM25 lexical and vector indexes from SQLite v7 WAL fingerprints, fusing ranks with RRF.",
    stateTrace: "rank(BM25 #2, Dense #1) -> RRF fused score 0.0328",
  },
  {
    id: "compiler",
    step: "04",
    shortName: "Knapsack Pack",
    name: "KnapsackCompiler",
    module: "contextos.compiler.knapsack",
    x: 180,
    y: 172,
    summary:
      "Selects highest-utility provenance-grounded memories inside strict prompt token budgets with inspection logs.",
    stateTrace: "budget=512 tok -> 6 active memories packed, 2 superseded dropped",
  },
  {
    id: "mcp",
    step: "05",
    shortName: "MCP / Local API",
    name: "wire_services() & STDIO MCP",
    module: "contextos.mcp.server",
    x: 368,
    y: 172,
    summary:
      "Exposes deterministic memory CRUD and retrieval telemetry over FastAPI loopback and STDIO MCP tools.",
    stateTrace: "tool:context_compile(query) -> provenance bundle ready",
  },
];

const CONTEXTOS_EDGES: { from: string; to: string }[] = [
  { from: "scanner", to: "temporal" },
  { from: "temporal", to: "hybrid" },
  { from: "hybrid", to: "compiler" },
  { from: "temporal", to: "compiler" },
  { from: "compiler", to: "mcp" },
];

function ContextOsShowcase({ project }: { project: PortfolioProject }) {
  const [selectedId, setSelectedId] = useState<string>("scanner");
  const current =
    CONTEXTOS_GRAPH_NODES.find((n) => n.id === selectedId) ??
    CONTEXTOS_GRAPH_NODES[0];

  const byId = new Map(CONTEXTOS_GRAPH_NODES.map((n) => [n.id, n]));

  return (
    <ScrollReveal>
      <article
        id="showcase-contextos"
        className="grid items-center gap-8 border-t border-[#1F2D42] pt-10 lg:grid-cols-12 lg:gap-10"
      >
        {/* Left: Interactive SVG Neural Memory Constellation */}
        <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
          <div className="rounded-2xl border border-[#263449] bg-[#0C1424] p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F2D42] pb-3.5">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#67E8F9]">
                  INTERACTIVE AI MEMORY ARCHITECTURE
                </p>
                <p className="mt-0.5 break-words font-mono text-xs text-[#CBD5E1]">
                  Click any node to inspect module boundaries &amp; trace output
                </p>
              </div>
              <span className="shrink-0 rounded-md border border-[#263449] bg-[#060A13] px-2.5 py-1 font-mono text-[11px] text-[#A78BFA]">
                v1.0.0-rc4
              </span>
            </div>

            {/* Responsive Interactive SVG Node Constellation */}
            <div className="mt-4 overflow-hidden rounded-xl border border-[#1F2D42] bg-[#060A13] p-2">
              <svg
                viewBox="0 0 536 220"
                className="h-auto w-full"
                role="group"
                aria-label="ContextOS interactive memory pipeline graph"
              >
                {/* Animated edges */}
                {CONTEXTOS_EDGES.map((edge) => {
                  const from = byId.get(edge.from);
                  const to = byId.get(edge.to);
                  if (!from || !to) return null;
                  const connected =
                    edge.from === selectedId || edge.to === selectedId;
                  return (
                    <line
                      key={`${edge.from}-${edge.to}`}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={connected ? "#67E8F9" : "#263449"}
                      strokeWidth={connected ? 2 : 1.25}
                      strokeOpacity={connected ? 0.9 : 0.65}
                      className={connected ? "svg-flow-line" : undefined}
                    />
                  );
                })}

                {/* Clickable SVG Nodes */}
                {CONTEXTOS_GRAPH_NODES.map((node) => {
                  const active = node.id === selectedId;
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={() => setSelectedId(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(node.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      data-cursor="INSPECT"
                      aria-label={`Inspect ${node.name}`}
                      className="cursor-pointer outline-none"
                    >
                      <rect
                        x="-72"
                        y="-26"
                        width="144"
                        height="52"
                        rx="12"
                        fill={active ? "#101B2E" : "#0C1424"}
                        stroke={active ? "#67E8F9" : "#263449"}
                        strokeWidth={active ? 1.8 : 1.2}
                      />
                      <text
                        x="-58"
                        y="-7"
                        fill={active ? "#67E8F9" : "#9AA9BD"}
                        fontSize="9"
                        fontFamily="monospace"
                      >
                        NODE {node.step}
                      </text>
                      <text
                        x="-58"
                        y="12"
                        fill="#F8FAFC"
                        fontSize="11.5"
                        fontWeight="600"
                        fontFamily="monospace"
                      >
                        {node.shortName}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Mobile-friendly quick stage selector */}
            <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="ContextOS runtime nodes">
              {CONTEXTOS_GRAPH_NODES.map((node) => {
                const active = node.id === selectedId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(node.id)}
                    className={`rounded-md border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                      active
                        ? "border-[#67E8F9]/60 bg-[#101B2E] text-[#67E8F9]"
                        : "border-[#1F2D42] bg-[#060A13] text-[#9AA9BD] hover:text-[#F8FAFC]"
                    }`}
                  >
                    {node.step} · {node.shortName}
                  </button>
                );
              })}
            </div>

            {/* Active node module readout */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0.2, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.2 }}
                transition={{ duration: 0.2 }}
                className="mt-3.5 rounded-xl border border-[#1F2D42] bg-[#060A13] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#67E8F9]">
                    {current.name}
                  </span>
                  <span className="break-all font-mono text-[11px] text-[#9AA9BD]">
                    {current.module}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                  {current.summary}
                </p>
                <div className="mt-2.5 rounded-lg border border-[#1F2D42] bg-[#0C1424] px-3 py-1.5 font-mono text-[11px] text-[#4ADE80]">
                  $ {current.stateTrace}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 flex items-start gap-2.5 border-t border-[#1F2D42] pt-3.5 text-xs text-[#9AA9BD]">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4ADE80]" aria-hidden="true" />
              <p className="leading-relaxed">
                <span className="font-mono text-[#F8FAFC]">
                  RC4 Verification: 813 passing tests documented.
                </span>{" "}
                {project.caveat}
              </p>
            </div>
          </div>
        </div>

        <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
          <FlagshipNarrative project={project} />
        </div>
      </article>
    </ScrollReveal>
  );
}

/* ============================================================================
 * 03. KISH — Interactive Bilingual Split-Curtain & State-Machine Pipeline
 * ========================================================================== */
const KISH_WORKFLOW_STEPS = [
  { id: "book", step: "01", en: "Book Slot", ta: "நேரம் முன்பதிவு", note: "Farmer picks open procurement center & slot window." },
  { id: "queue", step: "02", en: "Queue Token", ta: "வரிசை டோக்கன்", note: "Live collection queue progression prevents skip jumps." },
  { id: "weigh", step: "03", en: "Weighbridge", ta: "எடை பதிவு", note: "Verified net quintal/kg capture before grading unlocks." },
  { id: "grade", step: "04", en: "Moisture & Grade", ta: "தர மதிப்பீடு", note: "Discriminated TS union requires grade lock before receipt." },
  { id: "receipt", step: "05", en: "Digital Receipt", ta: "டிஜிட்டல் ரசீது", note: "Itemized EN / தமிழ் receipt output for payout transparency." },
] as const;

function KishShowcase({ project }: { project: PortfolioProject }) {
  const [splitPercent, setSplitPercent] = useState(50);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const activeStep = KISH_WORKFLOW_STEPS[activeStepIdx];
  const liveHref = project.demoUrl ?? "https://kish-app.vercel.app";

  return (
    <ScrollReveal>
      <article
        id="showcase-kish"
        className="grid items-center gap-8 border-t border-[#1F2D42] pt-10 lg:grid-cols-12 lg:gap-10"
      >
        <div className="min-w-0 lg:col-span-5">
          <FlagshipNarrative project={project} />

          {/* Interactive 5-stage Sequential Workflow Strip */}
          <div className="mt-5 rounded-xl border border-[#1F2D42] bg-[#0C1424] p-3.5">
            <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#9AA9BD]">
              <span>Sequential State Machine</span>
              <span className="text-[#4ADE80]">Strict TS Guards</span>
            </div>
            <div className="grid grid-cols-5 gap-1">
              {KISH_WORKFLOW_STEPS.map((st, idx) => {
                const isActive = idx === activeStepIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`rounded-lg border px-1.5 py-2 text-center font-mono text-[10px] transition-colors ${
                      isActive
                        ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-300"
                        : "border-[#1F2D42] bg-[#060A13] text-[#9AA9BD] hover:text-[#F8FAFC]"
                    }`}
                  >
                    <div>{st.step}</div>
                    <div className="mt-0.5 truncate">{st.en}</div>
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 text-xs text-[#CBD5E1]">
              <span className="font-mono text-[#67E8F9]">
                {activeStep.en} / {activeStep.ta}:
              </span>{" "}
              {activeStep.note}
            </p>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-[#263449] bg-[#0C1424] shadow-2xl shadow-black/50">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F2D42] bg-[#060A13] px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#9AA9BD]">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>kish-app.vercel.app</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSplitPercent(100)}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    splitPercent >= 80
                      ? "bg-[#67E8F9]/15 text-[#67E8F9] ring-1 ring-[#67E8F9]/40"
                      : "text-[#9AA9BD] hover:text-[#F8FAFC]"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setSplitPercent(50)}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    splitPercent > 20 && splitPercent < 80
                      ? "bg-[#A78BFA]/20 text-[#EDE9FE] ring-1 ring-[#A78BFA]/45"
                      : "text-[#9AA9BD] hover:text-[#F8FAFC]"
                  }`}
                >
                  <Languages className="h-3 w-3" aria-hidden="true" />
                  <span>Split</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSplitPercent(0)}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    splitPercent <= 20
                      ? "bg-[#67E8F9]/15 text-[#67E8F9] ring-1 ring-[#67E8F9]/40"
                      : "text-[#9AA9BD] hover:text-[#F8FAFC]"
                  }`}
                >
                  தமிழ்
                </button>
              </div>
            </div>

            {/* Interactive EN / Tamil Bilingual Split Curtain */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060A13]">
              {/* Base layer: Tamil interface */}
              <Image
                src="/images/projects/kish/procurement-ta.png"
                alt="KISH agricultural procurement interface in Tamil"
                fill
                sizes="(max-width: 1024px) 94vw, 660px"
                className="object-cover object-top"
              />

              {/* Revealed layer: English interface via live clipPath */}
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
              >
                <Image
                  src="/images/projects/kish/procurement-en.png"
                  alt="KISH agricultural procurement interface in English"
                  fill
                  sizes="(max-width: 1024px) 94vw, 660px"
                  className="object-cover object-top"
                />
              </div>

              {/* Divider Hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#67E8F9] shadow-[0_0_10px_rgba(103,232,249,0.8)]"
                style={{ left: `${splitPercent}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#67E8F9] bg-[#060A13] text-[#67E8F9]">
                  <MoveHorizontal className="h-3.5 w-3.5" />
                </div>
              </div>

              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="LIVE ↗"
                aria-label="Open KISH live deployment in a new tab"
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[#263449] bg-[#060A13]/92 px-3 py-1 font-mono text-[11px] text-[#F8FAFC] backdrop-blur-sm transition-colors hover:border-emerald-400/60 hover:text-emerald-300"
              >
                <span>Visit Live App</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            {/* Interactive Range Slider for Desktop & Mobile Touch */}
            <div className="flex items-center gap-3 border-t border-[#1F2D42] bg-[#060A13] px-4 py-2.5 font-mono text-[10px] text-[#9AA9BD]">
              <span>EN ({splitPercent}%)</span>
              <input
                type="range"
                min={0}
                max={100}
                value={splitPercent}
                onChange={(e) => setSplitPercent(Number(e.target.value))}
                aria-label="Adjust English and Tamil screenshot comparison split"
                className="h-1.5 w-full cursor-pointer accent-[#67E8F9]"
              />
              <span>தமிழ் ({100 - splitPercent}%)</span>
            </div>
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}

/* ============================================================================
 * 04. CIVORA — Tilted Motion Android Device Frame
 * ========================================================================== */
const CIVORA_SCREENS = [
  {
    id: "today",
    label: "Student Today",
    src: "/images/projects/civora/student-today.png",
    alt: "Civora Android Student Today dashboard in emulator",
  },
  {
    id: "dark",
    label: "Dark Profile",
    src: "/images/projects/civora/student-dark.png",
    alt: "Civora Android Dark Theme profile screen in emulator",
  },
  {
    id: "vendor",
    label: "Vendor Order",
    src: "/images/projects/civora/vendor-order.png",
    alt: "Civora Canteen Vendor order queue workspace in emulator",
  },
  {
    id: "admin",
    label: "Admin",
    src: "/images/projects/civora/admin-workspace.png",
    alt: "Civora Administrator workspace in emulator",
  },
] as const;

function CivoraFrameCard({ project }: { project: PortfolioProject }) {
  const [step, setStep] = useState(0);
  const prefersReduced = useReducedMotion();
  const current = CIVORA_SCREENS[step];

  return (
    <ScrollReveal>
      <article
        id="showcase-civora"
        className="flex h-full min-w-0 flex-col justify-between gap-6 rounded-2xl border border-[#263449] bg-[#0C1424]/85 p-6"
      >
        <div className="space-y-5">
          <div>
            <FlagshipHeader project={project} />
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F8FAFC]">
              {project.name}
            </h3>
          </div>

          <div className="flex flex-col items-center rounded-xl border border-[#1F2D42] bg-[#060A13] p-4">
            <motion.div
              whileHover={prefersReduced ? undefined : { rotateY: 4, y: -3 }}
              transition={{ type: "spring", stiffness: 240, damping: 20 }}
              style={{ transformPerspective: 900 }}
              className="w-full max-w-[230px] rounded-[28px] border-[3px] border-[#334155] bg-[#020617] p-2 shadow-xl shadow-black/60 will-change-transform"
            >
              <div className="mx-auto mb-1.5 h-1.5 w-12 rounded-full bg-[#1E293B]" aria-hidden="true" />
              <div className="relative aspect-[9/20] w-full overflow-hidden rounded-[20px] bg-[#020617]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={prefersReduced ? false : { opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, x: -16 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={current.src}
                      alt={current.alt}
                      fill
                      sizes="230px"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            <div className="mt-3.5 flex w-full items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setStep((s) => (s - 1 + CIVORA_SCREENS.length) % CIVORA_SCREENS.length)}
                aria-label="Previous Civora emulator capture"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1F2D42] bg-[#0C1424] text-[#9AA9BD] hover:border-[#67E8F9]/50 hover:text-[#F8FAFC]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center justify-center gap-1" role="tablist" aria-label="Civora emulator screens">
                {CIVORA_SCREENS.map((screen, idx) => (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={step === idx}
                    onClick={() => setStep(idx)}
                    className={`rounded-md px-2 py-1 font-mono text-[10px] transition-colors ${
                      step === idx
                        ? "bg-[#A78BFA]/20 text-[#EDE9FE] ring-1 ring-[#A78BFA]/50"
                        : "text-[#9AA9BD] hover:text-[#F8FAFC]"
                    }`}
                  >
                    {screen.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setStep((s) => (s + 1) % CIVORA_SCREENS.length)}
                aria-label="Next Civora emulator capture"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1F2D42] bg-[#0C1424] text-[#9AA9BD] hover:border-[#67E8F9]/50 hover:text-[#F8FAFC]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <dl className="space-y-3 border-l border-[#263449] pl-4">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9AA9BD]">
                Problem
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#CBD5E1]">
                {project.problemLine}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#67E8F9]">
                Engineered
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#F8FAFC]">
                {project.builtLine}
              </dd>
            </div>
          </dl>
        </div>

        <ProjectActionBar project={project} variant="showcase" />
      </article>
    </ScrollReveal>
  );
}

/* ============================================================================
 * 05. AGENTSHIELD — Interactive Security Packet & Policy Firewall
 * ========================================================================== */
const SIMULATED_PACKETS = [
  {
    id: "allow",
    label: "Read Public Docs",
    payload: "GET /api/docs/architecture?limit=5",
    decision: "ALLOW" as const,
    rule: "PolicyVersion.allowRead == true",
    outcome: "Permitted to mock sandbox handler; output logged with metadata.",
    auditLine: "audit_01: status=ALLOW · latency=2ms · pii_redacted=0",
    icon: ShieldCheck,
    activeCardClass: "border-emerald-400/70 bg-emerald-500/12",
    badgeClass: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
  },
  {
    id: "approval",
    label: "Mutation Request",
    payload: "POST /api/db/archive_old_orders",
    decision: "REQUIRE APPROVAL" as const,
    rule: "Risk >= threshold OR write scope",
    outcome: "Paused pending 300s single-use token (tok_sim_...); 409 anti-replay active.",
    auditLine: "audit_02: status=HOLD · token_ttl=300s · approval_pending",
    icon: Clock3,
    activeCardClass: "border-amber-400/70 bg-amber-500/12",
    badgeClass: "border-amber-400/40 bg-amber-500/15 text-amber-200",
  },
  {
    id: "block",
    label: "Inject Secret",
    payload: "exec(\"env | grep sk_live_994...\")",
    decision: "BLOCK" as const,
    rule: "Default-deny overrules advisory model",
    outcome: "Fail-closed rejection; credential pattern masked before immutable audit write.",
    auditLine: "audit_03: status=BLOCK · payload=[REDACTED_SECRET]",
    icon: ShieldOff,
    activeCardClass: "border-rose-400/70 bg-rose-500/12",
    badgeClass: "border-rose-400/40 bg-rose-500/15 text-rose-300",
  },
] as const;

function AgentShieldFrameCard({ project }: { project: PortfolioProject }) {
  const [selectedPacketId, setSelectedPacketId] = useState<string>("block");
  const activePacket =
    SIMULATED_PACKETS.find((p) => p.id === selectedPacketId) ??
    SIMULATED_PACKETS[2];

  return (
    <ScrollReveal delay={0.08}>
      <article
        id="showcase-agentshield"
        className="flex h-full min-w-0 flex-col justify-between gap-6 rounded-2xl border border-[#263449] bg-[#0C1424]/85 p-6"
      >
        <div className="space-y-5">
          <div>
            <FlagshipHeader project={project} />
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F8FAFC]">
              {project.name}
            </h3>
          </div>

          {/* Interactive Tool-Policy Firewall Simulator (Prototype) */}
          <div className="rounded-xl border border-[#1F2D42] bg-[#060A13] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F2D42] pb-2.5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#67E8F9]">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Interactive Policy Firewall</span>
              </div>
              <span className="rounded-full border border-amber-400/35 bg-amber-500/12 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-200">
                Prototype · Mock Sandbox
              </span>
            </div>

            {/* Interactive test request buttons */}
            <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="AgentShield simulated requests">
              {SIMULATED_PACKETS.map((packet) => {
                const selected = packet.id === activePacket.id;
                return (
                  <button
                    key={packet.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedPacketId(packet.id)}
                    className={`rounded-md border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                      selected
                        ? "border-[#67E8F9]/60 bg-[#101B2E] text-[#67E8F9]"
                        : "border-[#1F2D42] bg-[#0C1424] text-[#9AA9BD] hover:text-[#F8FAFC]"
                    }`}
                  >
                    {packet.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#1F2D42] bg-[#0C1424] px-3 py-2 font-mono text-[11px] text-[#CBD5E1]">
              <span className="break-all text-[#67E8F9]">{activePacket.payload}</span>
              <span className="shrink-0 text-[#9AA9BD]">Policy &gt; LLM</span>
            </div>

            <div className="mt-3 space-y-2">
              {SIMULATED_PACKETS.map((gate) => {
                const Icon = gate.icon;
                const isMatched = gate.id === activePacket.id;
                return (
                  <button
                    key={gate.id}
                    type="button"
                    onClick={() => setSelectedPacketId(gate.id)}
                    className={`w-full rounded-lg border p-3 text-left transition-all ${
                      isMatched
                        ? `${gate.activeCardClass} shadow-sm`
                        : "border-[#1F2D42] bg-[#0C1424]/50 opacity-55 hover:opacity-90"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${gate.badgeClass}`}
                      >
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        <span>{gate.decision}</span>
                      </span>
                      <span className="font-mono text-[10px] text-[#9AA9BD]">
                        {gate.rule}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                      {gate.outcome}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 rounded-lg border border-[#1F2D42] bg-[#0C1424] px-3 py-2 font-mono text-[10px] text-[#9AA9BD]">
              {activePacket.auditLine}
            </div>
          </div>

          <dl className="space-y-3 border-l border-[#263449] pl-4">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9AA9BD]">
                Problem
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#CBD5E1]">
                {project.problemLine}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#67E8F9]">
                Engineered
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#F8FAFC]">
                {project.builtLine}
              </dd>
            </div>
          </dl>
        </div>

        <ProjectActionBar project={project} variant="showcase" />
      </article>
    </ScrollReveal>
  );
}

export function EditorialFlagshipShowcases() {
  const bySlug = new Map(flagshipProjects.map((p) => [p.slug, p]));
  const giggleGallery = bySlug.get("giggle-gallery");
  const contextos = bySlug.get("contextos");
  const kish = bySlug.get("kish");
  const civora = bySlug.get("civora");
  const agentshield = bySlug.get("agentshield");

  return (
    <section
      id="flagship-showcases"
      aria-labelledby="flagship-showcases-heading"
      className="mx-auto max-w-6xl px-4 sm:px-6"
    >
      <ScrollReveal>
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
              02 · SELECTED FLAGSHIP SYSTEMS · 01 — 05
            </p>
            <h2
              id="flagship-showcases-heading"
              className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
            >
              Flagship Engineering Work
            </h2>
          </div>

          <Link
            href="/systems"
            data-cursor="LABS"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
          >
            <span>Open Interactive Systems Lab</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </ScrollReveal>

      <div className="space-y-14">
        {giggleGallery && <GiggleGalleryShowcase project={giggleGallery} />}
        {contextos && <ContextOsShowcase project={contextos} />}
        {kish && <KishShowcase project={kish} />}

        {(civora || agentshield) && (
          <div className="grid gap-8 border-t border-[#1F2D42] pt-10 lg:grid-cols-2">
            {civora && <CivoraFrameCard project={civora} />}
            {agentshield && <AgentShieldFrameCard project={agentshield} />}
          </div>
        )}
      </div>
    </section>
  );
}
