"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ViewTransition,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock3,
  ExternalLink,
  Film,
  FlaskConical,
  FolderGit2,
  Lock,
  Pause,
  Play,
  ShieldCheck,
  ShieldOff,
  Tag,
  X,
} from "lucide-react";
import { flagshipProjects, type PortfolioProject } from "@/data/projects";
import { getFilmBySlug, type ProjectFilm } from "@/data/films";
import { useSafeReducedMotion } from "@/components/motion/MotionPrimitives";
import {
  SectionHeadingReveal,
  TextHoverLink,
  VariableText,
} from "@/components/motion/TypographyPrimitives";

let gsapRegistered = false;

const SWISS_EASE = [0.22, 1, 0.36, 1] as const;

const CHAPTERS = [
  { index: "01", slug: "giggle-gallery", shortName: "Giggle Gallery" },
  { index: "02", slug: "contextos", shortName: "ContextOS" },
  { index: "03", slug: "kish", shortName: "KISH" },
  { index: "04", slug: "civora", shortName: "Civora" },
  { index: "05", slug: "agentshield", shortName: "AgentShield" },
] as const;

/* -------------------------------------------------------------------------- *
 * Lazy Hover-to-Play Film Preview Helpers (preload="none" until triggered)
 * -------------------------------------------------------------------------- */
function formatClipDuration(seconds: number): string {
  const rounded = Math.max(0, Math.round(seconds));
  const mins = Math.floor(rounded / 60);
  const secs = rounded % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function useLazyFilmPreview(
  slug: string,
  visibilityRef: React.RefObject<HTMLElement | null>
) {
  const film = getFilmBySlug(slug);
  const prefersReduced = useSafeReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    if (!(hovered || focused || pinned)) return;
    const el = visibilityRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setInView(visible);
        if (!visible) {
          setHovered(false);
          setFocused(false);
          setPinned(false);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visibilityRef, hovered, focused, pinned]);

  const isActive =
    Boolean(film) && !prefersReduced && inView && (hovered || focused || pinned);

  const hoverHandlers = {
    onPointerEnter: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType === "mouse" && !prefersReduced) {
        setHovered(true);
      }
    },
    onPointerLeave: () => {
      setHovered(false);
    },
    onFocus: (e: React.FocusEvent<HTMLElement>) => {
      if (prefersReduced) return;
      if ((e.target as HTMLElement | null)?.closest("[data-preview-toggle]"))
        return;
      try {
        if (
          e.currentTarget.matches(":focus-visible") ||
          e.target.matches?.(":focus-visible")
        ) {
          setFocused(true);
        }
      } catch {
        setFocused(true);
      }
    },
    onBlur: (e: React.FocusEvent<HTMLElement>) => {
      if ((e.target as HTMLElement | null)?.closest("[data-preview-toggle]"))
        return;
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
        setFocused(false);
      }
    },
  };

  const togglePinned = () => {
    if (prefersReduced) return;
    const nextPinned = !pinned;
    setPinned(nextPinned);
    if (!nextPinned) {
      setFocused(false);
      setHovered(false);
    }
  };

  const closePinned = () => {
    setPinned(false);
    setHovered(false);
    setFocused(false);
  };

  return {
    film,
    prefersReduced: Boolean(prefersReduced),
    isActive,
    pinned,
    hovered,
    hoverHandlers,
    togglePinned,
    closePinned,
  };
}

function FlagshipFilmVideo({
  film,
  objectFit = "cover",
}: {
  film: ProjectFilm;
  objectFit?: "cover" | "contain";
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.play().catch(() => {
      // Ignore autoplay cancellation when unmounted quickly
    });
    return () => {
      el.pause();
    };
  }, [film.videoSrc]);

  return (
    <video
      ref={videoRef}
      poster={film.posterSrc}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      aria-label={`${film.title} muted preview clip`}
      className={`h-full w-full ${
        objectFit === "contain"
          ? "bg-[#0B0F16] object-contain"
          : "object-cover object-top"
      }`}
    >
      <source src={film.videoSrc} type="video/webm" />
      <track
        kind="captions"
        src={film.captionsSrc}
        srcLang="en"
        label="English captions"
        default
      />
    </video>
  );
}

function SpreadTitle({
  name,
  slug,
  active,
}: {
  name: string;
  slug: string;
  active: boolean;
}) {
  const prefersReduced = useSafeReducedMotion();

  return (
    <h3
      className={`inline-flex items-center gap-2.5 font-display text-3xl font-bold tracking-[-0.03em] text-[#F3F5F8] transition-transform duration-200 sm:text-4xl xl:text-[2.6rem] ${
        active && !prefersReduced ? "translate-x-[5px]" : ""
      }`}
    >
      <Link
        href={`/projects/${slug}`}
        className="transition-colors duration-150 hover:text-[#7AA2FF]"
      >
        <VariableText active={active} weightShift>
          {name}
        </VariableText>
      </Link>
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 text-[#7AA2FF] transition-all duration-200 ${
          active ? "translate-x-0 opacity-100" : "-translate-x-1.5 opacity-0"
        }`}
      >
        <ArrowRight className="h-6 w-6 sm:h-7 sm:w-7" />
      </span>
    </h3>
  );
}

/**
 * Audit #12: Explicit separate Preview toggle button (strictly decoupled from Case Study link).
 */
function PreviewControlButton({
  active,
  pinned,
  durationSec,
  onToggle,
}: {
  active: boolean;
  pinned: boolean;
  durationSec: number;
  onToggle: () => void;
}) {
  return (
    <>
      <span className="hidden items-center gap-1.5 rounded border border-[#273142] bg-[#0F141C] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#B3BDCC] motion-reduce:inline-flex">
        <Film className="h-3 w-3" aria-hidden="true" />
        <span>Film in Case Study</span>
      </span>

      <button
        type="button"
        data-preview-toggle="true"
        onClick={onToggle}
        aria-pressed={pinned}
        className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded border px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7AA2FF] motion-reduce:hidden ${
          active
            ? "border-[#0047FF] bg-[#0047FF] text-[#FFFFFF]"
            : "border-[#273142] bg-[#0F141C] text-[#F3F5F8] hover:border-[#7AA2FF] hover:text-[#7AA2FF]"
        }`}
      >
        {pinned ? (
          <Pause className="h-2.5 w-2.5" aria-hidden="true" />
        ) : (
          <Play className="h-2.5 w-2.5" aria-hidden="true" />
        )}
        <span>
          {pinned
            ? "Stop Preview"
            : active
              ? "Playing Clip"
              : `▶ Preview · ${formatClipDuration(durationSec)}`}
        </span>
      </button>
    </>
  );
}

/* -------------------------------------------------------------------------- *
 * Unified Dark Exhibition Action Bar (High Contrast on #0F141C / #161D28)
 * -------------------------------------------------------------------------- */
