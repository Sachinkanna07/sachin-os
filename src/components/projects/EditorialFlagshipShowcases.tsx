"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Clock3,
  ExternalLink,
  FlaskConical,
  FolderGit2,
  Lock,
  ShieldCheck,
  ShieldOff,
  Tag,
} from "lucide-react";
import { flagshipProjects, type PortfolioProject } from "@/data/projects";

let gsapRegistered = false;

const CHAPTERS = [
  { index: "01", slug: "giggle-gallery", shortName: "Giggle Gallery" },
  { index: "02", slug: "contextos", shortName: "ContextOS" },
  { index: "03", slug: "kish", shortName: "KISH" },
  { index: "04", slug: "civora", shortName: "Civora" },
  { index: "05", slug: "agentshield", shortName: "AgentShield" },
] as const;

/* -------------------------------------------------------------------------- *
 * Contrast-Safe Action Controls (Dark Exhibition Plate vs Light Paper Plate)
 * -------------------------------------------------------------------------- */
function SpreadActions({
  project,
  dark = false,
}: {
  project: PortfolioProject;
  dark?: boolean;
}) {
  const hasPublicDemo =
    project.deploymentVisibility === "public-live" && Boolean(project.demoUrl);
  const releaseTag = project.releaseUrl?.split("/").pop();

  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-2">
      {hasPublicDemo && project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={
            dark
              ? "inline-flex min-h-[42px] items-center gap-1.5 border border-[#C8F135] bg-[#C8F135] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#141413] transition-colors hover:bg-[#d8fa5b]"
              : "inline-flex min-h-[42px] items-center gap-1.5 border border-[#E84A27] bg-[#E84A27] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FAF8F4] transition-colors hover:border-[#141413] hover:bg-[#141413]"
          }
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Live Demo</span>
        </a>
      )}

      <Link
        href={`/projects/${project.slug}`}
        className={
          dark
            ? "inline-flex min-h-[42px] items-center gap-1.5 border border-[#FAF8F4]/35 bg-[#FAF8F4]/10 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FAF8F4] transition-colors hover:border-[#FAF8F4] hover:bg-[#FAF8F4] hover:text-[#141413]"
            : "inline-flex min-h-[42px] items-center gap-1.5 border border-[#141413] bg-[#141413] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FAF8F4] transition-colors hover:border-[#E84A27] hover:bg-[#E84A27]"
        }
      >
        <span>Case Study</span>
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>

      {project.repoVisibility === "public" && project.repoUrl ? (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={
            dark
              ? "inline-flex min-h-[42px] items-center gap-1.5 border border-[#FAF8F4]/25 bg-transparent px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#FAF8F4]/90 transition-colors hover:border-[#FAF8F4] hover:text-[#FAF8F4]"
              : "inline-flex min-h-[42px] items-center gap-1.5 border border-[#DAD6CC] bg-[#FAF8F4] px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#141413] transition-colors hover:border-[#141413]"
          }
        >
          <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Source</span>
        </a>
      ) : (
        <span
          className={
            dark
              ? "inline-flex min-h-[42px] items-center gap-1.5 border border-[#FAF8F4]/20 bg-[#FAF8F4]/5 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FAF8F4]/75"
              : "inline-flex min-h-[42px] items-center gap-1.5 border border-[#DAD6CC] bg-[#EFECE3] px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5E5C57]"
          }
        >
          <Lock className="h-3 w-3" aria-hidden="true" />
          <span>Private Repo</span>
        </span>
      )}

      {project.releaseUrl && (
        <a
          href={project.releaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#C93818]/40 bg-[#FAF8F4] px-3.5 py-2 font-mono text-[11px] font-semibold text-[#C93818] transition-colors hover:border-[#C93818] hover:bg-[#C93818] hover:text-[#FAF8F4]"
        >
          <Tag className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{releaseTag ?? "Release"}</span>
        </a>
      )}

      {project.slug === "agentshield" && project.labAnchor && (
        <Link
          href={project.labAnchor}
          className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#C93818]/40 bg-[#FAF8F4] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C93818] transition-colors hover:border-[#C93818] hover:bg-[#C93818] hover:text-[#FAF8F4]"
        >
          <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Policy Lab</span>
        </Link>
      )}
    </div>
  );
}

