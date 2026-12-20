"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  ExternalLink,
  ShieldAlert,
  ShieldCheck,
  ShieldOff,
} from "lucide-react";
import { flagshipProjects, type PortfolioProject } from "@/data/projects";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { ProjectActionBar } from "@/components/projects/ProjectActionBar";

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
  const activeScreen = GIGGLE_SCREENS[activeIdx];
  const liveHref = project.demoUrl ?? "https://giggle-gallery-pi.vercel.app";

  return (
    <article className="grid items-center gap-8 border-t border-[#263449] pt-10 lg:grid-cols-12 lg:gap-10">
      <div className="min-w-0 lg:col-span-5">
        <FlagshipNarrative project={project} />
      </div>

      <div className="min-w-0 lg:col-span-7">
        <div className="overflow-hidden rounded-2xl border border-[#263449] bg-[#0E1625] shadow-2xl shadow-black/40">
          {/* Browser chrome + image switcher */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#263449] bg-[#080D18] px-4 py-2.5">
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

          {/* Clickable live screenshot only */}
          <a
            href={liveHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name} live deployment in a new tab`}
            className="group relative block aspect-[16/10] w-full bg-[#080D18]"
          >
            <Image
              src={activeScreen.src}
              alt={activeScreen.alt}
              fill
              sizes="(max-width: 1024px) 94vw, 660px"
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
            />
            <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[#263449] bg-[#080D18]/90 px-3 py-1 font-mono text-[11px] text-[#F8FAFC] backdrop-blur-sm transition-colors group-hover:border-[#67E8F9]/60 group-hover:text-[#67E8F9]">
              <span>Visit Live App</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

const CONTEXTOS_STAGES = [
  {
    id: "scanner",
    step: "01",
    shortName: "Secret Scanner",
    name: "PatternSecretScanner",
    module: "privacy.scanner",
    summary:
      "Pre-persistence gate rejecting or quarantining credential shapes before SQLite indexing, plus ANSI/control-sequence sanitization.",
  },
  {
    id: "temporal",
    step: "02",
    shortName: "Temporal Memory",
    name: "TemporalMemoryService",
    module: "temporal.lifecycle",
    summary:
      "Slot-key resolution checks same-subject/property peers so superseded facts exit default current scope while preserving provenance.",
  },
  {
    id: "hybrid",
    step: "03",
    shortName: "Hybrid RRF",
    name: "BM25+RRF Hybrid",
    module: "retrieval.hybrid",
    summary:
      "Rebuilds ephemeral BM25 lexical and dense vector indexes from SQLite v7 WAL fingerprints, fusing ranks via Reciprocal Rank Fusion.",
  },
  {
    id: "compiler",
    step: "04",
    shortName: "Context Compiler",
    name: "Knapsack Compiler",
    module: "compiler.knapsack",
    summary:
      "Packs provenance-backed memories under a strict token budget with deterministic explainability (`contextos inspect`).",
  },
] as const;

function ContextOsShowcase({ project }: { project: PortfolioProject }) {
  const [selectedStage, setSelectedStage] = useState(0);
  const current = CONTEXTOS_STAGES[selectedStage];

  return (
    <article className="grid items-center gap-8 border-t border-[#263449] pt-10 lg:grid-cols-12 lg:gap-10">
      {/* Reversed split: interactive Python & retrieval runtime frame on the left */}
      <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
        <div className="rounded-2xl border border-[#263449] bg-[#0E1625] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#263449] pb-3.5">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#67E8F9]">
                PYTHON + SQLITE V7 WAL RUNTIME PIPELINE
              </p>
              <p className="mt-0.5 break-words font-mono text-xs text-[#CBD5E1]">
                wire_services() · FastAPI Loopback &amp; STDIO MCP
              </p>
            </div>
            <span className="shrink-0 rounded-md border border-[#263449] bg-[#080D18] px-2.5 py-1 font-mono text-[11px] text-[#A78BFA]">
              v1.0.0-rc4
            </span>
          </div>

          {/* 4-stage selectable runtime chain */}
          <div
            className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4"
            role="tablist"
            aria-label="ContextOS runtime stages"
          >
            {CONTEXTOS_STAGES.map((stage, idx) => {
              const active = selectedStage === idx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedStage(idx)}
                  className={`min-w-0 rounded-xl border p-3 text-left transition-colors ${
                    active
                      ? "border-[#67E8F9]/60 bg-[#121D2E]"
                      : "border-[#263449] bg-[#080D18]/75 hover:border-[#67E8F9]/30"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className={active ? "text-[#67E8F9]" : "text-[#9AA9BD]"}>
                      STAGE {stage.step}
                    </span>
                    {idx < CONTEXTOS_STAGES.length - 1 && (
                      <span className="text-[#9AA9BD]/60" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 break-words font-mono text-xs font-semibold leading-snug text-[#F8FAFC]">
                    {stage.shortName}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active stage specification */}
          <div className="mt-4 rounded-xl border border-[#263449] bg-[#080D18] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="break-words font-mono text-xs font-semibold text-[#67E8F9]">
                {current.name}
              </span>
              <span className="break-all font-mono text-[11px] text-[#9AA9BD]">
                contextos.{current.module}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
              {current.summary}
            </p>
          </div>

          {/* Real RC4 test verification caveat */}
          <div className="mt-4 flex items-start gap-2.5 border-t border-[#263449] pt-3.5 text-xs text-[#9AA9BD]">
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
  );
}

const KISH_SCREENS = [
  {
    id: "en",
    label: "English",
    src: "/images/projects/kish/procurement-en.png",
    alt: "KISH agricultural procurement interface in English",
  },
  {
    id: "ta",
    label: "தமிழ்",
    src: "/images/projects/kish/procurement-ta.png",
    alt: "KISH agricultural procurement interface in Tamil",
  },
] as const;

function KishShowcase({ project }: { project: PortfolioProject }) {
  const [langIdx, setLangIdx] = useState(0);
  const current = KISH_SCREENS[langIdx];
  const liveHref = project.demoUrl ?? "https://kish-app.vercel.app";

  return (
    <article className="grid items-center gap-8 border-t border-[#263449] pt-10 lg:grid-cols-12 lg:gap-10">
      <div className="min-w-0 lg:col-span-5">
        <FlagshipNarrative project={project} />
      </div>

      <div className="min-w-0 lg:col-span-7">
        <div className="overflow-hidden rounded-2xl border border-[#263449] bg-[#0E1625] shadow-2xl shadow-black/40">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#263449] bg-[#080D18] px-4 py-2.5">
            <div className="flex items-center gap-2 font-mono text-[11px] text-[#9AA9BD]">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>kish-app.vercel.app</span>
            </div>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="KISH interface language">
              {KISH_SCREENS.map((screen, idx) => (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={langIdx === idx}
                  onClick={() => setLangIdx(idx)}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    langIdx === idx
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
            aria-label={`Open ${project.name} live deployment in a new tab`}
            className="group relative block aspect-[16/10] w-full bg-[#080D18]"
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="(max-width: 1024px) 94vw, 660px"
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
            />
            <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[#263449] bg-[#080D18]/90 px-3 py-1 font-mono text-[11px] text-[#F8FAFC] backdrop-blur-sm transition-colors group-hover:border-[#67E8F9]/60 group-hover:text-[#67E8F9]">
              <span>Visit Live App</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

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
  const current = CIVORA_SCREENS[step];

  return (
    <article className="flex min-w-0 flex-col justify-between gap-6 rounded-2xl border border-[#263449] bg-[#0E1625]/70 p-6">
      <div className="space-y-5">
        <div>
          <FlagshipHeader project={project} />
          <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F8FAFC]">
            {project.name}
          </h3>
        </div>

        {/* Realistic Android phone frame */}
        <div className="flex flex-col items-center rounded-xl border border-[#263449] bg-[#080D18] p-4">
          <div className="w-full max-w-[230px] rounded-[28px] border-[3px] border-[#334155] bg-[#020617] p-2 shadow-xl shadow-black/50">
            <div className="mx-auto mb-1.5 h-1.5 w-12 rounded-full bg-[#1E293B]" aria-hidden="true" />
            <div className="relative aspect-[9/20] w-full overflow-hidden rounded-[20px] bg-[#020617]">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="230px"
                className="object-contain"
              />
            </div>
          </div>

          <div className="mt-3.5 flex w-full items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setStep((s) => (s - 1 + CIVORA_SCREENS.length) % CIVORA_SCREENS.length)}
              aria-label="Previous Civora emulator capture"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#263449] bg-[#0E1625] text-[#9AA9BD] hover:border-[#67E8F9]/50 hover:text-[#F8FAFC]"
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
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#263449] bg-[#0E1625] text-[#9AA9BD] hover:border-[#67E8F9]/50 hover:text-[#F8FAFC]"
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
  );
}

const POLICY_GATES = [
  {
    decision: "ALLOW",
    label: "Low-Risk Read",
    rule: "PolicyVersion.allowRead == true",
    outcome: "Dispatched to mock sandbox tool; payload redacted before PostgreSQL & SSE log.",
    icon: ShieldCheck,
    badgeClass: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
    borderClass: "border-emerald-500/30",
  },
  {
    decision: "APPROVAL",
    label: "High-Blast Mutation",
    rule: "Risk >= threshold OR write scope",
    outcome: "Paused with 300s single-use token (tok_live_...); 409 anti-replay enforced.",
    icon: Clock3,
    badgeClass: "border-amber-400/40 bg-amber-500/15 text-amber-200",
    borderClass: "border-amber-500/30",
  },
  {
    decision: "BLOCK",
    label: "Denied / Injection",
    rule: "Default-deny overrules Gemini advisor",
    outcome: "Fail-closed rejection; secrets stripped via regex before immutable audit write.",
    icon: ShieldOff,
    badgeClass: "border-rose-400/40 bg-rose-500/15 text-rose-300",
    borderClass: "border-rose-500/30",
  },
] as const;

function AgentShieldFrameCard({ project }: { project: PortfolioProject }) {
  return (
    <article className="flex min-w-0 flex-col justify-between gap-6 rounded-2xl border border-[#263449] bg-[#0E1625]/70 p-6">
      <div className="space-y-5">
        <div>
          <FlagshipHeader project={project} />
          <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F8FAFC]">
            {project.name}
          </h3>
        </div>

        {/* Deterministic Tool-Policy Gateway Boundary Visual */}
        <div className="rounded-xl border border-[#263449] bg-[#080D18] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#263449] pb-2.5">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#67E8F9]">
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Deterministic Tool-Policy Gateway</span>
            </div>
            <span className="rounded-full border border-amber-400/35 bg-amber-500/12 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-200">
              Prototype · Mock Sandbox
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#263449] bg-[#0E1625] px-3 py-2 font-mono text-[11px] text-[#CBD5E1]">
            <span className="break-all">POST /api/v1/actions/execute</span>
            <span className="shrink-0 text-[#9AA9BD]">Policy &gt; Advisory LLM</span>
          </div>

          <div className="mt-3 space-y-2">
            {POLICY_GATES.map((gate) => {
              const Icon = gate.icon;
              return (
                <div
                  key={gate.decision}
                  className={`rounded-lg border bg-[#0E1625]/80 p-3 ${gate.borderClass}`}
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
                </div>
              );
            })}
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
          className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
        >
          <span>Open Interactive Systems Lab</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="space-y-12">
        {giggleGallery && <GiggleGalleryShowcase project={giggleGallery} />}
        {contextos && <ContextOsShowcase project={contextos} />}
        {kish && <KishShowcase project={kish} />}

        {(civora || agentshield) && (
          <div className="grid gap-8 border-t border-[#263449] pt-10 lg:grid-cols-2">
            {civora && <CivoraFrameCard project={civora} />}
            {agentshield && <AgentShieldFrameCard project={agentshield} />}
          </div>
        )}
      </div>
    </section>
  );
}