function SpreadActions({ project }: { project: PortfolioProject }) {
  const hasPublicDemo =
    project.deploymentVisibility === "public-live" && Boolean(project.demoUrl);
  const isKish = project.slug === "kish";
  const releaseTag = project.releaseUrl?.split("/").pop();

  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-1">
      {hasPublicDemo && project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded border border-[#0047FF] bg-[#0047FF] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FFFFFF] transition-colors hover:border-[#7AA2FF] hover:bg-[#0035C5]"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isKish ? "Interactive Demo" : "Live Demo"}</span>
        </a>
      )}

      <Link
        href={`/projects/${project.slug}`}
        className="inline-flex min-h-[42px] items-center gap-1.5 rounded border border-[#7AA2FF]/50 bg-[#161D28] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#F3F5F8] transition-colors hover:border-[#7AA2FF] hover:bg-[#0047FF] hover:text-[#FFFFFF]"
      >
        <span>Case Study</span>
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>

      {project.repoVisibility === "public" && project.repoUrl ? (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded border border-[#273142] bg-transparent px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#B3BDCC] transition-colors hover:border-[#7AA2FF] hover:text-[#F3F5F8]"
        >
          <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Source</span>
        </a>
      ) : (
        <span className="inline-flex min-h-[42px] items-center gap-1.5 rounded border border-[#273142] bg-[#161D28] px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#B3BDCC]">
          <Lock className="h-3 w-3" aria-hidden="true" />
          <span>Private Repo</span>
        </span>
      )}

      {project.releaseUrl && (
        <a
          href={project.releaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded border border-[#273142] bg-[#161D28] px-3.5 py-2 font-mono text-[11px] font-semibold text-[#7AA2FF] transition-colors hover:border-[#7AA2FF] hover:bg-[#0047FF] hover:text-[#FFFFFF]"
        >
          <Tag className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{releaseTag ?? "Release"}</span>
        </a>
      )}

      {project.slug === "agentshield" && project.labAnchor && (
        <Link
          href={project.labAnchor}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded border border-[#273142] bg-[#161D28] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7AA2FF] transition-colors hover:border-[#7AA2FF] hover:bg-[#0047FF] hover:text-[#FFFFFF]"
        >
          <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Policy Lab</span>
        </Link>
      )}
    </div>
  );
}

/* ============================================================================
 * PLATE 01 · GIGGLE GALLERY — Full-Stack Marketplace & Auction Plate
 * ========================================================================== */
const GIGGLE_VIEWS = [
  {
    id: "home",
    label: "Marketplace",
    caption: "Live storefront · Curated mood shelves",
    src: "/images/projects/giggle-gallery/marketplace-home.png",
    alt: "Giggle Gallery live marketplace storefront",
  },
  {
    id: "detail",
    label: "Artwork Detail",
    caption: "Edition view · Server-owned role boundaries",
    src: "/images/projects/giggle-gallery/artwork-detail.png",
    alt: "Giggle Gallery artwork detail page",
  },
  {
    id: "tide",
    label: "Midnight Tide",
    caption: "Seeded edition · Integer-paise checkout",
    src: "/images/projects/giggle-gallery/midnight-tide.png",
    alt: "Midnight Tide artwork featured in Giggle Gallery",
  },
] as const;

function GiggleGallerySpread({
  project,
  isPinned,
  isInert,
}: {
  project: PortfolioProject;
  isPinned: boolean;
  isInert: boolean;
}) {
  const [viewIdx, setViewIdx] = useState(0);
  const spreadRef = useRef<HTMLElement>(null);
  const preview = useLazyFilmPreview(project.slug, spreadRef);
  const prefersReduced = preview.prefersReduced;
  const current = GIGGLE_VIEWS[viewIdx];

  return (
    <article
      ref={spreadRef}
      id="showcase-giggle-gallery"
      inert={isInert || undefined}
      aria-hidden={isInert || undefined}
      className={`flex min-h-full shrink-0 self-stretch items-center bg-[#0F141C] text-[#F3F5F8] ${
        isPinned ? "w-screen px-8 xl:px-12" : "w-full border-b border-[#273142] lg:px-8 xl:px-12"
      }`}
    >
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-6 px-4 py-8 md:px-6 lg:grid-cols-12 lg:gap-8 lg:px-0 lg:py-3">
        <div className="min-w-0 space-y-3.5 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="font-semibold text-[#7AA2FF]">
              PLATE {project.index}
            </span>
            <span className="h-3 w-px bg-[#273142]" aria-hidden="true" />
            <span className="text-[#B3BDCC]">Full-Stack Marketplace</span>
            <span className="rounded border border-[#FF7A59]/50 bg-[#FF7A59]/10 px-2 py-0.5 text-[10px] font-semibold text-[#FF7A59]">
              TEST MODE
            </span>
          </div>

          <SpreadTitle
            name={project.name}
            slug={project.slug}
            active={preview.isActive}
          />

          <p className="font-serif text-lg italic leading-snug text-[#F3F5F8]/95">
            &ldquo;Server-owned role boundaries, scoped Blob upload intents, and
            row-locked integer-paise checkout.&rdquo;
          </p>

          <p className="text-sm leading-relaxed text-[#B3BDCC]">
            {project.builtLine}
          </p>

          <p className="border-l-2 border-[#0047FF] pl-3 font-mono text-[11px] leading-relaxed text-[#B3BDCC]">
            Scope: {project.caveat}
          </p>

          <SpreadActions project={project} />
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="relative rounded border border-[#273142] bg-[#161D28] p-3">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#273142] pb-2">
              <a
                href={project.demoUrl ?? "https://giggle-gallery-pi.vercel.app"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7AA2FF] transition-colors hover:text-[#F3F5F8]"
              >
                <span>giggle-gallery-pi.vercel.app</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>

              <div
                className="flex flex-wrap gap-1.5"
                role="tablist"
                aria-label="Giggle Gallery views"
                onKeyDown={(e) => {
                  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
                  e.preventDefault();
                  const delta = e.key === "ArrowRight" ? 1 : -1;
                  setViewIdx(
                    (prev) =>
                      (prev + delta + GIGGLE_VIEWS.length) % GIGGLE_VIEWS.length
                  );
                }}
              >
                {GIGGLE_VIEWS.map((view, idx) => {
                  const selected = idx === viewIdx;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setViewIdx(idx)}
                      className={`relative rounded border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                        selected
                          ? "border-[#0047FF] bg-[#0047FF] font-semibold text-[#FFFFFF]"
                          : "border-[#273142] text-[#B3BDCC] hover:border-[#7AA2FF] hover:text-[#F3F5F8]"
                      }`}
                    >
                      <span className="relative z-10">{view.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative">
              <ViewTransition name="project-hero-giggle-gallery">
                <div
                  role={prefersReduced ? undefined : "button"}
                  tabIndex={prefersReduced ? undefined : 0}
                  aria-pressed={prefersReduced ? undefined : preview.pinned}
                  aria-label={
                    prefersReduced
                      ? undefined
                      : preview.isActive
                        ? "Stop inline Giggle Gallery preview"
                        : "Play inline Giggle Gallery preview"
                  }
                  onClick={prefersReduced ? undefined : preview.togglePinned}
                  onKeyDown={(e) => {
                    if (prefersReduced) return;
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      preview.togglePinned();
                    }
                  }}
                  {...preview.hoverHandlers}
                  className={`group relative block aspect-[16/9] w-full overflow-hidden rounded bg-[#0B0F16] ${
                    prefersReduced ? "" : "cursor-pointer"
                  }`}
                >
                  <div className="relative h-full w-full">
                    <Image
                      key={current.id}
                      src={current.src}
                      alt={current.alt}
                      fill
                      sizes="(max-width: 1024px) 92vw, 640px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>

                  {preview.isActive && preview.film && (
                    <AnimatePresence>
                      <m.div
                        key="giggle-film-preview"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22, ease: SWISS_EASE }}
                        className="pointer-events-none absolute inset-0 z-10 bg-[#0B0F16]"
                      >
                        <FlagshipFilmVideo film={preview.film} />
                      </m.div>
                    </AnimatePresence>
                  )}
                </div>
              </ViewTransition>

              {preview.film && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 flex items-center gap-1.5 rounded border border-[#273142] bg-[#0F141C]/90 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#F3F5F8]"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      preview.isActive ? "bg-[#7AA2FF]" : "bg-[#FF7A59]"
                    }`}
                  />
                  <span>
                    {prefersReduced
                      ? "Case study holds full film"
                      : preview.isActive
                        ? "Live preview · Muted loop"
                        : "Tap / Hover to preview clip"}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 border-t border-[#273142] pt-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded border border-[#273142]">
                  <Image
                    src="/images/projects/giggle-gallery/midnight-tide.png"
                    alt="Midnight Tide seeded artwork thumbnail"
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <span className="truncate font-serif text-sm italic text-[#B3BDCC]">
                  {current.caption}
                </span>
              </div>
              {preview.film && (
                <PreviewControlButton
                  active={preview.isActive}
                  pinned={preview.pinned}
                  durationSec={preview.film.durationSec}
                  onToggle={preview.togglePinned}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * PLATE 02 · CONTEXTOS — Hybrid Retrieval & Memory Runtime Schematic
 * ========================================================================== */
const CONTEXTOS_NODES = [
  {
    id: "ingest",
    num: "01",
    label: "Ingest",
    module: "CLI · FastAPI · MCP",
    detail:
      "Receives memories and queries through loopback REST, CLI commands, or permission-scoped STDIO MCP tools.",
  },
  {
    id: "scan",
    num: "02",
    label: "SecretScan",
    module: "PatternSecretScanner",
    detail:
      "Blocks or quarantines credential shapes and strips control sequences before anything reaches SQLite.",
  },
  {
    id: "wal",
    num: "03",
    label: "SQLite WAL",
    module: "Schema v7 · Provenance",
    detail:
      "Commits durable memories, slot-key temporal links, and tokenizer-basis telemetry inside embedded ACID storage.",
  },
  {
    id: "rrf",
    num: "04",
    label: "BM25+Vector RRF",
    module: "HybridRetrievalEngine",
    detail:
      "Synchronizes lexical BM25 and dense vector indexes from memory fingerprints and fuses rankings with RRF (k = 60).",
  },
  {
    id: "compile",
    num: "05",
    label: "Compiler",
    module: "Knapsack Optimizer",
    detail:
      "Packs non-redundant active facts strictly under prompt token budgets with `contextos inspect` explainability.",
  },
] as const;

const RRF_K = 60;
const rrfScore = (rank: number) => 1 / (RRF_K + rank);

const RRF_CANDIDATES = [
  { id: "slot-a", label: "auth.jwt_rotation", bm25Rank: 1, vecRank: 2 },
  { id: "slot-b", label: "sqlite.wal_mode", bm25Rank: 4, vecRank: 1 },
  { id: "slot-c", label: "mcp.stdio_scope", bm25Rank: 2, vecRank: 6 },
].map((c) => {
  const lexical = rrfScore(c.bm25Rank);
  const vector = rrfScore(c.vecRank);
  return { ...c, lexical, vector, total: lexical + vector };
});

const RRF_MAX = Math.max(...RRF_CANDIDATES.map((c) => c.total));

function ContextOsSpread({
  project,
  isPinned,
  isInert,
}: {
  project: PortfolioProject;
  isPinned: boolean;
  isInert: boolean;
}) {
  const [activeId, setActiveId] = useState<string>("rrf");
  const spreadRef = useRef<HTMLElement>(null);
  const preview = useLazyFilmPreview(project.slug, spreadRef);
  const prefersReduced = preview.prefersReduced;
  const activeIdx = Math.max(
    0,
    CONTEXTOS_NODES.findIndex((n) => n.id === activeId)
  );
  const current = CONTEXTOS_NODES[activeIdx] ?? CONTEXTOS_NODES[0];
  const rrfRevealFactor =
    activeIdx >= 3 ? 1 : activeIdx === 2 ? 0.72 : activeIdx === 1 ? 0.48 : 0.3;

  return (
    <article
      ref={spreadRef}
      id="showcase-contextos"
      inert={isInert || undefined}
      aria-hidden={isInert || undefined}
      className={`flex min-h-full shrink-0 self-stretch items-center bg-[#0F141C] text-[#F3F5F8] ${
        isPinned
          ? "w-screen border-l border-[#273142] px-8 xl:px-12"
          : "w-full border-b border-[#273142] lg:px-8 xl:px-12"
      }`}
    >
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-6 px-4 py-8 md:px-6 lg:grid-cols-12 lg:gap-8 lg:px-0 lg:py-3">
        <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
          <div className="rounded border border-[#273142] bg-[#161D28] p-3.5 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#273142] pb-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7AA2FF]">
                Architectural Schematic · Click any stage
              </span>
              <span className="rounded border border-[#273142] bg-[#0F141C] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#F3F5F8]">
                v1.0.0-rc4 · 813 tests
              </span>
            </div>

            {preview.film && (
              <div
                {...preview.hoverHandlers}
                className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded border border-[#273142] bg-[#0F141C] px-2.5 py-1.5 transition-colors hover:border-[#7AA2FF]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <ViewTransition name="project-hero-contextos">
                    <div className="relative h-7 w-12 shrink-0 overflow-hidden rounded border border-[#273142] bg-[#161D28]">
                      <Image
                        src={preview.film.posterSrc}
                        alt={preview.film.posterAlt}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                  </ViewTransition>
                  <div className="min-w-0 font-mono text-[9.5px] uppercase tracking-[0.1em]">
                    <span className="block truncate font-semibold text-[#F3F5F8]">
                      {prefersReduced
                        ? "RRF Lab film in Case Study"
                        : "RRF Simulation Clip"}
                    </span>
                    <span className="block truncate text-[#B3BDCC]">
                      {preview.film.sourceBadge}
                    </span>
                  </div>
                </div>
                <PreviewControlButton
                  active={preview.isActive}
                  pinned={preview.pinned}
                  durationSec={preview.film.durationSec}
                  onToggle={preview.togglePinned}
                />
              </div>
            )}

            <div className="relative mt-2.5">
              {/* Interactive 5-Stage Pipeline Chain */}
              <div className="relative">
                <svg
                  viewBox="0 0 1000 24"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-6 w-full -translate-y-1/2 sm:block"
                >
                  {[0, 1, 2, 3].map((segIdx) => {
                    const x1 = 100 + segIdx * 200;
                    const x2 = x1 + 200;
                    const isActiveEdge = segIdx < activeIdx;
                    return (
                      <g key={segIdx}>
                        <line
                          x1={x1}
                          y1={12}
                          x2={x2}
                          y2={12}
                          stroke={isActiveEdge ? "#0047FF" : "#273142"}
                          strokeWidth={isActiveEdge ? 2.2 : 1.5}
                          className="svg-flow-line transition-colors duration-300"
                        />
                        <circle
                          cx={(x1 + x2) / 2}
                          cy={12}
                          r={isActiveEdge ? 3.5 : 2.5}
                          fill={isActiveEdge ? "#7AA2FF" : "#273142"}
                        />
                      </g>
                    );
                  })}
                </svg>

                <div className="relative z-10 grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {CONTEXTOS_NODES.map((node, idx) => {
                    const selected = node.id === current.id;
                    const passed = idx < activeIdx;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveId(node.id)}
                        aria-pressed={selected}
                        className={`relative rounded border p-2.5 text-left transition-colors ${
                          selected
                            ? "border-[#0047FF] bg-[#0047FF] text-[#FFFFFF]"
                            : passed
                              ? "border-[#7AA2FF]/50 bg-[#0F141C] text-[#F3F5F8] hover:border-[#7AA2FF]"
                              : "border-[#273142] bg-[#0F141C] text-[#B3BDCC] hover:border-[#7AA2FF] hover:text-[#F3F5F8]"
                        } ${idx === 4 ? "col-span-2 sm:col-span-1" : ""}`}
                      >
                        <span
                          className={`relative z-10 block font-mono text-[10px] font-semibold ${
                            selected ? "text-[#F3F5F8]" : "text-[#7AA2FF]"
                          }`}
                        >
                          {node.num}
                        </span>
                        <span className="relative z-10 mt-0.5 block font-mono text-[11px] font-semibold leading-tight">
                          {node.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Node Detail */}
              <div className="mt-2.5 min-h-[68px] rounded border border-[#273142] bg-[#0F141C] p-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-[#F3F5F8]">
                    {current.num}. {current.label}
                  </h4>
                  <span className="font-mono text-[11px] font-semibold text-[#7AA2FF]">
                    {current.module}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#B3BDCC]">
                  {current.detail}
                </p>
              </div>

              {/* Illustrative RRF Fusion Bars */}
              <div className="mt-2.5 rounded border border-[#273142] bg-[#0F141C] p-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                  <span className="font-semibold uppercase tracking-[0.14em] text-[#F3F5F8]">
                    Illustrative RRF Fusion · 1 / (60 + rank)
                  </span>
                  <span className="flex items-center gap-3 text-[#B3BDCC]">
                    <span className="inline-flex items-center gap-1">
                      <span
                        className="h-2 w-2 bg-[#7AA2FF]"
                        aria-hidden="true"
                      />
                      BM25
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span
                        className="h-2 w-2 bg-[#FF7A59]"
                        aria-hidden="true"
                      />
                      Vector
                    </span>
                  </span>
                </div>

                <div className="mt-2 space-y-1.5">
                  {RRF_CANDIDATES.map((cand) => {
                    const lexicalRatio =
                      (cand.lexical / RRF_MAX) * rrfRevealFactor;
                    const vectorRatio =
                      (cand.vector / RRF_MAX) * rrfRevealFactor;
                    return (
                      <div
                        key={cand.id}
                        className="grid grid-cols-[118px_1fr_58px] items-center gap-2 font-mono text-[10px]"
                      >
                        <span className="truncate font-medium text-[#F3F5F8]">
                          {cand.label}
                        </span>
                        <div className="relative h-2 w-full overflow-hidden rounded bg-[#161D28]">
                          <div className="flex h-full w-full">
                            <div
                              className="h-full origin-left bg-[#7AA2FF] transition-transform duration-300 ease-out"
                              style={{
                                width: "50%",
                                transform: `scaleX(${Math.max(
                                  0.08,
                                  Math.min(1, lexicalRatio * 2)
                                ).toFixed(3)})`,
                              }}
                            />
                            <div
                              className="h-full origin-left bg-[#FF7A59] transition-transform duration-300 ease-out"
                              style={{
                                width: "50%",
                                transform: `scaleX(${Math.max(
                                  0.08,
                                  Math.min(1, vectorRatio * 2)
                                ).toFixed(3)})`,
                              }}
                            />
                          </div>
                        </div>
                        <span className="text-right tabular-nums text-[#B3BDCC]">
                          {activeIdx >= 3 ? cand.total.toFixed(4) : "pending"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-[#273142] pt-2.5 font-mono text-[10.5px]">
                <div>
                  <span className="block text-[9.5px] uppercase text-[#B3BDCC]">
                    Tests (RC4)
                  </span>
                  <span className="font-semibold text-[#F3F5F8]">
                    813 passing
                  </span>
                </div>
                <div>
                  <span className="block text-[9.5px] uppercase text-[#B3BDCC]">
                    Synthetic MRR
                  </span>
                  <span className="font-semibold text-[#7AA2FF]">
                    0.800 (100/1k)
                  </span>
                </div>
                <div>
                  <span className="block text-[9.5px] uppercase text-[#B3BDCC]">
                    Deployment
                  </span>
                  <span className="font-semibold text-[#F3F5F8]">
                    Local Loopback
                  </span>
                </div>
              </div>

              {preview.isActive && preview.film && (
                <AnimatePresence>
                  <m.div
                    key="contextos-film-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, ease: SWISS_EASE }}
                    className={`absolute inset-0 z-20 flex flex-col justify-center rounded bg-[#0F141C]/95 p-3 ${
                      preview.pinned
                        ? "pointer-events-auto"
                        : "pointer-events-none"
                    }`}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded border border-[#273142] bg-[#0B0F16]">
                      <FlagshipFilmVideo film={preview.film} />
                      {preview.pinned && (
                        <button
                          type="button"
                          onClick={preview.closePinned}
                          aria-label="Close ContextOS preview clip"
                          className="absolute right-2 top-2 inline-flex min-h-[28px] items-center gap-1 rounded border border-[#273142] bg-[#0F141C]/90 px-2 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#F3F5F8] hover:border-[#7AA2FF] hover:text-[#7AA2FF]"
                        >
                          <X className="h-3 w-3" aria-hidden="true" />
                          <span>Close</span>
                        </button>
                      )}
                    </div>
                  </m.div>
                </AnimatePresence>
              )}
            </div>
          </div>
        </div>

        <div className="order-1 min-w-0 space-y-3.5 lg:order-2 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="font-semibold text-[#7AA2FF]">
              PLATE {project.index}
            </span>
            <span className="h-3 w-px bg-[#273142]" aria-hidden="true" />
            <span className="text-[#B3BDCC]">Local-First AI Runtime</span>
          </div>

          <SpreadTitle
            name={project.name}
            slug={project.slug}
            active={preview.isActive}
          />

          <p className="font-serif text-lg italic leading-snug text-[#F3F5F8]/95">
            &ldquo;Model-independent personal memory that knows what went stale
            and quarantines secrets before indexing.&rdquo;
          </p>

          <p className="text-sm leading-relaxed text-[#B3BDCC]">
            {project.builtLine}
          </p>

          <p className="border-l-2 border-[#0047FF] pl-3 font-mono text-[11px] leading-relaxed text-[#B3BDCC]">
            Note: {project.caveat}
          </p>

          <SpreadActions project={project} />
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * PLATE 03 · KISH — Bilingual English / Tamil Procurement Workflow Plate
 * ========================================================================== */
const KISH_STEPS = [
  {
    num: "01",
    en: "Book Slot",
    ta: "முன்பதிவு",
    noteEn:
      "Reserve an intake window before arrival at the procurement centre.",
    noteTa:
      "கொள்முதல் மையத்திற்கு வரும் முன் நேரத்தை முன்பதிவு செய்கிறது.",
  },
  {
    num: "02",
    en: "Queue",
    ta: "வரிசை",
    noteEn: "Deterministic queue position replaces opaque manual registers.",
    noteTa: "தெளிவான வரிசை எண் மூலம் வெளிப்படையான காத்திருப்பு நிலை.",
  },
  {
    num: "03",
    en: "Weigh",
    ta: "எடை",
    noteEn: "Recorded net crop weight is stamped to the farmer's lot.",
    noteTa: "சரிபார்க்கப்பட்ட நிகர எடை விவசாயியின் தொகுப்பில் பதிவாகிறது.",
  },
  {
    num: "04",
    en: "Grade",
    ta: "தரம்",
    noteEn:
      "Moisture and quality tier determine the published rate transparently.",
    noteTa:
      "ஈரப்பதம் மற்றும் தரத்தின் அடிப்படையில் விலை வெளிப்படையாக கணக்கிடப்படுகிறது.",
  },
  {
    num: "05",
    en: "Receipt",
    ta: "ரசீது",
    noteEn:
      "Immutable bilingual procurement receipt closes the transaction.",
    noteTa: "இருமொழி கொள்முதல் ரசீது பரிவர்த்தனையை நிறைவு செய்கிறது.",
  },
] as const;

function KishSpread({
  project,
  isPinned,
  isInert,
}: {
  project: PortfolioProject;
  isPinned: boolean;
  isInert: boolean;
}) {
  const [lang, setLang] = useState<"en" | "ta">("en");
  const [stepIdx, setStepIdx] = useState(0);
  const spreadRef = useRef<HTMLElement>(null);
  const preview = useLazyFilmPreview(project.slug, spreadRef);
  const prefersReduced = preview.prefersReduced;

  const screenSrc =
    lang === "en"
      ? "/images/projects/kish/procurement-en.png"
      : "/images/projects/kish/procurement-ta.png";
  const currentStep = KISH_STEPS[stepIdx] ?? KISH_STEPS[0];

  return (
    <article
      ref={spreadRef}
      id="showcase-kish"
      inert={isInert || undefined}
      aria-hidden={isInert || undefined}
      className={`flex min-h-full shrink-0 self-stretch items-center bg-[#0F141C] text-[#F3F5F8] ${
        isPinned
          ? "w-screen border-l border-[#273142] px-8 xl:px-12"
          : "w-full border-b border-[#273142] lg:px-8 xl:px-12"
      }`}
    >
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-6 px-4 py-8 md:px-6 lg:grid-cols-12 lg:gap-8 lg:px-0 lg:py-3">
        <div className="min-w-0 space-y-3.5 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="font-semibold text-[#7AA2FF]">
              PLATE {project.index}
            </span>
            <span className="h-3 w-px bg-[#273142]" aria-hidden="true" />
            <span className="text-[#B3BDCC]">Bilingual Studio · EN / தமிழ்</span>
            <span className="rounded border border-[#7AA2FF]/45 bg-[#0047FF]/20 px-2 py-0.5 text-[10px] font-semibold text-[#7AA2FF]">
              DEMO
            </span>
          </div>

          <SpreadTitle
            name={project.name}
            slug={project.slug}
            active={preview.isActive}
          />

          <p className="font-serif text-lg italic leading-snug text-[#F3F5F8]/95">
            &ldquo;Making agricultural crop procurement transparent across both
            English and Tamil.&rdquo;
          </p>

          <p className="text-sm leading-relaxed text-[#B3BDCC]">
            {project.builtLine}
          </p>

          {/* Compact 5-Stage Bilingual Workflow Strip */}
          <div className="space-y-2">
            <div className="overflow-hidden rounded border border-[#273142] bg-[#161D28]">
              <div className="h-[2px] w-full bg-[#273142]" aria-hidden="true">
                <div
                  className="h-full w-full origin-left bg-[#0047FF] transition-transform duration-300 ease-out"
                  style={{
                    transform: `scaleX(${((stepIdx + 1) / KISH_STEPS.length).toFixed(3)})`,
                  }}
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5">
                {KISH_STEPS.map((st, idx) => {
                  const isActive = idx === stepIdx;
                  return (
                    <button
                      key={st.num}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setStepIdx(idx)}
                      className={`p-2 text-center font-mono transition-colors ${
                        isActive
                          ? "bg-[#0047FF] text-[#FFFFFF]"
                          : "bg-[#161D28] text-[#B3BDCC] hover:bg-[#0F141C] hover:text-[#F3F5F8]"
                      } ${
                        idx < KISH_STEPS.length - 1
                          ? "border-b border-[#273142] sm:border-b-0 sm:border-r"
                          : ""
                      } ${idx === 4 ? "col-span-2 sm:col-span-1" : ""} ${
                        idx % 2 === 0 && idx < 4
                          ? "border-r border-[#273142]"
                          : ""
                      }`}
                    >
                      <div
                        className={`text-[10px] font-semibold ${
                          isActive ? "text-[#FFFFFF]" : "text-[#7AA2FF]"
                        }`}
                      >
                        {st.num}
                      </div>
                      <div className="mt-0.5 text-[10px] font-semibold">
                        {lang === "en" ? st.en : st.ta}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="min-h-[36px] border-l-2 border-[#0047FF] pl-2.5 font-mono text-[10.5px] leading-relaxed text-[#B3BDCC]">
              <span className="font-semibold text-[#F3F5F8]">
                {currentStep.num}{" "}
                {lang === "en" ? currentStep.en : currentStep.ta}:
              </span>{" "}
              {lang === "en" ? currentStep.noteEn : currentStep.noteTa}
            </p>
          </div>

          <SpreadActions project={project} />
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="rounded border border-[#273142] bg-[#161D28] p-3">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#273142] pb-2">
              <a
                href={project.demoUrl ?? "https://kish-app.vercel.app"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7AA2FF] transition-colors hover:text-[#F3F5F8]"
              >
                <span>kish-app.vercel.app</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>

              <div
                className="inline-flex overflow-hidden rounded border border-[#273142]"
                role="tablist"
                aria-label="KISH screenshot language"
                onKeyDown={(e) => {
                  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
                  e.preventDefault();
                  setLang((prev) => (prev === "en" ? "ta" : "en"));
                }}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={lang === "en"}
                  onClick={() => setLang("en")}
                  className={`relative px-3 py-1 font-mono text-[10px] font-semibold uppercase transition-colors ${
                    lang === "en"
                      ? "bg-[#0047FF] text-[#FFFFFF]"
                      : "bg-[#0F141C] text-[#B3BDCC] hover:text-[#F3F5F8]"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={lang === "ta"}
                  onClick={() => setLang("ta")}
                  className={`relative border-l border-[#273142] px-3 py-1 font-mono text-[10px] font-semibold transition-colors ${
                    lang === "ta"
                      ? "bg-[#0047FF] text-[#FFFFFF]"
                      : "bg-[#0F141C] text-[#B3BDCC] hover:text-[#F3F5F8]"
                  }`}
                >
                  தமிழ்
                </button>
              </div>
            </div>

            <div className="relative">
              <ViewTransition name="project-hero-kish">
                <div
                  role={prefersReduced ? undefined : "button"}
                  tabIndex={prefersReduced ? undefined : 0}
                  aria-pressed={prefersReduced ? undefined : preview.pinned}
                  aria-label={
                    prefersReduced
                      ? undefined
                      : preview.isActive
                        ? "Stop inline KISH preview"
                        : "Play inline KISH preview"
                  }
                  onClick={prefersReduced ? undefined : preview.togglePinned}
                  onKeyDown={(e) => {
                    if (prefersReduced) return;
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      preview.togglePinned();
                    }
                  }}
                  {...preview.hoverHandlers}
                  className={`group relative block aspect-[16/9] w-full overflow-hidden rounded border border-[#273142] bg-[#0B0F16] ${
                    prefersReduced ? "" : "cursor-pointer"
                  }`}
                >
                  <Image
                    src={screenSrc}
                    alt={
                      lang === "en"
                        ? "KISH procurement workflow interface in English"
                        : "KISH procurement workflow interface in Tamil"
                    }
                    fill
                    sizes="(max-width: 1024px) 92vw, 640px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />

                  {preview.isActive && preview.film && (
                    <AnimatePresence>
                      <m.div
                        key="kish-film-preview"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22, ease: SWISS_EASE }}
                        className="pointer-events-none absolute inset-0 z-10 bg-[#0B0F16]"
                      >
                        <FlagshipFilmVideo film={preview.film} />
                      </m.div>
                    </AnimatePresence>
                  )}
                </div>
              </ViewTransition>

              {preview.film && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 flex items-center gap-1.5 rounded border border-[#273142] bg-[#0F141C]/90 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#F3F5F8]"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      preview.isActive ? "bg-[#7AA2FF]" : "bg-[#FF7A59]"
                    }`}
                  />
                  <span>
                    {prefersReduced
                      ? "Case study holds full film"
                      : preview.isActive
                        ? "Live preview · Muted loop"
                        : "Tap / Hover to preview clip"}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#273142] pt-2.5">
              <p className="min-w-0 flex-1 font-mono text-[10px] text-[#B3BDCC]">
                Switch live between English &amp; தமிழ் views. {project.caveat}
              </p>
              {preview.film && (
                <PreviewControlButton
                  active={preview.isActive}
                  pinned={preview.pinned}
                  durationSec={preview.film.durationSec}
                  onToggle={preview.togglePinned}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * PLATE 04 · CIVORA — Native Android Studio Emulator Frame
 * ========================================================================== */
const CIVORA_SCREENS = [
  {
    id: "today",
    label: "Student Today",
    dot: "bg-[#7AA2FF]",
    src: "/images/projects/civora/student-today.png",
    alt: "Civora Student Today dashboard on Android emulator",
  },
  {
    id: "dark",
    label: "Dark Profile",
    dot: "bg-[#F3F5F8]",
    src: "/images/projects/civora/student-dark.png",
    alt: "Civora Dark appearance profile screen on Android emulator",
  },
  {
    id: "vendor",
    label: "Vendor Order",
    dot: "bg-[#FF7A59]",
    src: "/images/projects/civora/vendor-order.png",
    alt: "Civora Canteen Vendor order workspace on Android emulator",
  },
] as const;

function CivoraSpread({
  project,
  isPinned,
  isInert,
}: {
  project: PortfolioProject;
  isPinned: boolean;
  isInert: boolean;
}) {
  const [screenIdx, setScreenIdx] = useState(0);
  const spreadRef = useRef<HTMLElement>(null);
  const preview = useLazyFilmPreview(project.slug, spreadRef);
  const current = CIVORA_SCREENS[screenIdx];

  const selectScreen = (nextIdx: number) => {
    setScreenIdx(nextIdx);
  };

  return (
    <article
      ref={spreadRef}
      id="showcase-civora"
      inert={isInert || undefined}
      aria-hidden={isInert || undefined}
      className={`flex min-h-full shrink-0 self-stretch items-center bg-[#0F141C] text-[#F3F5F8] ${
        isPinned
          ? "w-screen border-l border-[#273142] px-8 xl:px-12"
          : "w-full border-b border-[#273142] lg:px-8 xl:px-12"
      }`}
    >
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-6 px-4 py-8 md:px-6 lg:grid-cols-12 lg:gap-8 lg:px-0 lg:py-4">
        <div className="order-2 flex flex-col items-center gap-3 lg:order-1 lg:col-span-6">
          <div
            {...preview.hoverHandlers}
            className="relative flex w-full max-w-[440px] flex-col items-center justify-center"
          >
            <div className="w-full max-w-[200px] rounded-[28px] border-[3px] border-[#273142] bg-[#0B0F16] p-2">
              <div
                className="mx-auto mb-1.5 flex items-center justify-center gap-1.5"
                aria-hidden="true"
              >
                <span className="h-1.5 w-10 rounded-full bg-[#273142]" />
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${current.dot}`}
                />
              </div>
              <ViewTransition name="project-hero-civora">
                <div className="relative aspect-[9/19.2] w-full overflow-hidden rounded-[20px] bg-[#0B0F16]">
                  <Image
                    key={current.id}
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="200px"
                    className="object-contain"
                  />
                </div>
              </ViewTransition>
            </div>

            {preview.isActive && preview.film && (
              <AnimatePresence>
                <m.div
                  key="civora-film-overlay"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: SWISS_EASE }}
                  className={`absolute inset-x-0 top-1/2 z-20 -translate-y-1/2 rounded border border-[#0047FF] bg-[#0B0F16] p-2 ${
                    preview.pinned
                      ? "pointer-events-auto"
                      : "pointer-events-none"
                  }`}
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B0F16]">
                    <FlagshipFilmVideo
                      film={preview.film}
                      objectFit="contain"
                    />
                    {preview.pinned && (
                      <button
                        type="button"
                        onClick={preview.closePinned}
                        aria-label="Close Civora emulator preview clip"
                        className="absolute right-2 top-2 inline-flex min-h-[28px] items-center gap-1 rounded border border-[#273142] bg-[#0F141C]/90 px-2 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#F3F5F8] hover:border-[#7AA2FF] hover:text-[#7AA2FF]"
                      >
                        <X className="h-3 w-3" aria-hidden="true" />
                        <span>Close</span>
                      </button>
                    )}
                  </div>
                </m.div>
              </AnimatePresence>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <div
              className="flex flex-wrap justify-center gap-1.5"
              role="tablist"
              aria-label="Civora Android emulator screens"
              onKeyDown={(e) => {
                if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
                e.preventDefault();
                const delta = e.key === "ArrowRight" ? 1 : -1;
                selectScreen(
                  (screenIdx + delta + CIVORA_SCREENS.length) %
                    CIVORA_SCREENS.length
                );
              }}
            >
              {CIVORA_SCREENS.map((screen, idx) => {
                const selected = idx === screenIdx;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => selectScreen(idx)}
                    className={`relative rounded border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                      selected
                        ? "border-[#0047FF] bg-[#0047FF] font-semibold text-[#FFFFFF]"
                        : "border-[#273142] bg-[#161D28] text-[#B3BDCC] hover:border-[#7AA2FF] hover:text-[#F3F5F8]"
                    }`}
                  >
                    {screen.label}
                  </button>
                );
              })}
            </div>
            {preview.film && (
              <PreviewControlButton
                active={preview.isActive}
                pinned={preview.pinned}
                durationSec={preview.film.durationSec}
                onToggle={preview.togglePinned}
              />
            )}
          </div>
        </div>

        <div className="order-1 min-w-0 space-y-3.5 lg:order-2 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="font-semibold text-[#7AA2FF]">
              PLATE {project.index}
            </span>
            <span className="h-3 w-px bg-[#273142]" aria-hidden="true" />
            <span className="text-[#B3BDCC]">Native Android Studio</span>
            <span className="rounded border border-[#273142] bg-[#161D28] px-2 py-0.5 text-[10px] text-[#F3F5F8]">
              Kotlin · Compose
            </span>
          </div>

          <SpreadTitle
            name={project.name}
            slug={project.slug}
            active={preview.isActive}
          />

          <p className="font-serif text-lg italic leading-snug text-[#F3F5F8]/95">
            &ldquo;Seven role-scoped campus workspaces governed by Firebase
            custom claims and transactional Cloud Functions.&rdquo;
          </p>

          <p className="text-sm leading-relaxed text-[#B3BDCC]">
            {project.builtLine}
          </p>

          <div className="flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#B3BDCC]">
            {[
              "Material 3",
              "StateFlow",
              "Node 22 Functions",
              "Firestore Rules",
            ].map((chip) => (
              <span
                key={chip}
                className="rounded border border-[#273142] bg-[#161D28] px-2.5 py-1"
              >
                {chip}
              </span>
            ))}
          </div>

          <p className="border-l-2 border-[#0047FF] pl-3 font-mono text-[11px] leading-relaxed text-[#B3BDCC]">
            Emulator note: {project.caveat}
          </p>

          <SpreadActions project={project} />
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * PLATE 05 · AGENTSHIELD — Deterministic Policy Gate & Audit Blueprint
 * ========================================================================== */
const VERDICTS = [
  {
    id: "allow",
    decision: "ALLOW",
    shortLabel: "ALLOW",
    payload: "GET /api/docs/architecture?limit=5",
    rule: "PolicyVersion.allowRead == true",
    outcome: "Permitted to safe local mock handler; audit record appended.",
    badgeStyle: "border-[#7AA2FF] bg-[#0047FF] text-[#FFFFFF]",
    strokeColor: "#7AA2FF",
    branchPath: "M 320 66 C 385 66, 392 22, 460 22",
    termY: 22,
    icon: ShieldCheck,
    auditLines: [
      { key: "stage", value: "04_policy_eval -> ALLOW (deterministic)" },
      { key: "rule_ref", value: "PolicyVersion.allowRead == true" },
      { key: "payload", value: "GET /api/docs/architecture?limit=5" },
      { key: "audit", value: "append_only=true · handler=mock.docs_list" },
    ],
  },
  {
    id: "approval",
    decision: "APPROVAL_REQUIRED",
    shortLabel: "APPROVAL",
    payload: "Action: archive orders (olderThanDays > 90)",
    rule: "Write scope OR elevated risk score",
    outcome: "Paused for single-use approval window with 409 anti-replay.",
    badgeStyle: "border-[#7AA2FF]/60 bg-[#161D28] text-[#7AA2FF]",
    strokeColor: "#7AA2FF",
    branchPath: "M 320 66 L 460 66",
    termY: 66,
    icon: Clock3,
    auditLines: [
      {
        key: "stage",
        value: "04_policy_eval -> APPROVAL_REQUIRED (paused)",
      },
      { key: "rule_ref", value: "write_scope=true · risk_tier=elevated" },
      {
        key: "payload",
        value: "action=archive orders (olderThanDays > 90)",
      },
      {
        key: "token",
        value:
          "window=single-use approval window · token=demo_approval_token_XXXX · replay=409",
      },
    ],
  },
  {
    id: "block",
    decision: "BLOCK",
    shortLabel: "BLOCK",
    payload: "inspect('demo_not_a_real_key_XXXX')",
    rule: "Deterministic deny overrules advisory LLM",
    outcome:
      "Fail-closed rejection; credential shape redacted before audit write.",
    badgeStyle: "border-[#FF7A59] bg-[#C8320F] text-[#FFFFFF]",
    strokeColor: "#FF7A59",
    branchPath: "M 320 66 C 385 66, 392 110, 460 110",
    termY: 110,
    icon: ShieldOff,
    auditLines: [
      { key: "stage", value: "04_policy_eval -> BLOCK (fail-closed halt)" },
      { key: "rule_ref", value: "deny.exec_secret_exfil > advisory_llm" },
      { key: "redacted", value: "inspect('[REDACTED_SECRET_SHAPE]')" },
      { key: "audit", value: "secret_persisted=false · raw_dropped=true" },
    ],
  },
] as const;

function AgentShieldSpread({
  project,
  isPinned,
  isInert,
}: {
  project: PortfolioProject;
  isPinned: boolean;
  isInert: boolean;
}) {
  const [selectedId, setSelectedId] = useState<string>("allow");
  const spreadRef = useRef<HTMLElement>(null);
  const preview = useLazyFilmPreview(project.slug, spreadRef);
  const prefersReduced = preview.prefersReduced;
  const active = VERDICTS.find((v) => v.id === selectedId) ?? VERDICTS[0];

  return (
    <article
      ref={spreadRef}
      id="showcase-agentshield"
      inert={isInert || undefined}
      aria-hidden={isInert || undefined}
      className={`flex min-h-full shrink-0 self-stretch items-center bg-[#0F141C] text-[#F3F5F8] ${
        isPinned
          ? "w-screen border-l border-[#273142] px-8 xl:px-12"
          : "w-full lg:px-8 xl:px-12"
      }`}
    >
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-6 px-4 py-8 md:px-6 lg:grid-cols-12 lg:gap-8 lg:px-0 lg:py-3">
        <div className="min-w-0 space-y-3.5 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="font-semibold text-[#7AA2FF]">
              PLATE {project.index}
            </span>
            <span className="h-3 w-px bg-[#273142]" aria-hidden="true" />
            <span className="text-[#B3BDCC]">Security Blueprint</span>
            <span className="inline-flex items-center gap-1 rounded border border-[#273142] bg-[#161D28] px-2 py-0.5 text-[10px] font-semibold text-[#B3BDCC]">
              <Lock className="h-2.5 w-2.5" aria-hidden="true" />
              PRIVATE REPO
            </span>
          </div>

          <SpreadTitle
            name={project.name}
            slug={project.slug}
            active={preview.isActive}
          />

          <p className="font-serif text-lg italic leading-snug text-[#F3F5F8]/95">
            &ldquo;No AI agent touches a tool directly — deterministic policy
            always outranks probabilistic prompts.&rdquo;
          </p>

          <p className="text-sm leading-relaxed text-[#B3BDCC]">
            {project.builtLine}
          </p>

          <p className="border-l-2 border-[#0047FF] pl-3 font-mono text-[11px] leading-relaxed text-[#B3BDCC]">
            Disclosure: {project.caveat} Source repository is currently private.
          </p>

          <SpreadActions project={project} />
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="rounded border border-[#273142] bg-[#161D28] p-3.5 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#273142] pb-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7AA2FF]">
                7-Stage Verdict Preview · Simulated Tools
              </span>
              <span className="font-mono text-[10px] font-semibold text-[#F3F5F8]">
                Policy &gt; Advisory LLM
              </span>
            </div>

            {preview.film && (
              <div
                {...preview.hoverHandlers}
                className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded border border-[#273142] bg-[#0F141C] px-2.5 py-1.5 transition-colors hover:border-[#7AA2FF]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <ViewTransition name="project-hero-agentshield">
                    <div className="relative h-7 w-12 shrink-0 overflow-hidden rounded border border-[#273142] bg-[#161D28]">
                      <Image
                        src={preview.film.posterSrc}
                        alt={preview.film.posterAlt}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                  </ViewTransition>
                  <div className="min-w-0 font-mono text-[9.5px] uppercase tracking-[0.1em]">
                    <span className="block truncate font-semibold text-[#F3F5F8]">
                      {prefersReduced
                        ? "Policy Lab film in Case Study"
                        : "Policy Lab Simulation Clip"}
                    </span>
                    <span className="block truncate text-[#B3BDCC]">
                      {preview.film.sourceBadge}
                    </span>
                  </div>
                </div>
                <PreviewControlButton
                  active={preview.isActive}
                  pinned={preview.pinned}
                  durationSec={preview.film.durationSec}
                  onToggle={preview.togglePinned}
                />
              </div>
            )}

            <div className="relative mt-2.5">
              {/* Branching SVG Signal Routing */}
              <div className="rounded border border-[#273142] bg-[#0F141C] px-3 py-1.5">
                <svg
                  viewBox="0 0 600 132"
                  className="h-auto max-h-[92px] w-full"
                  aria-hidden="true"
                >
                  <line
                    x1={116}
                    y1={66}
                    x2={176}
                    y2={66}
                    stroke="#7AA2FF"
                    strokeWidth={2}
                    className="svg-flow-line"
                  />

                  {VERDICTS.map((v) => {
                    const isActive = v.id === active.id;
                    return (
                      <g key={v.id}>
                        <path
                          d={v.branchPath}
                          fill="none"
                          stroke={isActive ? v.strokeColor : "#273142"}
                          strokeWidth={isActive ? 2.6 : 1.3}
                        />
                        {isActive && (
                          <path
                            d={v.branchPath}
                            fill="none"
                            stroke="#F3F5F8"
                            strokeWidth={1.4}
                            className="svg-flow-line"
                          />
                        )}
                        <circle
                          cx={460}
                          cy={v.termY}
                          r={isActive ? 4 : 2.5}
                          fill={isActive ? v.strokeColor : "#273142"}
                        />
                      </g>
                    );
                  })}

                  <rect
                    x={10}
                    y={44}
                    width={106}
                    height={44}
                    rx={3}
                    fill="#161D28"
                    stroke="#273142"
                    strokeWidth={1.4}
                  />
                  <text
                    x={63}
                    y={63}
                    textAnchor="middle"
                    className="fill-[#B3BDCC] font-mono text-[9px] font-semibold"
                  >
                    AGENT
                  </text>
                  <text
                    x={63}
                    y={77}
                    textAnchor="middle"
                    className="fill-[#F3F5F8] font-mono text-[10px] font-semibold"
                  >
                    TOOL CALL
                  </text>

                  <rect
                    x={176}
                    y={40}
                    width={144}
                    height={52}
                    rx={3}
                    fill="#0047FF"
                    stroke="#7AA2FF"
                    strokeWidth={1.4}
                  />
                  <text
                    x={248}
                    y={63}
                    textAnchor="middle"
                    className="fill-[#F3F5F8] font-mono text-[9px] font-semibold"
                  >
                    DETERMINISTIC
                  </text>
                  <text
                    x={248}
                    y={78}
                    textAnchor="middle"
                    className="fill-[#FFFFFF] font-mono text-[10.5px] font-semibold"
                  >
                    POLICY ENGINE
                  </text>

                  {VERDICTS.map((v) => {
                    const isActive = v.id === active.id;
                    return (
                      <g
                        key={`node-${v.id}`}
                        style={{ opacity: isActive ? 1 : 0.45 }}
                      >
                        <rect
                          x={468}
                          y={v.termY - 15}
                          width={122}
                          height={30}
                          rx={3}
                          fill={
                            isActive
                              ? v.id === "block"
                                ? "#C8320F"
                                : "#0047FF"
                              : "#161D28"
                          }
                          stroke={isActive ? v.strokeColor : "#273142"}
                          strokeWidth={isActive ? 1.6 : 1}
                        />
                        <text
                          x={529}
                          y={v.termY + 4}
                          textAnchor="middle"
                          fill={isActive ? "#FFFFFF" : "#B3BDCC"}
                          className="font-mono text-[10px] font-semibold"
                        >
                          {v.shortLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Verdict Selector Cards */}
              <div className="mt-2 grid gap-1.5 sm:grid-cols-3">
                {VERDICTS.map((v) => {
                  const Icon = v.icon;
                  const isSelected = v.id === active.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedId(v.id)}
                      className={`rounded border p-2.5 text-left transition-colors ${
                        isSelected
                          ? "border-[#7AA2FF] bg-[#0F141C]"
                          : "border-[#273142] bg-[#0F141C]/60 hover:border-[#7AA2FF]/60"
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] ${v.badgeStyle}`}
                      >
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        <span>{v.shortLabel}</span>
                      </span>
                      <div className="mt-1.5 truncate font-mono text-[10.5px] text-[#F3F5F8]">
                        {v.payload}
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-[#B3BDCC]">
                        {v.outcome}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Redacted Audit Log Readout */}
              <div className="mt-2 rounded border border-[#273142] bg-[#0B0F16] p-2.5 font-mono text-[10px] text-[#F3F5F8]">
                <div className="mb-1 flex items-center justify-between border-b border-[#273142] pb-1 text-[9.5px] uppercase tracking-[0.14em] text-[#B3BDCC]">
                  <span>Simulated Audit Record · Append-Only Trace</span>
                  <span
                    className={
                      active.id === "block"
                        ? "font-semibold text-[#FF7A59]"
                        : "font-semibold text-[#7AA2FF]"
                    }
                  >
                    {active.shortLabel}
                  </span>
                </div>
                <div className="space-y-1">
                  {active.auditLines.map((line) => (
                    <div key={line.key} className="flex gap-2">
                      <span className="w-[64px] shrink-0 text-[#7AA2FF]">
                        {line.key}:
                      </span>
                      <span
                        className={`break-all ${
                          line.key === "redacted"
                            ? "text-[#FF7A59]"
                            : "text-[#F3F5F8]/90"
                        }`}
                      >
                        {line.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {preview.isActive && preview.film && (
                <AnimatePresence>
                  <m.div
                    key="agentshield-film-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, ease: SWISS_EASE }}
                    className={`absolute inset-0 z-20 flex flex-col justify-center rounded bg-[#0F141C]/95 p-3 ${
                      preview.pinned
                        ? "pointer-events-auto"
                        : "pointer-events-none"
                    }`}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded border border-[#273142] bg-[#0B0F16]">
                      <FlagshipFilmVideo film={preview.film} />
                      {preview.pinned && (
                        <button
                          type="button"
                          onClick={preview.closePinned}
                          aria-label="Close AgentShield preview clip"
                          className="absolute right-2 top-2 inline-flex min-h-[28px] items-center gap-1 rounded border border-[#273142] bg-[#0F141C]/90 px-2 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#F3F5F8] hover:border-[#7AA2FF] hover:text-[#7AA2FF]"
                        >
                          <X className="h-3 w-3" aria-hidden="true" />
                          <span>Close</span>
                        </button>
                      )}
                    </div>
                  </m.div>
                </AnimatePresence>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * Main Export — Single-Source Chapter Controller & Safe Desktop Pinning
 * ========================================================================== */
const DESKTOP_PIN_QUERY =
  "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

export function EditorialFlagshipShowcases() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const chapterBarRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const chapterTablistRef = useRef<HTMLDivElement>(null);
  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<{
    start: number;
    end: number;
    update?: () => void;
    animation?: { progress: (p?: number) => unknown };
  } | null>(null);
  const mmRef = useRef<{ revert: () => void } | null>(null);
  const pinLoadingRef = useRef(false);
  const pinPromiseRef = useRef<Promise<void> | null>(null);
  const failedPinViewportRef = useRef<string | null>(null);
  const unmountedRef = useRef(false);

  // Single-source-of-truth chapter controller refs (Audit #02)
  const requestedChapterRef = useRef(0);
  const navRequestIdRef = useRef(0);
  const scrollAnimRafRef = useRef(0);
  const programmaticTargetRef = useRef<{
    idx: number;
    targetY: number;
    reqId: number;
    expiresAt: number;
  } | null>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isPinned, setIsPinned] = useState(false);
  const [stageMinHeight, setStageMinHeight] = useState<number | null>(null);
  const prefersReduced = useSafeReducedMotion();

  const cancelScrollTween = useCallback(() => {
    if (scrollAnimRafRef.current !== 0) {
      window.cancelAnimationFrame(scrollAnimRafRef.current);
      scrollAnimRafRef.current = 0;
    }
  }, []);

  const setProgressVisual = useCallback((ratio: number) => {
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(
        0.06,
        Math.min(1, ratio)
      ).toFixed(4)})`;
    }
  }, []);

  const commitActiveChapter = useCallback(
    (idx: number, syncProgress = true) => {
      requestedChapterRef.current = idx;
      setActiveIdx((prev) => (prev === idx ? prev : idx));
      if (syncProgress) {
        setProgressVisual(idx / Math.max(1, CHAPTERS.length - 1));
      }
    },
    [setProgressVisual]
  );

  // Measure whether tallest panel fits cleanly below sticky header + chapter bar (Audit #04)
  const canPinSafely = useCallback((): {
    ok: boolean;
    availableForPanels: number;
  } => {
    if (typeof window === "undefined") {
      return { ok: false, availableForPanels: 0 };
    }
    if (!window.matchMedia(DESKTOP_PIN_QUERY).matches) {
      return { ok: false, availableForPanels: 0 };
    }

    const headerEl = document.querySelector("header");
    const headerH = headerEl
      ? Math.ceil(headerEl.getBoundingClientRect().height)
      : 64;
    const chapterBarH = chapterBarRef.current
      ? Math.ceil(chapterBarRef.current.getBoundingClientRect().height)
      : 56;
    const availableForPanels = window.innerHeight - headerH - chapterBarH;

    const track = trackRef.current;
    if (!track) {
      return { ok: false, availableForPanels };
    }
    const panels = Array.from(
      track.querySelectorAll<HTMLElement>('article[id^="showcase-"]')
    );
    const tallestPanelHeight = panels.reduce(
      (max, panel) => Math.max(max, panel.scrollHeight),
      0
    );

    const fitsHeight =
      tallestPanelHeight > 0 && availableForPanels >= tallestPanelHeight + 4;

    return { ok: fitsHeight, availableForPanels };
  }, []);

  // Audit #03: If focus is inside a panel that becomes inert, move focus safely to the active tab button
  useEffect(() => {
    if (!isPinned || typeof document === "undefined") return;
    const activeEl = document.activeElement as HTMLElement | null;
    if (!activeEl || !trackRef.current?.contains(activeEl)) return;
    const spreadEl = activeEl.closest<HTMLElement>('article[id^="showcase-"]');
    const activeSlug = CHAPTERS[activeIdx]?.slug;
    if (spreadEl && activeSlug && spreadEl.id !== `showcase-${activeSlug}`) {
      tabButtonRefs.current[activeIdx]?.focus({ preventScroll: true });
    }
  }, [activeIdx, isPinned]);

  useEffect(() => {
    unmountedRef.current = false;
    return () => {
      unmountedRef.current = true;
      cancelScrollTween();
    };
  }, [cancelScrollTween]);

  const bySlug = new Map(flagshipProjects.map((p) => [p.slug, p]));
  const giggleGallery = bySlug.get("giggle-gallery");
  const contextos = bySlug.get("contextos");
  const kish = bySlug.get("kish");
  const civora = bySlug.get("civora");
  const agentshield = bySlug.get("agentshield");

  const teardownPin = useCallback(
    (resetChapter = false) => {
      cancelScrollTween();
      setIsPinned(false);
      setStageMinHeight(null);
      if (mmRef.current) {
        mmRef.current.revert();
        mmRef.current = null;
      }
      triggerRef.current = null;
      programmaticTargetRef.current = null;
      if (resetChapter) {
        commitActiveChapter(0);
      }
    },
    [cancelScrollTween, commitActiveChapter]
  );

  const setupDesktopPin = useCallback(async () => {
    if (pinPromiseRef.current) return pinPromiseRef.current;

    const run = async () => {
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track || typeof window === "undefined") return;
      if (mmRef.current || pinLoadingRef.current || unmountedRef.current) return;
      if (!window.matchMedia(DESKTOP_PIN_QUERY).matches) return;

      const vpKey = `${window.innerWidth}x${window.innerHeight}`;
      if (failedPinViewportRef.current === vpKey) return;

      // Pre-flight height check before switching to horizontal flex to avoid short-viewport flash
      const preCheck = canPinSafely();
      if (!preCheck.ok) {
        failedPinViewportRef.current = vpKey;
        setIsPinned(false);
        setStageMinHeight(null);
        return;
      }

      pinLoadingRef.current = true;
      try {
        const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (
          unmountedRef.current ||
          !wrapperRef.current ||
          !trackRef.current ||
          mmRef.current
        ) {
          return;
        }
        if (!window.matchMedia(DESKTOP_PIN_QUERY).matches) return;

        const currentVpKey = `${window.innerWidth}x${window.innerHeight}`;
        const preLoadCheck = canPinSafely();
        if (!preLoadCheck.ok) {
          failedPinViewportRef.current = currentVpKey;
          setIsPinned(false);
          setStageMinHeight(null);
          return;
        }

        // Measure panels in horizontal flex before committing pin
        setIsPinned(true);
        await new Promise<void>((resolve) => {
          window.requestAnimationFrame(() =>
            window.requestAnimationFrame(() => resolve())
          );
        });
        if (unmountedRef.current || !wrapperRef.current || !trackRef.current) {
          return;
        }

        const check = canPinSafely();
        if (!check.ok) {
          failedPinViewportRef.current = `${window.innerWidth}x${window.innerHeight}`;
          setIsPinned(false);
          setStageMinHeight(null);
          return;
        }

        failedPinViewportRef.current = null;
        setStageMinHeight(check.availableForPanels);

        if (!gsapRegistered) {
          gsap.registerPlugin(ScrollTrigger);
          gsapRegistered = true;
        }

        const mm = gsap.matchMedia();
        mmRef.current = mm;

        mm.add(DESKTOP_PIN_QUERY, () => {
          const ctx = gsap.context(() => {
            const getDistance = () =>
              Math.max(0, track.scrollWidth - wrapper.clientWidth);

            const tween = gsap.to(track, {
              x: () => -getDistance(),
              ease: "none",
              scrollTrigger: {
                trigger: wrapper,
                pin: true,
                scrub: 0.35,
                start: "top 64px",
                end: () => `+=${Math.max(getDistance(), 1400)}`,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  wrapper.scrollLeft = 0;

                  const target = programmaticTargetRef.current;
                  if (target) {
                    // Only keep suppressing intermediate chapter updates while request is fresh & unsettled
                    const arrived =
                      Math.abs(window.scrollY - target.targetY) <= 3;
                    const expired = performance.now() > target.expiresAt;
                    if (!arrived && !expired) {
                      return;
                    }
                    if (arrived) {
                      setProgressVisual(
                        target.idx / Math.max(1, CHAPTERS.length - 1)
                      );
                      requestedChapterRef.current = target.idx;
                      setActiveIdx((prev) =>
                        prev === target.idx ? prev : target.idx
                      );
                    }
                    programmaticTargetRef.current = null;
                    if (arrived) return;
                  }

                  setProgressVisual(self.progress);
                  const idx = Math.min(
                    CHAPTERS.length - 1,
                    Math.max(0, Math.round(self.progress * (CHAPTERS.length - 1)))
                  );
                  requestedChapterRef.current = idx;
                  setActiveIdx((prev) => (prev === idx ? prev : idx));
                },
                onLeaveBack: () => {
                  if (!programmaticTargetRef.current) {
                    commitActiveChapter(0);
                  }
                },
                onRefresh: () => {
                  wrapper.scrollLeft = 0;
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
        });
      } finally {
        pinLoadingRef.current = false;
      }
    };

    const promise = run().finally(() => {
      if (pinPromiseRef.current === promise) {
        pinPromiseRef.current = null;
      }
    });
    pinPromiseRef.current = promise;
    return promise;
  }, [canPinSafely, commitActiveChapter, setProgressVisual]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let cancelled = false;
    let rafId = 0;
    let resizeRaf = 0;

    const scheduleSetup = () => {
      if (cancelled || mmRef.current) return;
      if (!window.matchMedia(DESKTOP_PIN_QUERY).matches) return;

      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (!cancelled) void setupDesktopPin();
      });
    };

    scheduleSetup();

    const desktopQuery = window.matchMedia(DESKTOP_PIN_QUERY);
    const evaluateViewport = () => {
      failedPinViewportRef.current = null;
      if (!desktopQuery.matches) {
        teardownPin(true);
        return;
      }
      if (mmRef.current) {
        const check = canPinSafely();
        if (!check.ok) {
          failedPinViewportRef.current = `${window.innerWidth}x${window.innerHeight}`;
          teardownPin(false);
        } else {
          setStageMinHeight(check.availableForPanels);
        }
      } else {
        scheduleSetup();
      }
    };

    const onResize = () => {
      failedPinViewportRef.current = null;
      if (resizeRaf) return;
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = 0;
        evaluateViewport();
      });
    };

    const onManualScrollIntent = () => {
      if (programmaticTargetRef.current) {
        cancelScrollTween();
        programmaticTargetRef.current = null;
      }
    };

    desktopQuery.addEventListener("change", evaluateViewport);
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("wheel", onManualScrollIntent, { passive: true });
    window.addEventListener("touchstart", onManualScrollIntent, {
      passive: true,
    });

    return () => {
      cancelled = true;
      desktopQuery.removeEventListener("change", evaluateViewport);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("wheel", onManualScrollIntent);
      window.removeEventListener("touchstart", onManualScrollIntent);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      teardownPin(false);
    };
  }, [canPinSafely, cancelScrollTween, setupDesktopPin, teardownPin]);

  // Stacked vertical scroll-spy when unpinned (mobile, short laptop, 200% zoom, reduced motion)
  useEffect(() => {
    if (
      isPinned ||
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }
    const track = trackRef.current;
    if (!track) return;
    const panels = Array.from(
      track.querySelectorAll<HTMLElement>('article[id^="showcase-"]')
    );
    if (panels.length === 0) return;

    const visibleIndices = new Set<number>();
    const syncStacked = () => {
      const target = programmaticTargetRef.current;
      if (target && performance.now() <= target.expiresAt) return;
      programmaticTargetRef.current = null;
      if (visibleIndices.size === 0) return;
      const focusLine = window.innerHeight * 0.42;
      let matched = requestedChapterRef.current;
      for (let i = 0; i < panels.length; i++) {
        const r = panels[i].getBoundingClientRect();
        if (r.top <= focusLine && r.bottom > 90) {
          matched = i;
        }
      }
      commitActiveChapter(matched);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const slug = entry.target.id.replace(/^showcase-/, "");
          const idx = CHAPTERS.findIndex((c) => c.slug === slug);
          if (idx < 0) continue;
          if (entry.isIntersecting) visibleIndices.add(idx);
          else visibleIndices.delete(idx);
        }
        syncStacked();
      },
      { rootMargin: "-15% 0px -35% 0px", threshold: 0 }
    );
    for (const panel of panels) observer.observe(panel);
    window.addEventListener("scroll", syncStacked, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", syncStacked);
    };
  }, [isPinned, commitActiveChapter]);

  const jumpToChapter = useCallback(
    async (idx: number, slug: string, options?: { instant?: boolean }) => {
      const safeIdx = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
      navRequestIdRef.current += 1;
      const reqId = navRequestIdRef.current;
      cancelScrollTween();

      // Immediately update requested chapter state (monotonic last-wins, Audit #02)
      commitActiveChapter(safeIdx, true);

      if (wrapperRef.current) {
        wrapperRef.current.scrollLeft = 0;
      }

      const vpKey =
        typeof window !== "undefined"
          ? `${window.innerWidth}x${window.innerHeight}`
          : "";
      if (
        !triggerRef.current &&
        !prefersReduced &&
        typeof window !== "undefined" &&
        window.matchMedia(DESKTOP_PIN_QUERY).matches &&
        failedPinViewportRef.current !== vpKey
      ) {
        await setupDesktopPin();
        if (navRequestIdRef.current !== reqId || unmountedRef.current) {
          return;
        }
      }

      const st = triggerRef.current;
      const instant = Boolean(options?.instant || prefersReduced);

      if (st) {
        const ratio = safeIdx / Math.max(1, CHAPTERS.length - 1);
        const targetY = Math.round(st.start + (st.end - st.start) * ratio);

        if (instant) {
          programmaticTargetRef.current = {
            idx: safeIdx,
            targetY,
            reqId,
            expiresAt: performance.now() + 260,
          };
          window.scrollTo({ top: targetY, behavior: "instant" });
          st.animation?.progress(ratio);
          st.update?.();
          return;
        }

        const startY = window.scrollY;
        const deltaY = targetY - startY;
        const durationMs = 420;
        const startTime = performance.now();

        programmaticTargetRef.current = {
          idx: safeIdx,
          targetY,
          reqId,
          expiresAt: startTime + durationMs + 400,
        };

        if (Math.abs(deltaY) <= 2) {
          window.scrollTo({ top: targetY, behavior: "instant" });
          st.animation?.progress(ratio);
          st.update?.();
          return;
        }

        const step = (now: number) => {
          if (navRequestIdRef.current !== reqId || unmountedRef.current) {
            scrollAnimRafRef.current = 0;
            return;
          }
          const t = Math.min(1, (now - startTime) / durationMs);
          const eased = 1 - Math.pow(1 - t, 3);
          window.scrollTo({
            top: Math.round(startY + deltaY * eased),
            behavior: "instant",
          });

          if (t < 1) {
            scrollAnimRafRef.current = window.requestAnimationFrame(step);
          } else {
            scrollAnimRafRef.current = 0;
            window.scrollTo({ top: targetY, behavior: "instant" });
            st.animation?.progress(ratio);
            st.update?.();
            window.setTimeout(() => {
              if (navRequestIdRef.current === reqId) {
                programmaticTargetRef.current = null;
              }
            }, 80);
          }
        };

        scrollAnimRafRef.current = window.requestAnimationFrame(step);
        return;
      }

      const el = document.getElementById(`showcase-${slug}`);
      programmaticTargetRef.current = {
        idx: safeIdx,
        targetY: 0,
        reqId,
        expiresAt: performance.now() + (instant ? 280 : 750),
      };
      el?.scrollIntoView({
        behavior: instant ? ("instant" as ScrollBehavior) : "smooth",
        block: "start",
      });
    },
    [cancelScrollTween, commitActiveChapter, prefersReduced, setupDesktopPin]
  );

  const handleCarouselKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLElement>, fromTablist: boolean) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const targetEl = e.target as HTMLElement | null;
      if (!targetEl) return;
      if (
        targetEl.tagName === "INPUT" ||
        targetEl.tagName === "TEXTAREA" ||
        targetEl.tagName === "SELECT"
      ) {
        return;
      }
      const nearestTablist = targetEl.closest('[role="tablist"]');
      if (nearestTablist && nearestTablist !== chapterTablistRef.current) {
        return;
      }

      e.preventDefault();
      const delta = e.key === "ArrowRight" ? 1 : -1;
      const nextIdx =
        (requestedChapterRef.current + delta + CHAPTERS.length) %
        CHAPTERS.length;
      const nextChapter = CHAPTERS[nextIdx];
      if (!nextChapter) return;

      jumpToChapter(nextIdx, nextChapter.slug, { instant: true });
      if (fromTablist) {
        tabButtonRefs.current[nextIdx]?.focus();
      }
    },
    [jumpToChapter]
  );

  useEffect(() => {
    const jumpBySlug = (slug: string | null | undefined) => {
      if (!slug) return;
      const idx = CHAPTERS.findIndex((c) => c.slug === slug);
      if (idx >= 0) {
        jumpToChapter(idx, slug);
      }
    };

    const onCustomJump = (event: Event) => {
      const custom = event as CustomEvent<string>;
      jumpBySlug(custom.detail);
    };

    const onHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#showcase-")) {
        jumpBySlug(hash.slice("#showcase-".length));
      }
    };

    window.addEventListener("sachin:jump-chapter", onCustomJump);
    window.addEventListener("hashchange", onHashChange);

    if (window.location.hash.startsWith("#showcase-")) {
      window.requestAnimationFrame(() => {
        onHashChange();
      });
    }

    return () => {
      window.removeEventListener("sachin:jump-chapter", onCustomJump);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [jumpToChapter]);

  return (
    <section
      id="flagship-showcases"
      aria-labelledby="flagship-showcases-heading"
      className="border-b border-[#273142] bg-[#0F141C] text-[#F3F5F8]"
    >
      {/* Dual-Polarity Dark Exhibition Stage Intro */}
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-4 px-4 pb-6 pt-12 md:px-6 lg:px-8">
        <SectionHeadingReveal
          eyebrow="02 · EXHIBITION PLATES · 01 — 05"
          eyebrowClassName="text-[#7AA2FF]"
          headingId="flagship-showcases-heading"
          showRule
          titleClassName="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#F3F5F8] sm:text-4xl"
          title={
            <>
              Five flagship{" "}
              <span className="swiss-italic-buffer font-serif font-normal italic text-[#7AA2FF]">
                systems.
              </span>
            </>
          }
        />

        <TextHoverLink
          href="/projects"
          className="min-h-[40px] pb-0.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F3F5F8] hover:text-[#7AA2FF]"
        >
          <VariableText>View All 11 Projects</VariableText>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </TextHoverLink>
      </div>

      {/* Pinned Desktop Stage / Stacked Mobile & Short-Viewport Container */}
      <div
        ref={wrapperRef}
        className="relative overflow-hidden border-t border-[#273142] bg-[#0F141C]"
      >
        {/* Persistent Chapter Jump Bar & Blueprint Cobalt Progress Hairline */}
        <div
          ref={chapterBarRef}
          className="relative z-20 border-b border-[#273142] bg-[#161D28]/95 backdrop-blur-sm"
        >
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2 md:px-6 lg:px-8">
            <div
              ref={chapterTablistRef}
              onKeyDown={(e) => {
                e.stopPropagation();
                handleCarouselKeyDown(e, true);
              }}
              className="flex items-center gap-1.5 overflow-x-auto py-0.5"
              role="tablist"
              aria-label="Flagship chapters"
            >
              {CHAPTERS.map((ch, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={ch.slug}
                    ref={(el) => {
                      tabButtonRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    tabIndex={isActive ? 0 : -1}
                    aria-selected={isActive}
                    onClick={() => jumpToChapter(idx, ch.slug)}
                    className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7AA2FF] sm:min-h-[34px] ${
                      isActive
                        ? "border-[#0047FF] bg-[#0047FF] text-[#FFFFFF]"
                        : "border-[#273142] bg-[#0F141C] text-[#B3BDCC] hover:border-[#7AA2FF] hover:text-[#F3F5F8]"
                    }`}
                  >
                    <span
                      className={isActive ? "text-[#FFFFFF]" : "text-[#7AA2FF]"}
                    >
                      {ch.index}{" "}
                    </span>
                    <span className="sr-only sm:not-sr-only">
                      {ch.shortName}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const prevIdx = Math.max(0, requestedChapterRef.current - 1);
                    jumpToChapter(prevIdx, CHAPTERS[prevIdx].slug);
                  }}
                  disabled={activeIdx === 0}
                  aria-label="Prev flagship chapter"
                  className="inline-flex min-h-[38px] items-center gap-1 rounded border border-[#273142] bg-[#0F141C] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#F3F5F8] transition-colors hover:border-[#7AA2FF] hover:bg-[#0047FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7AA2FF] disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-[34px]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = Math.min(
                      CHAPTERS.length - 1,
                      requestedChapterRef.current + 1
                    );
                    jumpToChapter(nextIdx, CHAPTERS[nextIdx].slug);
                  }}
                  disabled={activeIdx === CHAPTERS.length - 1}
                  aria-label="Next flagship chapter"
                  className="inline-flex min-h-[38px] items-center gap-1 rounded border border-[#273142] bg-[#0F141C] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#F3F5F8] transition-colors hover:border-[#7AA2FF] hover:bg-[#0047FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7AA2FF] disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-[34px]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-[#B3BDCC] lg:inline">
                {CHAPTERS[activeIdx]?.index} / 05
              </span>
            </div>
          </div>

          <div aria-hidden="true" className="h-[2px] w-full bg-[#273142]">
            <div
              ref={progressBarRef}
              className="h-full origin-left bg-[#0047FF] transition-transform duration-150"
              style={{ transform: "scaleX(0.06)" }}
            />
          </div>
        </div>

        {/* 5-Spread Track: Pinned Horizontal Flex on compliant desktop, Stacked everywhere else */}
        <div
          ref={trackRef}
          style={
            isPinned && stageMinHeight
              ? { minHeight: `${stageMinHeight}px` }
              : undefined
          }
          onFocusCapture={(e) => {
            if (!isPinned || typeof window === "undefined") return;
            const spread = (e.target as HTMLElement | null)?.closest<HTMLElement>(
              'article[id^="showcase-"]'
            );
            const slug = spread?.id.replace(/^showcase-/, "");
            if (!slug) return;
            const idx = CHAPTERS.findIndex((c) => c.slug === slug);
            if (idx >= 0 && idx !== requestedChapterRef.current) {
              jumpToChapter(idx, slug, { instant: true });
            }
          }}
          className={`flex bg-[#0F141C] ${
            isPinned ? "w-max flex-row items-stretch" : "flex-col"
          }`.trim()}
        >
          {giggleGallery && (
            <GiggleGallerySpread
              project={giggleGallery}
              isPinned={isPinned}
              isInert={isPinned && activeIdx !== 0}
            />
          )}
          {contextos && (
            <ContextOsSpread
              project={contextos}
              isPinned={isPinned}
              isInert={isPinned && activeIdx !== 1}
            />
          )}
          {kish && (
            <KishSpread
              project={kish}
              isPinned={isPinned}
              isInert={isPinned && activeIdx !== 2}
            />
          )}
          {civora && (
            <CivoraSpread
              project={civora}
              isPinned={isPinned}
              isInert={isPinned && activeIdx !== 3}
            />
          )}
          {agentshield && (
            <AgentShieldSpread
              project={agentshield}
              isPinned={isPinned}
              isInert={isPinned && activeIdx !== 4}
            />
          )}
        </div>
      </div>
    </section>
  );
}