/* ============================================================================
 * 01. GIGGLE GALLERY — Dark Charcoal #141413 Exhibition Plate
 * ========================================================================== */
const GIGGLE_VIEWS = [
  {
    id: "home",
    label: "Marketplace",
    src: "/images/projects/giggle-gallery/marketplace-home.png",
    alt: "Giggle Gallery live marketplace storefront",
  },
  {
    id: "detail",
    label: "Artwork Detail",
    src: "/images/projects/giggle-gallery/artwork-detail.png",
    alt: "Giggle Gallery artwork detail page",
  },
  {
    id: "tide",
    label: "Midnight Tide",
    src: "/images/projects/giggle-gallery/midnight-tide.png",
    alt: "Midnight Tide artwork featured in Giggle Gallery",
  },
] as const;

function GiggleGallerySpread({ project }: { project: PortfolioProject }) {
  const [viewIdx, setViewIdx] = useState(0);
  const current = GIGGLE_VIEWS[viewIdx];

  return (
    <article
      id="showcase-giggle-gallery"
      className="flex h-full w-full shrink-0 items-center bg-[#141413] text-[#FAF8F4] lg:px-10 xl:px-14 motion-safe:lg:w-screen"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-0 lg:py-8">
        {/* Left: Curator Narrative */}
        <div className="min-w-0 space-y-5 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="font-semibold text-[#E84A27]">{project.index}</span>
            <span className="h-3 w-px bg-[#FAF8F4]/25" aria-hidden="true" />
            <span className="text-[#FAF8F4]/75">Exhibition Plate · Live</span>
            <span className="bg-[#C8F135] px-2 py-0.5 text-[10px] font-semibold text-[#141413]">
              TEST MODE
            </span>
          </div>

          <h3 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#FAF8F4] sm:text-5xl">
            {project.name}
          </h3>

          <p className="font-serif text-xl italic leading-snug text-[#FAF8F4]/90">
            &ldquo;A mood-driven exhibition space backed by server-owned role
            boundaries and row-locked integer-paise checkout.&rdquo;
          </p>

          <p className="text-sm leading-relaxed text-[#FAF8F4]/75">
            {project.builtLine}
          </p>

          <p className="border-l-2 border-[#E84A27] pl-3 font-mono text-[11px] leading-relaxed text-[#FAF8F4]/70">
            Disclosure: {project.caveat}
          </p>

          <SpreadActions project={project} dark />
        </div>

        {/* Right: Gallery Wall Screenshots */}
        <div className="min-w-0 lg:col-span-7">
          <div className="relative border border-[#FAF8F4]/20 bg-[#0D0D0C] p-3 sm:p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#FAF8F4]/15 pb-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FAF8F4]/65">
                giggle-gallery-pi.vercel.app
              </span>
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Giggle Gallery views">
                {GIGGLE_VIEWS.map((view, idx) => (
                  <button
                    key={view.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === viewIdx}
                    onClick={() => setViewIdx(idx)}
                    className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                      idx === viewIdx
                        ? "border-[#C8F135] bg-[#C8F135] font-semibold text-[#141413]"
                        : "border-[#FAF8F4]/20 text-[#FAF8F4]/70 hover:border-[#FAF8F4]/60 hover:text-[#FAF8F4]"
                    }`}
                  >
                    {view.label}
                  </button>
                ))}
              </div>
            </div>

            <a
              href={project.demoUrl ?? "https://giggle-gallery-pi.vercel.app"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Giggle Gallery live app in a new tab"
              className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#141413]"
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 1024px) 92vw, 680px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </a>

            {/* Small Curator Print Inset (Desktop) */}
            <div className="mt-3 flex items-center justify-between gap-4 border-t border-[#FAF8F4]/15 pt-2.5">
              <div className="flex items-center gap-2.5">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden border border-[#FAF8F4]/30">
                  <Image
                    src="/images/projects/giggle-gallery/midnight-tide.png"
                    alt="Midnight Tide seeded artwork thumbnail"
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <span className="font-serif text-sm italic text-[#FAF8F4]/80">
                  Featured work: Midnight Tide — seeded edition
                </span>
              </div>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-[#C8F135] sm:inline">
                Next.js · Drizzle · Neon
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * 02. CONTEXTOS — Paper Light #FAF8F4 Architectural Schematic Canvas
 * ========================================================================== */
const CONTEXTOS_NODES = [
  {
    id: "ingest",
    num: "01",
    label: "Ingest",
    module: "CLI · FastAPI · MCP",
    detail: "Receives memories and queries through loopback REST, CLI commands, or permission-scoped STDIO MCP tools.",
  },
  {
    id: "scan",
    num: "02",
    label: "SecretScan",
    module: "PatternSecretScanner",
    detail: "Blocks or quarantines credential shapes and strips control sequences before anything reaches SQLite.",
  },
  {
    id: "wal",
    num: "03",
    label: "SQLite WAL",
    module: "Schema v7 · Provenance",
    detail: "Commits durable memories, slot-key temporal links, and tokenizer-basis telemetry inside embedded ACID storage.",
  },
  {
    id: "rrf",
    num: "04",
    label: "BM25+Vector RRF",
    module: "HybridRetrievalEngine",
    detail: "Synchronizes lexical BM25 and dense vector indexes from memory fingerprints and fuses rankings with RRF.",
  },
  {
    id: "compile",
    num: "05",
    label: "ContextCompiler",
    module: "Knapsack Optimizer",
    detail: "Packs non-redundant active facts strictly under prompt token budgets with `contextos inspect` explainability.",
  },
] as const;

function ContextOsSpread({ project }: { project: PortfolioProject }) {
  const [activeId, setActiveId] = useState<string>("scan");
  const current =
    CONTEXTOS_NODES.find((n) => n.id === activeId) ?? CONTEXTOS_NODES[0];

  return (
    <article
      id="showcase-contextos"
      className="flex h-full w-full shrink-0 items-center border-t border-[#DAD6CC] bg-[#FAF8F4] text-[#141413] lg:border-t-0 lg:px-10 xl:px-14 motion-safe:lg:w-screen motion-safe:lg:border-l"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-0 lg:py-8">
        {/* Left: Interactive Architectural Schematic */}
        <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
          <div className="border border-[#141413] bg-[#F6F3EC] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DAD6CC] pb-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C93818]">
                Architectural Schematic · Click any stage
              </span>
              <span className="border border-[#141413] bg-[#FAF8F4] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#141413]">
                v1.0.0-rc4 · 813 tests
              </span>
            </div>

            {/* Interactive Horizontal Node Chain */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-5">
              {CONTEXTOS_NODES.map((node, idx) => {
                const selected = node.id === current.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    className={`relative border p-3 text-left transition-colors ${
                      selected
                        ? "border-[#141413] bg-[#141413] text-[#FAF8F4]"
                        : "border-[#DAD6CC] bg-[#FAF8F4] text-[#141413] hover:border-[#141413]"
                    }`}
                  >
                    <span
                      className={`block font-mono text-[10px] font-semibold ${
                        selected ? "text-[#C8F135]" : "text-[#C93818]"
                      }`}
                    >
                      {node.num}
                    </span>
                    <span className="mt-1 block font-mono text-[11px] font-semibold leading-tight">
                      {node.label}
                    </span>
                    {idx < CONTEXTOS_NODES.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute -right-2 top-1/2 hidden -translate-y-1/2 font-mono text-xs text-[#C93818] sm:block"
                      >
                        →
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Selected Node Readout */}
            <div className="mt-4 border border-[#DAD6CC] bg-[#FAF8F4] p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display text-lg font-bold text-[#141413]">
                  {current.num}. {current.label}
                </h4>
                <span className="font-mono text-[11px] font-semibold text-[#C93818]">
                  {current.module}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5E5C57]">
                {current.detail}
              </p>
            </div>

            {/* Honest Synthetic Benchmark Note */}
            <div className="mt-4 grid gap-3 border-t border-[#DAD6CC] pt-4 sm:grid-cols-3 font-mono text-[11px]">
              <div>
                <span className="block text-[10px] uppercase text-[#5E5C57]">Tests (RC4)</span>
                <span className="font-bold text-[#141413]">813 passing</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-[#5E5C57]">Synthetic MRR</span>
                <span className="font-bold text-[#141413]">0.800 (100/1k)</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-[#5E5C57]">Deployment</span>
                <span className="font-bold text-[#141413]">Local-First Loopback</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Editorial Narrative */}
        <div className="order-1 min-w-0 space-y-5 lg:order-2 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="font-semibold text-[#C93818]">{project.index}</span>
            <span className="h-3 w-px bg-[#DAD6CC]" aria-hidden="true" />
            <span className="text-[#5E5C57]">Local-First Runtime</span>
          </div>

          <h3 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#141413] sm:text-5xl">
            {project.name}
          </h3>

          <p className="font-serif text-xl italic leading-snug text-[#141413]">
            &ldquo;Model-independent personal memory that knows what went stale
            and never leaks secrets into indexes.&rdquo;
          </p>

          <p className="text-sm leading-relaxed text-[#5E5C57]">
            {project.builtLine}
          </p>

          <p className="border-l-2 border-[#E84A27] pl-3 font-mono text-[11px] leading-relaxed text-[#5E5C57]">
            Note: {project.caveat}
          </p>

          <SpreadActions project={project} />
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * 03. KISH — Warm Ivory #F6F3EC Asymmetric Bilingual Studio Plate
 * ========================================================================== */
const KISH_STEPS = [
  { num: "01", en: "Book Slot", ta: "முன்பதிவு" },
  { num: "02", en: "Queue", ta: "வரிசை" },
  { num: "03", en: "Weigh", ta: "எடை" },
  { num: "04", en: "Grade", ta: "தரம்" },
  { num: "05", en: "Receipt", ta: "ரசீது" },
] as const;

function KishSpread({ project }: { project: PortfolioProject }) {
  const [lang, setLang] = useState<"en" | "ta">("en");
  const screenSrc =
    lang === "en"
      ? "/images/projects/kish/procurement-en.png"
      : "/images/projects/kish/procurement-ta.png";

  return (
    <article
      id="showcase-kish"
      className="flex h-full w-full shrink-0 items-center border-t border-[#DAD6CC] bg-[#F6F3EC] text-[#141413] lg:border-t-0 lg:px-10 xl:px-14 motion-safe:lg:w-screen motion-safe:lg:border-l"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-0 lg:py-8">
        <div className="min-w-0 space-y-5 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="font-semibold text-[#C93818]">{project.index}</span>
            <span className="h-3 w-px bg-[#DAD6CC]" aria-hidden="true" />
            <span className="text-[#5E5C57]">Bilingual Studio · EN / தமிழ்</span>
          </div>

          <h3 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#141413] sm:text-5xl">
            {project.name}
          </h3>

          <p className="font-serif text-xl italic leading-snug text-[#141413]">
            &ldquo;Making agricultural crop procurement transparent across both
            English and Tamil.&rdquo;
          </p>

          <p className="text-sm leading-relaxed text-[#5E5C57]">
            {project.builtLine}
          </p>

          {/* Compact 5-Stage Workflow Strip */}
          <div className="grid grid-cols-2 border border-[#141413] bg-[#FAF8F4] sm:grid-cols-5">
            {KISH_STEPS.map((st, idx) => (
              <div
                key={st.num}
                className={`p-2 text-center font-mono ${
                  idx < KISH_STEPS.length - 1 ? "border-b border-[#DAD6CC] sm:border-b-0 sm:border-r" : ""
                } ${idx === 4 ? "col-span-2 sm:col-span-1" : ""} ${idx % 2 === 0 && idx < 4 ? "border-r border-[#DAD6CC]" : ""}`}
              >
                <div className="text-[10px] font-semibold text-[#C93818]">{st.num}</div>
                <div className="mt-0.5 text-[10px] font-semibold text-[#141413]">
                  {lang === "en" ? st.en : st.ta}
                </div>
              </div>
            ))}
          </div>

          <SpreadActions project={project} />
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="border border-[#141413] bg-[#FAF8F4] p-3 sm:p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#DAD6CC] pb-2.5">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5E5C57]">
                kish-app.vercel.app
              </span>

              <div className="inline-flex border border-[#141413]" role="tablist" aria-label="KISH screenshot language">
                <button
                  type="button"
                  role="tab"
                  aria-selected={lang === "en"}
                  onClick={() => setLang("en")}
                  className={`px-3 py-1 font-mono text-[10px] font-semibold uppercase transition-colors ${
                    lang === "en"
                      ? "bg-[#141413] text-[#FAF8F4]"
                      : "bg-[#FAF8F4] text-[#5E5C57] hover:text-[#141413]"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={lang === "ta"}
                  onClick={() => setLang("ta")}
                  className={`px-3 py-1 font-mono text-[10px] font-semibold transition-colors ${
                    lang === "ta"
                      ? "bg-[#E84A27] text-[#FAF8F4]"
                      : "bg-[#FAF8F4] text-[#5E5C57] hover:text-[#141413]"
                  }`}
                >
                  தமிழ்
                </button>
              </div>
            </div>

            <a
              href={project.demoUrl ?? "https://kish-app.vercel.app"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open KISH bilingual demo in a new tab"
              className="group relative block aspect-[16/10] w-full overflow-hidden border border-[#DAD6CC] bg-[#F6F3EC]"
            >
              <Image
                src={screenSrc}
                alt={
                  lang === "en"
                    ? "KISH procurement workflow interface in English"
                    : "KISH procurement workflow interface in Tamil"
                }
                fill
                sizes="(max-width: 1024px) 92vw, 680px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </a>

            <p className="mt-2.5 font-mono text-[10px] text-[#5E5C57]">
              Toggle above to switch live between verified English &amp; தமிழ்
              screenshots. {project.caveat}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * 04. CIVORA — Dark Charcoal #141413 Native Android Studio Plate
 * ========================================================================== */
const CIVORA_SCREENS = [
  {
    id: "today",
    label: "Student Today",
    src: "/images/projects/civora/student-today.png",
    alt: "Civora Student Today dashboard on Android emulator",
  },
  {
    id: "dark",
    label: "Dark Profile",
    src: "/images/projects/civora/student-dark.png",
    alt: "Civora Dark appearance profile screen on Android emulator",
  },
  {
    id: "vendor",
    label: "Vendor Order",
    src: "/images/projects/civora/vendor-order.png",
    alt: "Civora Canteen Vendor order workspace on Android emulator",
  },
] as const;

function CivoraSpread({ project }: { project: PortfolioProject }) {
  const [idx, setIdx] = useState(0);
  const current = CIVORA_SCREENS[idx];

  return (
    <article
      id="showcase-civora"
      className="flex h-full w-full shrink-0 items-center bg-[#141413] text-[#FAF8F4] lg:px-10 xl:px-14 motion-safe:lg:w-screen motion-safe:lg:border-l motion-safe:lg:border-[#FAF8F4]/15"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-0 lg:py-8">
        {/* Left: Phone Hardware Viewport Switcher */}
        <div className="order-2 flex flex-col items-center gap-4 lg:order-1 lg:col-span-6">
          <div className="w-full max-w-[238px] rounded-[34px] border-[4px] border-[#383633] bg-[#0B0B0A] p-2.5 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8)]">
            <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-[#2A2927]" aria-hidden="true" />
            <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[24px] bg-[#0B0B0A]">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="240px"
                className="object-contain"
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Civora Android emulator screens">
            {CIVORA_SCREENS.map((screen, screenIdx) => (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={screenIdx === idx}
                onClick={() => setIdx(screenIdx)}
                className={`border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                  screenIdx === idx
                    ? "border-[#C8F135] bg-[#C8F135] font-semibold text-[#141413]"
                    : "border-[#FAF8F4]/25 text-[#FAF8F4]/75 hover:border-[#FAF8F4] hover:text-[#FAF8F4]"
                }`}
              >
                {screen.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Native Studio Copy */}
        <div className="order-1 min-w-0 space-y-5 lg:order-2 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="font-semibold text-[#E84A27]">{project.index}</span>
            <span className="h-3 w-px bg-[#FAF8F4]/25" aria-hidden="true" />
            <span className="text-[#FAF8F4]/75">Native Android Studio</span>
            <span className="border border-[#FAF8F4]/25 px-2 py-0.5 text-[10px] text-[#FAF8F4]/85">
              Kotlin · Compose
            </span>
          </div>

          <h3 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#FAF8F4] sm:text-5xl">
            {project.name}
          </h3>

          <p className="font-serif text-xl italic leading-snug text-[#FAF8F4]/90">
            &ldquo;Seven role-scoped campus workspaces governed by Firebase
            custom claims and transactional Cloud Functions.&rdquo;
          </p>

          <p className="text-sm leading-relaxed text-[#FAF8F4]/75">
            {project.builtLine}
          </p>

          <div className="flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#FAF8F4]/80">
            {["Material 3", "StateFlow", "Node 22 Functions", "Firestore Rules"].map(
              (chip) => (
                <span key={chip} className="border border-[#FAF8F4]/20 px-2.5 py-1">
                  {chip}
                </span>
              )
            )}
          </div>

          <p className="border-l-2 border-[#E84A27] pl-3 font-mono text-[11px] leading-relaxed text-[#FAF8F4]/70">
            Emulator note: {project.caveat}
          </p>

          <SpreadActions project={project} dark />
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * 05. AGENTSHIELD — Paper Light #FAF8F4 Security Blueprint
 * ========================================================================== */
const VERDICTS = [
  {
    id: "allow",
    decision: "ALLOW",
    payload: "GET /api/docs/architecture?limit=5",
    rule: "PolicyVersion.allowRead == true",
    outcome: "Permitted to safe local mock handler; audit record appended.",
    style: "border-[#141413] bg-[#C8F135] text-[#141413]",
    icon: ShieldCheck,
  },
  {
    id: "approval",
    decision: "APPROVAL_REQUIRED",
    payload: "POST /api/db/archive_old_orders",
    rule: "Write scope OR elevated risk score",
    outcome: "Paused for 300s single-use human approval token with 409 anti-replay.",
    style: "border-[#B45309]/50 bg-[#FEF3C7] text-[#78350F]",
    icon: Clock3,
  },
  {
    id: "block",
    decision: "BLOCK",
    payload: "exec('env | grep sk_live_994')",
    rule: "Deterministic deny overrules advisory LLM",
    outcome: "Fail-closed rejection; credential shape redacted before audit write.",
    style: "border-[#E84A27] bg-[#E84A27] text-[#FAF8F4]",
    icon: ShieldOff,
  },
] as const;

function AgentShieldSpread({ project }: { project: PortfolioProject }) {
  const [selectedId, setSelectedId] = useState<string>("allow");
  const active = VERDICTS.find((v) => v.id === selectedId) ?? VERDICTS[0];

  return (
    <article
      id="showcase-agentshield"
      className="flex h-full w-full shrink-0 items-center border-t border-[#DAD6CC] bg-[#FAF8F4] text-[#141413] lg:border-t-0 lg:px-10 xl:px-14 motion-safe:lg:w-screen motion-safe:lg:border-l"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-0 lg:py-8">
        <div className="min-w-0 space-y-5 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="font-semibold text-[#C93818]">{project.index}</span>
            <span className="h-3 w-px bg-[#DAD6CC]" aria-hidden="true" />
            <span className="text-[#5E5C57]">Security Blueprint</span>
            <span className="inline-flex items-center gap-1 border border-[#DAD6CC] bg-[#EFECE3] px-2 py-0.5 text-[10px] font-semibold text-[#5E5C57]">
              <Lock className="h-2.5 w-2.5" aria-hidden="true" />
              PRIVATE REPO
            </span>
          </div>

          <h3 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#141413] sm:text-5xl">
            {project.name}
          </h3>

          <p className="font-serif text-xl italic leading-snug text-[#141413]">
            &ldquo;No AI agent touches a tool directly — deterministic policy
            always outranks probabilistic prompts.&rdquo;
          </p>

          <p className="text-sm leading-relaxed text-[#5E5C57]">
            {project.builtLine}
          </p>

          <p className="border-l-2 border-[#E84A27] pl-3 font-mono text-[11px] leading-relaxed text-[#5E5C57]">
            Disclosure: {project.caveat} Source repository is currently private.
          </p>

          <SpreadActions project={project} />
        </div>

        {/* Interactive Verdict Blueprint */}
        <div className="min-w-0 lg:col-span-7">
          <div className="border border-[#141413] bg-[#F6F3EC] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DAD6CC] pb-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C93818]">
                7-Stage Verdict Preview · Simulated Tools
              </span>
              <span className="font-mono text-[10px] font-semibold text-[#141413]">
                Policy &gt; Advisory LLM
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {VERDICTS.map((v) => {
                const Icon = v.icon;
                const isSelected = v.id === active.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedId(v.id)}
                    className={`w-full border p-4 text-left transition-all ${
                      isSelected
                        ? "border-[#141413] bg-[#FAF8F4] shadow-[4px_4px_0_0_#141413]"
                        : "border-[#DAD6CC] bg-[#FAF8F4]/60 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${v.style}`}
                      >
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        <span>{v.decision}</span>
                      </span>
                      <span className="font-mono text-[10px] text-[#5E5C57]">
                        {v.rule}
                      </span>
                    </div>
                    <div className="mt-2 font-mono text-xs text-[#141413]">
                      {v.payload}
                    </div>
                    <p className="mt-1 text-xs text-[#5E5C57]">{v.outcome}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * Main Export — Controlled Desktop Horizontal Pin + Mobile Vertical Stack
 * ========================================================================== */
export function EditorialFlagshipShowcases() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  const bySlug = new Map(flagshipProjects.map((p) => [p.slug, p]));
  const giggleGallery = bySlug.get("giggle-gallery");
  const contextos = bySlug.get("contextos");
  const kish = bySlug.get("kish");
  const civora = bySlug.get("civora");
  const agentshield = bySlug.get("agentshield");

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track || typeof window === "undefined") return;

    if (!gsapRegistered) {
      gsap.registerPlugin(ScrollTrigger);
      gsapRegistered = true;
    }

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          const getDistance = () =>
            Math.max(0, track.scrollWidth - wrapper.clientWidth);

          const tween = gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              pin: true,
              scrub: 0.65,
              start: "top 68px",
              end: () => `+=${Math.max(getDistance(), 1200)}`,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                setProgress(self.progress);
                const idx = Math.min(
                  CHAPTERS.length - 1,
                  Math.max(0, Math.round(self.progress * (CHAPTERS.length - 1)))
                );
                setActiveIdx(idx);
              },
            },
          });

          triggerRef.current = tween.scrollTrigger ?? null;
        }, wrapper);

        ScrollTrigger.refresh();

        return () => {
          triggerRef.current = null;
          ctx.revert();
        };
      }
    );

    return () => mm.revert();
  }, []);

  const jumpToChapter = (idx: number, slug: string) => {
    setActiveIdx(idx);
    const st = triggerRef.current;
    if (st) {
      const targetY =
        st.start + (st.end - st.start) * (idx / Math.max(1, CHAPTERS.length - 1));
      window.scrollTo({ top: targetY, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(`showcase-${slug}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="flagship-showcases"
      aria-labelledby="flagship-showcases-heading"
      className="bg-[#EFECE3] text-[#141413]"
    >
      {/* Section Header */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-5 pb-8 pt-14 sm:px-8">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C93818]">
            02 · SELECTED FLAGSHIP WORK · 01 — 05
          </p>
          <h2
            id="flagship-showcases-heading"
            className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#141413] sm:text-4xl"
          >
            Five bespoke{" "}
            <span className="font-serif font-normal italic">case spreads.</span>
          </h2>
        </div>

        <Link
          href="/projects"
          className="inline-flex min-h-[40px] items-center gap-1.5 border-b border-[#141413] pb-0.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#141413] transition-colors hover:border-[#C93818] hover:text-[#C93818]"
        >
          <span>View All 11 Projects</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Pinned Desktop Stage / Stacked Mobile Container */}
      <div ref={wrapperRef} className="relative overflow-hidden border-y border-[#141413]">
        {/* Persistent Chapter Jump Bar & Progress Hairline */}
        <div className="relative z-20 border-b border-[#DAD6CC] bg-[#FAF8F4]/95 backdrop-blur-sm">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-2.5 sm:px-8">
            <div className="flex items-center gap-1.5 overflow-x-auto" role="tablist" aria-label="Flagship chapters">
              {CHAPTERS.map((ch, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={ch.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => jumpToChapter(idx, ch.slug)}
                    className={`inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                      isActive
                        ? "border-[#141413] bg-[#141413] text-[#FAF8F4]"
                        : "border-[#DAD6CC] bg-[#F6F3EC] text-[#5E5C57] hover:border-[#141413] hover:text-[#141413]"
                    }`}
                  >
                    <span className={isActive ? "text-[#C8F135]" : "text-[#C93818]"}>
                      {ch.index}
                    </span>
                    <span className="hidden sm:inline">{ch.shortName}</span>
                  </button>
                );
              })}
            </div>

            <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-[#5E5C57] lg:inline">
              Scroll to traverse → {CHAPTERS[activeIdx]?.index} / 05
            </span>
          </div>

          <div
            aria-hidden="true"
            className="h-[2px] w-full bg-[#DAD6CC]"
          >
            <div
              className="h-full origin-left bg-[#E84A27] transition-transform duration-150"
              style={{ transform: `scaleX(${Math.max(0.06, progress)})` }}
            />
          </div>
        </div>

        {/* 5-Spread Track: Horizontal Flex on >=lg with motion-safe, Vertical Stack on <lg or reduced-motion */}
        <div
          ref={trackRef}
          className="flex flex-col motion-safe:lg:min-h-[calc(100vh-8rem)] motion-safe:lg:w-max motion-safe:lg:flex-row motion-safe:lg:items-stretch"
        >
          {giggleGallery && <GiggleGallerySpread project={giggleGallery} />}
          {contextos && <ContextOsSpread project={contextos} />}
          {kish && <KishSpread project={kish} />}
          {civora && <CivoraSpread project={civora} />}
          {agentshield && <AgentShieldSpread project={agentshield} />}
        </div>
      </div>
    </section>
  );
}
