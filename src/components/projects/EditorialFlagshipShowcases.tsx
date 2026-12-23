"use client";

import Image from "next/image";
import Link from "next/link";
import { ViewTransition, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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
import {
  SectionHeadingReveal,
  TextHoverLink,
  VariableText,
} from "@/components/motion/TypographyPrimitives";

let gsapRegistered = false;

const CHAPTERS = [
  { index: "01", slug: "giggle-gallery", shortName: "Giggle Gallery" },
  { index: "02", slug: "contextos", shortName: "ContextOS" },
  { index: "03", slug: "kish", shortName: "KISH" },
  { index: "04", slug: "civora", shortName: "Civora" },
  { index: "05", slug: "agentshield", shortName: "AgentShield" },
] as const;

/* -------------------------------------------------------------------------- *
 * Lazy Hover-to-Play Film Preview Helpers (0 bytes fetched on initial load)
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
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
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
  }, [visibilityRef]);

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
      if ((e.target as HTMLElement | null)?.closest("[data-preview-toggle]")) return;
      try {
        if (e.currentTarget.matches(":focus-visible") || e.target.matches?.(":focus-visible")) {
          setFocused(true);
        }
      } catch {
        setFocused(true);
      }
    },
    onBlur: (e: React.FocusEvent<HTMLElement>) => {
      if ((e.target as HTMLElement | null)?.closest("[data-preview-toggle]")) return;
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

/**
 * Strictly conditionally mounted muted looping WebM preview.
 * Never mounted on initial page load or under prefers-reduced-motion.
 */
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
      // Ignore autoplay promise rejection if unmounted immediately on pointer leave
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
      className={`h-full w-full ${objectFit === "contain" ? "object-contain bg-[#0B0B0A]" : "object-cover object-top"}`}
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
  dark = false,
}: {
  name: string;
  slug: string;
  active: boolean;
  dark?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.h3
      className={`inline-flex items-center gap-2.5 font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl ${
        dark ? "text-[#FAF8F4]" : "text-[#141413]"
      }`}
      animate={prefersReduced ? { x: 0 } : { x: active ? 6 : 0 }}
      transition={{ duration: prefersReduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/projects/${slug}`}
        className={`transition-colors ${
          dark ? "hover:text-[#C8F135]" : "hover:text-[#A82E12]"
        }`}
      >
        <VariableText active={active} weightShift>
          {name}
        </VariableText>
      </Link>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={
          prefersReduced
            ? { opacity: active ? 1 : 0, x: 0 }
            : { opacity: active ? 1 : 0, x: active ? 0 : -8 }
        }
        transition={{ duration: prefersReduced ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
        className={`inline-flex shrink-0 ${dark ? "text-[#C8F135]" : "text-[#E84A27]"}`}
      >
        <ArrowRight className="h-7 w-7 sm:h-8 sm:w-8" />
      </motion.span>
    </motion.h3>
  );
}

function PreviewControlButton({
  active,
  pinned,
  prefersReduced,
  durationSec,
  dark = false,
  onToggle,
}: {
  active: boolean;
  pinned: boolean;
  prefersReduced: boolean;
  durationSec: number;
  dark?: boolean;
  onToggle: () => void;
}) {
  if (prefersReduced) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] ${
          dark
            ? "border-[#FAF8F4]/20 text-[#FAF8F4]/65"
            : "border-[#DAD6CC] text-[#5E5C57]"
        }`}
      >
        <Film className="h-3 w-3" aria-hidden="true" />
        <span>Film in Case Study</span>
      </span>
    );
  }

  return (
    <button
      type="button"
      data-preview-toggle="true"
      onClick={onToggle}
      aria-pressed={pinned}
      className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 border px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27] ${
        active
          ? dark
            ? "border-[#C8F135] bg-[#C8F135] text-[#141413]"
            : "border-[#B83214] bg-[#B83214] text-[#FAF8F4]"
          : dark
            ? "border-[#FAF8F4]/25 bg-[#141413]/90 text-[#FAF8F4]/85 hover:border-[#C8F135] hover:text-[#C8F135]"
            : "border-[#141413]/25 bg-[#FAF8F4] text-[#141413] hover:border-[#141413] hover:bg-[#141413] hover:text-[#FAF8F4]"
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
            : `Preview Clip · ${formatClipDuration(durationSec)}`}
      </span>
    </button>
  );
}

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
  const isKish = project.slug === "kish";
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
              ? "inline-flex min-h-[42px] items-center gap-1.5 border border-[#C8F135] bg-[#C8F135] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#141413] transition-colors hover:bg-[#d8fa5b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27]"
              : "inline-flex min-h-[42px] items-center gap-1.5 border border-[#B83214] bg-[#B83214] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FAF8F4] transition-colors hover:border-[#141413] hover:bg-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27]"
          }
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isKish ? "Interactive Demo" : "Live Demo"}</span>
        </a>
      )}

      <Link
        href={`/projects/${project.slug}`}
        className={
          dark
            ? "inline-flex min-h-[42px] items-center gap-1.5 border border-[#FAF8F4]/35 bg-[#FAF8F4]/10 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FAF8F4] transition-colors hover:border-[#FAF8F4] hover:bg-[#FAF8F4] hover:text-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27]"
            : "inline-flex min-h-[42px] items-center gap-1.5 border border-[#141413] bg-[#141413] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FAF8F4] transition-colors hover:border-[#B83214] hover:bg-[#B83214] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27]"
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
              ? "inline-flex min-h-[42px] items-center gap-1.5 border border-[#FAF8F4]/25 bg-transparent px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#FAF8F4]/90 transition-colors hover:border-[#FAF8F4] hover:text-[#FAF8F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27]"
              : "inline-flex min-h-[42px] items-center gap-1.5 border border-[#DAD6CC] bg-[#FAF8F4] px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#141413] transition-colors hover:border-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27]"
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
          className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#A82E12]/40 bg-[#FAF8F4] px-3.5 py-2 font-mono text-[11px] font-semibold text-[#A82E12] transition-colors hover:border-[#B83214] hover:bg-[#B83214] hover:text-[#FAF8F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27]"
        >
          <Tag className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{releaseTag ?? "Release"}</span>
        </a>
      )}

      {project.slug === "agentshield" && project.labAnchor && (
        <Link
          href={project.labAnchor}
          className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#A82E12]/40 bg-[#FAF8F4] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#A82E12] transition-colors hover:border-[#B83214] hover:bg-[#B83214] hover:text-[#FAF8F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27]"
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

function GiggleGallerySpread({ project }: { project: PortfolioProject }) {
  const [viewIdx, setViewIdx] = useState(0);
  const spreadRef = useRef<HTMLElement>(null);
  const preview = useLazyFilmPreview(project.slug, spreadRef);
  const prefersReduced = preview.prefersReduced;
  const current = GIGGLE_VIEWS[viewIdx];

  return (
    <article
      ref={spreadRef}
      id="showcase-giggle-gallery"
      className="flex h-full w-full shrink-0 items-center bg-[#141413] text-[#FAF8F4] lg:px-10 xl:px-14 motion-safe:lg:w-screen"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-0 lg:py-4 xl:py-6">
        {/* Left: Curator Narrative */}
        <div className="min-w-0 space-y-4 lg:col-span-5 lg:space-y-3.5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="font-semibold text-[#E84A27]">{project.index}</span>
            <span className="h-3 w-px bg-[#FAF8F4]/25" aria-hidden="true" />
            <span className="text-[#FAF8F4]/75">Exhibition Plate · Live</span>
            <span className="bg-[#C8F135] px-2 py-0.5 text-[10px] font-semibold text-[#141413]">
              TEST MODE
            </span>
          </div>

          <SpreadTitle
            name={project.name}
            slug={project.slug}
            active={preview.isActive}
            dark
          />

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

        {/* Right: Gallery Wall Screenshots with Curtain Reveal */}
        <div className="min-w-0 lg:col-span-7">
          <div className="relative border border-[#FAF8F4]/20 bg-[#0D0D0C] p-3">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#FAF8F4]/15 pb-2">
              <a
                href={project.demoUrl ?? "https://giggle-gallery-pi.vercel.app"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FAF8F4]/75 transition-colors hover:text-[#C8F135]"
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
                  setViewIdx((prev) => (prev + delta + GIGGLE_VIEWS.length) % GIGGLE_VIEWS.length);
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
                      className={`relative border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                        selected
                          ? "border-[#C8F135] font-semibold text-[#141413]"
                          : "border-[#FAF8F4]/20 text-[#FAF8F4]/70 hover:border-[#FAF8F4]/60 hover:text-[#FAF8F4]"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="giggle-gallery-tab-pill"
                          aria-hidden="true"
                          className="absolute inset-0 bg-[#C8F135]"
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 420, damping: 34 }
                          }
                        />
                      )}
                      <span className="relative z-10">{view.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <ViewTransition name="project-hero-giggle-gallery">
              <div
                role={prefersReduced ? undefined : "button"}
                tabIndex={prefersReduced ? undefined : 0}
                aria-pressed={prefersReduced ? undefined : preview.pinned}
                aria-label={
                  prefersReduced
                    ? undefined
                    : preview.isActive
                      ? "Live preview · Muted loop — stop inline Giggle Gallery preview"
                      : "Hover / Tap to Preview Film — toggle inline Giggle Gallery preview"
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
                className={`group relative block aspect-[16/10] w-full overflow-hidden bg-[#141413] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F135] ${
                  prefersReduced ? "" : "cursor-pointer"
                }`}
              >
                <AnimatePresence mode="sync" initial={false}>
                  <motion.div
                    key={current.id}
                    className="absolute inset-0 will-change-transform"
                    initial={
                      prefersReduced
                        ? { opacity: 0 }
                        : {
                            clipPath: "inset(100% 0% 0% 0%)",
                            scale: 1.03,
                            opacity: 0.94,
                          }
                    }
                    animate={
                      prefersReduced
                        ? { opacity: 1 }
                        : {
                            clipPath: "inset(0% 0% 0% 0%)",
                            scale: 1,
                            opacity: 1,
                          }
                    }
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : {
                            opacity: 0.35,
                            scale: 0.99,
                          }
                    }
                    transition={{
                      duration: prefersReduced ? 0.1 : 0.56,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Image
                      src={current.src}
                      alt={current.alt}
                      fill
                      sizes="(max-width: 1024px) 92vw, 680px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </motion.div>
                </AnimatePresence>

                <AnimatePresence>
                  {preview.isActive && preview.film && (
                    <motion.div
                      key="giggle-film-preview"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute inset-0 z-10 bg-[#0D0D0C]"
                    >
                      <FlagshipFilmVideo film={preview.film} />
                    </motion.div>
                  )}
                </AnimatePresence>

                {preview.film && (
                  <div className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 flex items-center gap-1.5 border border-[#FAF8F4]/25 bg-[#141413]/85 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#FAF8F4] backdrop-blur-sm">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        preview.isActive ? "bg-[#C8F135]" : "bg-[#E84A27]"
                      }`}
                    />
                    <span>
                      {prefersReduced
                        ? "Case study holds full film"
                        : preview.isActive
                          ? "Live preview · Muted loop"
                          : "Hover / Tap to Preview Film"}
                    </span>
                  </div>
                )}
              </div>
            </ViewTransition>

            {/* Small Curator Print Inset (Desktop) */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#FAF8F4]/15 pt-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden border border-[#FAF8F4]/30">
                  <Image
                    src="/images/projects/giggle-gallery/midnight-tide.png"
                    alt="Midnight Tide seeded artwork thumbnail"
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={current.id}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -3 }}
                    transition={{ duration: prefersReduced ? 0 : 0.22 }}
                    className="truncate font-serif text-sm italic text-[#FAF8F4]/80"
                  >
                    {current.caption}
                  </motion.span>
                </AnimatePresence>
              </div>
              {preview.film && (
                <PreviewControlButton
                  active={preview.isActive}
                  pinned={preview.pinned}
                  prefersReduced={prefersReduced}
                  durationSec={preview.film.durationSec}
                  dark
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

function ContextOsSpread({ project }: { project: PortfolioProject }) {
  const [activeId, setActiveId] = useState<string>("scan");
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
      className="flex h-full w-full shrink-0 items-center border-t border-[#DAD6CC] bg-[#FAF8F4] text-[#141413] lg:border-t-0 lg:px-10 xl:px-14 motion-safe:lg:w-screen motion-safe:lg:border-l"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-0 lg:py-4 xl:py-6">
        {/* Left: Interactive Architectural Schematic */}
        <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
          <div className="border border-[#141413] bg-[#F6F3EC] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DAD6CC] pb-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A82E12]">
                Architectural Schematic · Click any stage
              </span>
              <span className="border border-[#141413] bg-[#FAF8F4] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#141413]">
                v1.0.0-rc4 · 813 tests
              </span>
            </div>

            {/* Dedicated Film Preview Trigger Strip (never blocks interactive nodes) */}
            {preview.film && (
              <div
                {...preview.hoverHandlers}
                className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border border-[#DAD6CC] bg-[#FAF8F4] px-2.5 py-1.5 transition-colors hover:border-[#141413]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <ViewTransition name="project-hero-contextos">
                    <div className="relative h-7 w-12 shrink-0 overflow-hidden border border-[#141413]/20 bg-[#EFECE3]">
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
                    <span className="block truncate font-semibold text-[#141413]">
                      {prefersReduced
                        ? "RRF Lab film in Case Study"
                        : "Hover / Tap to Preview Film"}
                    </span>
                    <span className="block truncate text-[#5E5C57]">
                      {preview.film.sourceBadge}
                    </span>
                  </div>
                </div>
                <PreviewControlButton
                  active={preview.isActive}
                  pinned={preview.pinned}
                  prefersReduced={prefersReduced}
                  durationSec={preview.film.durationSec}
                  onToggle={preview.togglePinned}
                />
              </div>
            )}

            {/* Interactive Schematic Canvas + Conditional Film Preview Overlay */}
            <div className="relative">
              {/* Interactive Horizontal Node Chain with SVG Signal Connectors */}
              <div className="relative mt-3">
              {/* Desktop animated SVG dashed connector trace behind the 5 stages */}
              <svg
                viewBox="0 0 1000 28"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-7 w-full -translate-y-1/2 sm:block"
              >
                {[0, 1, 2, 3].map((segIdx) => {
                  const x1 = 100 + segIdx * 200;
                  const x2 = x1 + 200;
                  const isActiveEdge = segIdx < activeIdx;
                  return (
                    <g key={segIdx}>
                      <line
                        x1={x1}
                        y1={14}
                        x2={x2}
                        y2={14}
                        stroke={isActiveEdge ? "#E84A27" : "#C4BEB2"}
                        strokeWidth={isActiveEdge ? 2.2 : 1.5}
                        className="svg-flow-line transition-colors duration-300"
                      />
                      <circle
                        cx={(x1 + x2) / 2}
                        cy={14}
                        r={isActiveEdge ? 3.5 : 2.5}
                        fill={isActiveEdge ? "#E84A27" : "#C4BEB2"}
                        className="transition-colors duration-300"
                      />
                    </g>
                  );
                })}
              </svg>

              <div className="relative z-10 grid grid-cols-1 gap-2.5 sm:grid-cols-5">
                {CONTEXTOS_NODES.map((node, idx) => {
                  const selected = node.id === current.id;
                  const passed = idx < activeIdx;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveId(node.id)}
                      aria-pressed={selected}
                      className={`relative border p-3 text-left transition-colors ${
                        selected
                          ? "border-[#141413] text-[#FAF8F4]"
                          : passed
                            ? "border-[#E84A27]/60 bg-[#FAF8F4] text-[#141413] hover:border-[#141413]"
                            : "border-[#DAD6CC] bg-[#FAF8F4] text-[#141413] hover:border-[#141413]"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="contextos-stage-active"
                          aria-hidden="true"
                          className="absolute inset-0 bg-[#141413]"
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 390, damping: 32 }
                          }
                        />
                      )}
                      <span
                        className={`relative z-10 block font-mono text-[10px] font-semibold ${
                          selected ? "text-[#C8F135]" : "text-[#A82E12]"
                        }`}
                      >
                        {node.num}
                      </span>
                      <span className="relative z-10 mt-1 block font-mono text-[11px] font-semibold leading-tight">
                        {node.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Node Readout */}
            <div className="mt-3 min-h-[76px] border border-[#DAD6CC] bg-[#FAF8F4] p-3">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.24,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-bold text-[#141413]">
                      {current.num}. {current.label}
                    </h4>
                    <span className="font-mono text-[11px] font-semibold text-[#A82E12]">
                      {current.module}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5E5C57]">
                    {current.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Progressive RRF Rank-Fusion Formula Indicator */}
            <div
              className={`mt-2.5 border p-2.5 transition-colors duration-300 ${
                activeId === "rrf"
                  ? "border-[#E84A27] bg-[#FAF8F4]"
                  : "border-[#DAD6CC] bg-[#FAF8F4]/75"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                <span className="font-semibold uppercase tracking-[0.14em] text-[#141413]">
                  Illustrative RRF Fusion · 1 / (60 + rank)
                </span>
                <span className="flex items-center gap-3 text-[#5E5C57]">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 bg-[#141413]" aria-hidden="true" />
                    BM25
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 bg-[#E84A27]" aria-hidden="true" />
                    Vector
                  </span>
                </span>
              </div>

              <div className="mt-2.5 space-y-2">
                {RRF_CANDIDATES.map((cand) => {
                  const lexicalRatio = (cand.lexical / RRF_MAX) * rrfRevealFactor;
                  const vectorRatio = (cand.vector / RRF_MAX) * rrfRevealFactor;
                  return (
                    <div
                      key={cand.id}
                      className="grid grid-cols-[120px_1fr_64px] items-center gap-2 font-mono text-[10px]"
                    >
                      <span className="truncate font-medium text-[#141413]">
                        {cand.label}
                      </span>
                      <div className="relative h-2.5 w-full overflow-hidden bg-[#EFECE3]">
                        <div className="flex h-full w-full">
                          <motion.div
                            className="h-full origin-left bg-[#141413]"
                            style={{ width: "50%" }}
                            initial={false}
                            animate={{ scaleX: Math.max(0.08, Math.min(1, lexicalRatio * 2)) }}
                            transition={{
                              duration: prefersReduced ? 0 : 0.38,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                          <motion.div
                            className="h-full origin-left bg-[#E84A27]"
                            style={{ width: "50%" }}
                            initial={false}
                            animate={{ scaleX: Math.max(0.08, Math.min(1, vectorRatio * 2)) }}
                            transition={{
                              duration: prefersReduced ? 0 : 0.38,
                              delay: prefersReduced ? 0 : 0.05,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                        </div>
                      </div>
                      <span className="text-right tabular-nums text-[#5E5C57]">
                        {activeIdx >= 3 ? cand.total.toFixed(4) : "pending"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Honest Synthetic Benchmark Note */}
            <div className="mt-3 grid gap-3 border-t border-[#DAD6CC] pt-3 sm:grid-cols-3 font-mono text-[11px]">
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

              <AnimatePresence>
                {preview.isActive && preview.film && (
                  <motion.div
                    key="contextos-film-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute inset-0 z-20 flex flex-col justify-center bg-[#141413]/95 p-3 ${
                      preview.pinned ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#FAF8F4]/25 bg-[#0D0D0C]">
                      <FlagshipFilmVideo film={preview.film} />
                      {preview.pinned && (
                        <button
                          type="button"
                          onClick={preview.closePinned}
                          aria-label="Close ContextOS preview clip"
                          className="absolute right-2 top-2 inline-flex min-h-[28px] items-center gap-1 border border-[#FAF8F4]/40 bg-[#141413]/90 px-2 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#FAF8F4] hover:border-[#C8F135] hover:text-[#C8F135]"
                        >
                          <X className="h-3 w-3" aria-hidden="true" />
                          <span>Close</span>
                        </button>
                      )}
                      <div className="pointer-events-none absolute bottom-2 left-2 flex items-center gap-1.5 border border-[#FAF8F4]/25 bg-[#141413]/85 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#FAF8F4]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C8F135]" aria-hidden="true" />
                        <span>{preview.film.sourceBadge} · Muted</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right: Editorial Narrative */}
        <div className="order-1 min-w-0 space-y-5 lg:order-2 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="font-semibold text-[#A82E12]">{project.index}</span>
            <span className="h-3 w-px bg-[#DAD6CC]" aria-hidden="true" />
            <span className="text-[#5E5C57]">Local-First Runtime</span>
          </div>

          <SpreadTitle
            name={project.name}
            slug={project.slug}
            active={preview.isActive}
          />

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
  {
    num: "01",
    en: "Book Slot",
    ta: "முன்பதிவு",
    noteEn: "Reserve an intake window before arrival at the procurement centre.",
    noteTa: "கொள்முதல் மையத்திற்கு வரும் முன் நேரத்தை முன்பதிவு செய்கிறது.",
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
    noteEn: "Moisture and quality tier determine the published rate transparently.",
    noteTa: "ஈரப்பதம் மற்றும் தரத்தின் அடிப்படையில் விலை வெளிப்படையாக கணக்கிடப்படுகிறது.",
  },
  {
    num: "05",
    en: "Receipt",
    ta: "ரசீது",
    noteEn: "Immutable bilingual procurement receipt closes the transaction.",
    noteTa: "இருமொழி கொள்முதல் ரசீது பரிவர்த்தனையை நிறைவு செய்கிறது.",
  },
] as const;

function KishSpread({ project }: { project: PortfolioProject }) {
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
      className="flex h-full w-full shrink-0 items-center border-t border-[#DAD6CC] bg-[#F6F3EC] text-[#141413] lg:border-t-0 lg:px-10 xl:px-14 motion-safe:lg:w-screen motion-safe:lg:border-l"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-0 lg:py-4 xl:py-6">
        <div className="min-w-0 space-y-4 lg:col-span-5 lg:space-y-3.5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="font-semibold text-[#A82E12]">{project.index}</span>
            <span className="h-3 w-px bg-[#DAD6CC]" aria-hidden="true" />
            <span className="text-[#5E5C57]">Bilingual Studio · EN / தமிழ்</span>
            <span className="border border-[#141413]/25 bg-[#EFECE3] px-2 py-0.5 text-[10px] font-semibold text-[#141413]">
              DEMO
            </span>
          </div>

          <SpreadTitle
            name={project.name}
            slug={project.slug}
            active={preview.isActive}
          />

          <p className="font-serif text-xl italic leading-snug text-[#141413]">
            &ldquo;Making agricultural crop procurement transparent across both
            English and Tamil.&rdquo;
          </p>

          <p className="text-sm leading-relaxed text-[#5E5C57]">
            {project.builtLine}
          </p>

          {/* Compact Interactive 5-Stage Workflow Strip with Drawn Progress Rule */}
          <div className="space-y-2">
            <div className="border border-[#141413] bg-[#FAF8F4]">
              <div className="h-[3px] w-full bg-[#DAD6CC]" aria-hidden="true">
                <motion.div
                  className="h-full w-full origin-left bg-[#E84A27] will-change-transform"
                  initial={false}
                  animate={{ scaleX: (stepIdx + 1) / KISH_STEPS.length }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.32,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5">
                {KISH_STEPS.map((st, idx) => {
                  const isActive = idx === stepIdx;
                  const isDone = idx < stepIdx;
                  return (
                    <button
                      key={st.num}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setStepIdx(idx)}
                      className={`p-2 text-center font-mono transition-colors ${
                        isActive
                          ? "bg-[#141413] text-[#FAF8F4]"
                          : isDone
                            ? "bg-[#EFECE3] text-[#141413] hover:bg-[#141413]/10"
                            : "bg-[#FAF8F4] text-[#141413] hover:bg-[#EFECE3]"
                      } ${
                        idx < KISH_STEPS.length - 1 ? "border-b border-[#DAD6CC] sm:border-b-0 sm:border-r" : ""
                      } ${idx === 4 ? "col-span-2 sm:col-span-1" : ""} ${idx % 2 === 0 && idx < 4 ? "border-r border-[#DAD6CC]" : ""}`}
                    >
                      <div
                        className={`text-[10px] font-semibold ${
                          isActive ? "text-[#C8F135]" : "text-[#A82E12]"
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

            <div className="min-h-[38px] border-l-2 border-[#E84A27] pl-2.5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={`${currentStep.num}-${lang}`}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 4 }}
                  transition={{ duration: prefersReduced ? 0 : 0.2 }}
                  className="font-mono text-[10.5px] leading-relaxed text-[#5E5C57]"
                >
                  <span className="font-semibold text-[#141413]">
                    {currentStep.num} {lang === "en" ? currentStep.en : currentStep.ta}:
                  </span>{" "}
                  {lang === "en" ? currentStep.noteEn : currentStep.noteTa}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <SpreadActions project={project} />
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="border border-[#141413] bg-[#FAF8F4] p-3">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#DAD6CC] pb-2">
              <a
                href={project.demoUrl ?? "https://kish-app.vercel.app"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5E5C57] transition-colors hover:text-[#A82E12]"
              >
                <span>kish-app.vercel.app</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>

              <div
                className="inline-flex border border-[#141413]"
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
                      ? "text-[#FAF8F4]"
                      : "bg-[#FAF8F4] text-[#5E5C57] hover:text-[#141413]"
                  }`}
                >
                  {lang === "en" && (
                    <motion.span
                      layoutId="kish-lang-indicator"
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#141413]"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                    />
                  )}
                  <span className="relative z-10">English</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={lang === "ta"}
                  onClick={() => setLang("ta")}
                  className={`relative px-3 py-1 font-mono text-[10px] font-semibold transition-colors ${
                    lang === "ta"
                      ? "text-[#FAF8F4]"
                      : "bg-[#FAF8F4] text-[#5E5C57] hover:text-[#141413]"
                  }`}
                >
                  {lang === "ta" && (
                    <motion.span
                      layoutId="kish-lang-indicator"
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#B83214]"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                    />
                  )}
                  <span className="relative z-10">தமிழ்</span>
                </button>
              </div>
            </div>

            <ViewTransition name="project-hero-kish">
              <div
                role={prefersReduced ? undefined : "button"}
                tabIndex={prefersReduced ? undefined : 0}
                aria-pressed={prefersReduced ? undefined : preview.pinned}
                aria-label={
                  prefersReduced
                    ? undefined
                    : preview.isActive
                      ? "Live preview · Muted loop — stop inline KISH preview"
                      : "Hover / Tap to Preview Film — toggle inline KISH preview"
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
                className={`group relative block aspect-[16/10] w-full overflow-hidden border border-[#DAD6CC] bg-[#F6F3EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A82E12] ${
                  prefersReduced ? "" : "cursor-pointer"
                }`}
              >
              <AnimatePresence mode="sync" initial={false}>
                <motion.div
                  key={lang}
                  className="absolute inset-0 will-change-transform"
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0.25,
                          clipPath:
                            lang === "ta"
                              ? "inset(0% 100% 0% 0%)"
                              : "inset(0% 0% 0% 100%)",
                        }
                  }
                  animate={
                    prefersReduced
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          clipPath: "inset(0% 0% 0% 0%)",
                        }
                  }
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0.2 }}
                  transition={{
                    duration: prefersReduced ? 0.1 : 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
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
                </motion.div>
              </AnimatePresence>

              <AnimatePresence>
                {preview.isActive && preview.film && (
                  <motion.div
                    key="kish-film-preview"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute inset-0 z-10 bg-[#141413]"
                  >
                    <FlagshipFilmVideo film={preview.film} />
                  </motion.div>
                )}
              </AnimatePresence>

              {preview.film && (
                <div className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 flex items-center gap-1.5 border border-[#FAF8F4]/25 bg-[#141413]/85 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#FAF8F4] backdrop-blur-sm">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      preview.isActive ? "bg-[#C8F135]" : "bg-[#E84A27]"
                    }`}
                  />
                  <span>
                    {prefersReduced
                      ? "Case study holds full film"
                      : preview.isActive
                        ? "Live preview · Muted loop"
                        : "Hover / Tap to Preview Film"}
                  </span>
                </div>
              )}
            </div>
            </ViewTransition>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2.5">
              <p className="min-w-0 flex-1 font-mono text-[10px] text-[#5E5C57]">
                Toggle above to switch live between verified English &amp; தமிழ்
                screenshots. {project.caveat}
              </p>
              {preview.film && (
                <PreviewControlButton
                  active={preview.isActive}
                  pinned={preview.pinned}
                  prefersReduced={prefersReduced}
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
 * 04. CIVORA — Dark Charcoal #141413 Native Android Studio Plate
 * ========================================================================== */
const CIVORA_SCREENS = [
  {
    id: "today",
    label: "Student Today",
    dot: "bg-[#C8F135]",
    src: "/images/projects/civora/student-today.png",
    alt: "Civora Student Today dashboard on Android emulator",
  },
  {
    id: "dark",
    label: "Dark Profile",
    dot: "bg-[#FAF8F4]/70",
    src: "/images/projects/civora/student-dark.png",
    alt: "Civora Dark appearance profile screen on Android emulator",
  },
  {
    id: "vendor",
    label: "Vendor Order",
    dot: "bg-[#E84A27]",
    src: "/images/projects/civora/vendor-order.png",
    alt: "Civora Canteen Vendor order workspace on Android emulator",
  },
] as const;

function CivoraSpread({ project }: { project: PortfolioProject }) {
  const [nav, setNav] = useState<{ idx: number; dir: 1 | -1 }>({
    idx: 0,
    dir: 1,
  });
  const spreadRef = useRef<HTMLElement>(null);
  const preview = useLazyFilmPreview(project.slug, spreadRef);
  const prefersReduced = preview.prefersReduced;
  const chassisRef = useRef<HTMLDivElement>(null);
  const current = CIVORA_SCREENS[nav.idx];

  const selectScreen = (nextIdx: number) => {
    setNav((prev) => ({
      idx: nextIdx,
      dir: nextIdx >= prev.idx ? 1 : -1,
    }));
  };

  useEffect(() => {
    const spreadEl = spreadRef.current;
    const chassisEl = chassisRef.current;
    if (!spreadEl || !chassisEl || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let entered = false;
    let cancelled = false;
    let revertCtx: (() => void) | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !entered) {
          entered = true;
          observer.disconnect();
          void import("gsap")
            .then(({ default: gsap }) => {
              if (cancelled || !chassisRef.current || !spreadRef.current) return;
              const ctx = gsap.context(() => {
                gsap.fromTo(
                  chassisEl,
                  {
                    y: 26,
                    rotateY: -6,
                    scale: 0.96,
                    opacity: 0.45,
                    transformPerspective: 920,
                  },
                  {
                    y: 0,
                    rotateY: 0,
                    scale: 1,
                    opacity: 1,
                    duration: 0.72,
                    ease: "power3.out",
                    clearProps: "transform,opacity",
                  }
                );
              }, spreadEl);
              revertCtx = () => ctx.revert();
            })
            .catch(() => {
              // Ignore dynamic import cancellation
            });
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(spreadEl);

    return () => {
      cancelled = true;
      observer.disconnect();
      revertCtx?.();
    };
  }, []);

  return (
    <article
      ref={spreadRef}
      id="showcase-civora"
      className="flex h-full w-full shrink-0 items-center bg-[#141413] text-[#FAF8F4] lg:px-10 xl:px-14 motion-safe:lg:w-screen motion-safe:lg:border-l motion-safe:lg:border-[#FAF8F4]/15"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-0 lg:py-4 xl:py-6">
        {/* Left: Sculpted Android Hardware Viewport Switcher */}
        <div className="order-2 flex flex-col items-center gap-3 lg:order-1 lg:col-span-6">
          <div
            {...preview.hoverHandlers}
            className="relative flex w-full max-w-[460px] flex-col items-center justify-center"
          >
            <div
              ref={chassisRef}
              className="w-full max-w-[216px] rounded-[32px] border-[4px] border-[#383633] bg-[#0B0B0A] p-2 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8)] will-change-transform lg:max-w-[208px]"
            >
              <div className="mx-auto mb-2 flex items-center justify-center gap-1.5" aria-hidden="true">
                <span className="h-1.5 w-12 rounded-full bg-[#2A2927]" />
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${current.dot}`}
                />
              </div>
              <ViewTransition name="project-hero-civora">
              <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[24px] bg-[#0B0B0A]">
                <AnimatePresence mode="sync" initial={false} custom={nav.dir}>
                  <motion.div
                    key={current.id}
                    custom={nav.dir}
                    className="absolute inset-0 will-change-transform"
                    initial={
                      prefersReduced
                        ? { opacity: 0 }
                        : { y: nav.dir * 26, opacity: 0, scale: 0.985 }
                    }
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { y: nav.dir * -18, opacity: 0, scale: 0.99 }
                    }
                    transition={{
                      duration: prefersReduced ? 0.1 : 0.38,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                  <Image
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="(max-width: 1024px) 216px, 208px"
                    className="object-contain"
                  />
                  </motion.div>
                </AnimatePresence>
              </div>
              </ViewTransition>
            </div>

            <AnimatePresence>
              {preview.isActive && preview.film && (
                <motion.div
                  key="civora-film-overlay"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute inset-x-0 top-1/2 z-20 -translate-y-1/2 border border-[#C8F135]/50 bg-[#0B0B0A] p-2 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)] ${
                    preview.pinned ? "pointer-events-auto" : "pointer-events-none"
                  }`}
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B0B0A]">
                    <FlagshipFilmVideo film={preview.film} objectFit="contain" />
                    {preview.pinned && (
                      <button
                        type="button"
                        onClick={preview.closePinned}
                        aria-label="Close Civora emulator preview clip"
                        className="absolute right-2 top-2 inline-flex min-h-[28px] items-center gap-1 border border-[#FAF8F4]/40 bg-[#141413]/90 px-2 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#FAF8F4] hover:border-[#C8F135] hover:text-[#C8F135]"
                      >
                        <X className="h-3 w-3" aria-hidden="true" />
                        <span>Close</span>
                      </button>
                    )}
                    <div className="pointer-events-none absolute bottom-2 left-2 flex items-center gap-1.5 border border-[#FAF8F4]/25 bg-[#141413]/85 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#FAF8F4]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C8F135]" aria-hidden="true" />
                      <span>Android 15 Emulator · Muted</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <div
              className="flex flex-wrap justify-center gap-2"
              role="tablist"
              aria-label="Civora Android emulator screens"
              onKeyDown={(e) => {
                if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
                e.preventDefault();
                const delta = e.key === "ArrowRight" ? 1 : -1;
                selectScreen((nav.idx + delta + CIVORA_SCREENS.length) % CIVORA_SCREENS.length);
              }}
            >
              {CIVORA_SCREENS.map((screen, screenIdx) => {
                const selected = screenIdx === nav.idx;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => selectScreen(screenIdx)}
                    className={`relative border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                      selected
                        ? "border-[#C8F135] font-semibold text-[#141413]"
                        : "border-[#FAF8F4]/25 text-[#FAF8F4]/75 hover:border-[#FAF8F4] hover:text-[#FAF8F4]"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="civora-active-tab"
                        aria-hidden="true"
                        className="absolute inset-0 bg-[#C8F135]"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                      />
                    )}
                    <span className="relative z-10">{screen.label}</span>
                  </button>
                );
              })}
            </div>
            {preview.film && (
              <PreviewControlButton
                active={preview.isActive}
                pinned={preview.pinned}
                prefersReduced={prefersReduced}
                durationSec={preview.film.durationSec}
                dark
                onToggle={preview.togglePinned}
              />
            )}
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

          <SpreadTitle
            name={project.name}
            slug={project.slug}
            active={preview.isActive}
            dark
          />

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
    shortLabel: "ALLOW",
    payload: "GET /api/docs/architecture?limit=5",
    rule: "PolicyVersion.allowRead == true",
    outcome: "Permitted to safe local mock handler; audit record appended.",
    style: "border-[#141413] bg-[#C8F135] text-[#141413]",
    strokeColor: "#141413",
    accentStroke: "#C8F135",
    nodeFill: "#C8F135",
    nodeText: "#141413",
    nodeBorder: "#141413",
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
    style: "border-[#B45309]/50 bg-[#FEF3C7] text-[#78350F]",
    strokeColor: "#B45309",
    accentStroke: "#F59E0B",
    nodeFill: "#FEF3C7",
    nodeText: "#78350F",
    nodeBorder: "#B45309",
    branchPath: "M 320 66 L 460 66",
    termY: 66,
    icon: Clock3,
    auditLines: [
      { key: "stage", value: "04_policy_eval -> APPROVAL_REQUIRED (paused)" },
      { key: "rule_ref", value: "write_scope=true · risk_tier=elevated" },
      { key: "payload", value: "action=archive orders (olderThanDays > 90)" },
      { key: "token", value: "window=single-use approval window · token=demo_approval_token_XXXX · replay=409" },
    ],
  },
  {
    id: "block",
    decision: "BLOCK",
    shortLabel: "BLOCK",
    payload: "inspect('demo_not_a_real_key_XXXX')",
    rule: "Deterministic deny overrules advisory LLM",
    outcome: "Fail-closed rejection; credential shape redacted before audit write.",
    style: "border-[#B83214] bg-[#B83214] text-[#FAF8F4]",
    strokeColor: "#E84A27",
    accentStroke: "#FAF8F4",
    nodeFill: "#B83214",
    nodeText: "#FAF8F4",
    nodeBorder: "#B83214",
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

function AgentShieldSpread({ project }: { project: PortfolioProject }) {
  const [selectedId, setSelectedId] = useState<string>("allow");
  const spreadRef = useRef<HTMLElement>(null);
  const preview = useLazyFilmPreview(project.slug, spreadRef);
  const prefersReduced = preview.prefersReduced;
  const active = VERDICTS.find((v) => v.id === selectedId) ?? VERDICTS[0];

  return (
    <article
      ref={spreadRef}
      id="showcase-agentshield"
      className="flex h-full w-full shrink-0 items-center border-t border-[#DAD6CC] bg-[#FAF8F4] text-[#141413] lg:border-t-0 lg:px-10 xl:px-14 motion-safe:lg:w-screen motion-safe:lg:border-l"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-0 lg:py-4 xl:py-6">
        <div className="min-w-0 space-y-4 lg:col-span-5 lg:space-y-3.5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="font-semibold text-[#A82E12]">{project.index}</span>
            <span className="h-3 w-px bg-[#DAD6CC]" aria-hidden="true" />
            <span className="text-[#5E5C57]">Security Blueprint</span>
            <span className="inline-flex items-center gap-1 border border-[#DAD6CC] bg-[#EFECE3] px-2 py-0.5 text-[10px] font-semibold text-[#5E5C57]">
              <Lock className="h-2.5 w-2.5" aria-hidden="true" />
              PRIVATE REPO
            </span>
          </div>

          <SpreadTitle
            name={project.name}
            slug={project.slug}
            active={preview.isActive}
          />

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

        {/* Interactive Branching Policy Evaluator & Audit Log Blueprint */}
        <div className="min-w-0 lg:col-span-7">
          <div className="border border-[#141413] bg-[#F6F3EC] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DAD6CC] pb-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A82E12]">
                7-Stage Verdict Preview · Simulated Tools
              </span>
              <span className="font-mono text-[10px] font-semibold text-[#141413]">
                Policy &gt; Advisory LLM
              </span>
            </div>

            {/* Dedicated Film Preview Trigger Strip (never blocks verdict controls) */}
            {preview.film && (
              <div
                {...preview.hoverHandlers}
                className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border border-[#DAD6CC] bg-[#FAF8F4] px-2.5 py-1.5 transition-colors hover:border-[#141413]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <ViewTransition name="project-hero-agentshield">
                    <div className="relative h-7 w-12 shrink-0 overflow-hidden border border-[#141413]/20 bg-[#EFECE3]">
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
                    <span className="block truncate font-semibold text-[#141413]">
                      {prefersReduced
                        ? "Policy Lab film in Case Study"
                        : "Hover / Tap to Preview Film"}
                    </span>
                    <span className="block truncate text-[#5E5C57]">
                      {preview.film.sourceBadge}
                    </span>
                  </div>
                </div>
                <PreviewControlButton
                  active={preview.isActive}
                  pinned={preview.pinned}
                  prefersReduced={prefersReduced}
                  durationSec={preview.film.durationSec}
                  onToggle={preview.togglePinned}
                />
              </div>
            )}

            <div className="relative">
              {/* Branching SVG Signal Routing */}
              <div className="mt-2.5 border border-[#DAD6CC] bg-[#FAF8F4] px-3 py-1.5">
              <svg
                viewBox="0 0 600 132"
                className="h-auto max-h-[100px] w-full"
                aria-hidden="true"
              >
                {/* Incoming call path */}
                <line
                  x1={116}
                  y1={66}
                  x2={176}
                  y2={66}
                  stroke="#141413"
                  strokeWidth={2}
                  className="svg-flow-line"
                />

                {/* Branching policy routes */}
                {VERDICTS.map((v) => {
                  const isActive = v.id === active.id;
                  return (
                    <g key={v.id}>
                      <path
                        d={v.branchPath}
                        fill="none"
                        stroke={isActive ? v.strokeColor : "#C4BEB2"}
                        strokeWidth={isActive ? 2.8 : 1.3}
                        strokeOpacity={isActive ? 1 : 0.45}
                        className="transition-all duration-300"
                      />
                      {isActive && (
                        <path
                          d={v.branchPath}
                          fill="none"
                          stroke={v.accentStroke}
                          strokeWidth={1.6}
                          className="svg-flow-line"
                        />
                      )}
                      <circle
                        cx={460}
                        cy={v.termY}
                        r={isActive ? 4 : 2.5}
                        fill={isActive ? v.strokeColor : "#C4BEB2"}
                        className="transition-all duration-300"
                      />
                    </g>
                  );
                })}

                {/* Tool Call source box */}
                <rect
                  x={10}
                  y={44}
                  width={106}
                  height={44}
                  fill="#FAF8F4"
                  stroke="#141413"
                  strokeWidth={1.5}
                />
                <text
                  x={63}
                  y={63}
                  textAnchor="middle"
                  className="fill-[#5E5C57] font-mono text-[9px] font-semibold"
                >
                  AGENT
                </text>
                <text
                  x={63}
                  y={77}
                  textAnchor="middle"
                  className="fill-[#141413] font-mono text-[10px] font-semibold"
                >
                  TOOL CALL
                </text>

                {/* Policy Engine hub */}
                <rect
                  x={176}
                  y={40}
                  width={144}
                  height={52}
                  fill="#141413"
                  stroke="#141413"
                  strokeWidth={1.5}
                />
                <text
                  x={248}
                  y={63}
                  textAnchor="middle"
                  className="fill-[#C8F135] font-mono text-[9px] font-semibold"
                >
                  DETERMINISTIC
                </text>
                <text
                  x={248}
                  y={78}
                  textAnchor="middle"
                  className="fill-[#FAF8F4] font-mono text-[10.5px] font-semibold"
                >
                  POLICY ENGINE
                </text>

                {/* 3 Verdict terminal nodes */}
                {VERDICTS.map((v) => {
                  const isActive = v.id === active.id;
                  return (
                    <g
                      key={`node-${v.id}`}
                      style={{ opacity: isActive ? 1 : 0.45 }}
                      className="transition-opacity duration-300"
                    >
                      <rect
                        x={468}
                        y={v.termY - 15}
                        width={122}
                        height={30}
                        fill={isActive ? v.nodeFill : "#EFECE3"}
                        stroke={isActive ? v.nodeBorder : "#C4BEB2"}
                        strokeWidth={isActive ? 1.8 : 1.1}
                      />
                      <text
                        x={529}
                        y={v.termY + 4}
                        textAnchor="middle"
                        fill={isActive ? v.nodeText : "#5E5C57"}
                        className="font-mono text-[10px] font-semibold"
                      >
                        {v.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Interactive Verdict Selector Cards */}
            <div className="mt-2.5 space-y-1.5">
              {VERDICTS.map((v) => {
                const Icon = v.icon;
                const isSelected = v.id === active.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(v.id)}
                    className={`w-full border px-3 py-2 text-left transition-all ${
                      isSelected
                        ? "border-[#141413] bg-[#FAF8F4] shadow-[4px_4px_0_0_#141413]"
                        : "border-[#DAD6CC] bg-[#EFECE3]/80 hover:border-[#141413]/40 hover:bg-[#FAF8F4]"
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
                    <div className="mt-1.5 font-mono text-xs text-[#141413]">
                      {v.payload}
                    </div>
                    <p className="mt-1 text-xs text-[#5E5C57]">{v.outcome}</p>
                  </button>
                );
              })}
            </div>

            {/* Line-by-Line Redacted Audit Log Reveal */}
            <div className="mt-2.5 border border-[#141413] bg-[#141413] p-2.5 font-mono text-[10px] text-[#FAF8F4]">
              <div className="mb-1.5 flex items-center justify-between border-b border-[#FAF8F4]/15 pb-1 text-[9.5px] uppercase tracking-[0.14em] text-[#FAF8F4]/65">
                <span>Simulated Audit Record · Append-Only Trace</span>
                <span
                  className={
                    active.id === "allow"
                      ? "font-semibold text-[#C8F135]"
                      : active.id === "approval"
                        ? "font-semibold text-[#FEF3C7]"
                        : "font-semibold text-[#E84A27]"
                  }
                >
                  {active.shortLabel}
                </span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={active.id} className="space-y-1">
                  {active.auditLines.map((line, lineIdx) => (
                    <motion.div
                      key={line.key}
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                      transition={{
                        duration: prefersReduced ? 0 : 0.22,
                        delay: prefersReduced ? 0 : lineIdx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex gap-2"
                    >
                      <span className="w-[70px] shrink-0 text-[#C8F135]">
                        {line.key}:
                      </span>
                      <span
                        className={`break-all ${
                          line.key === "redacted"
                            ? "text-[#E84A27]"
                            : "text-[#FAF8F4]/90"
                        }`}
                      >
                        {line.value}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

              <AnimatePresence>
                {preview.isActive && preview.film && (
                  <motion.div
                    key="agentshield-film-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute inset-0 z-20 flex flex-col justify-center bg-[#141413]/95 p-3 ${
                      preview.pinned ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#FAF8F4]/25 bg-[#0D0D0C]">
                      <FlagshipFilmVideo film={preview.film} />
                      {preview.pinned && (
                        <button
                          type="button"
                          onClick={preview.closePinned}
                          aria-label="Close AgentShield preview clip"
                          className="absolute right-2 top-2 inline-flex min-h-[28px] items-center gap-1 border border-[#FAF8F4]/40 bg-[#141413]/90 px-2 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#FAF8F4] hover:border-[#C8F135] hover:text-[#C8F135]"
                        >
                          <X className="h-3 w-3" aria-hidden="true" />
                          <span>Close</span>
                        </button>
                      )}
                      <div className="pointer-events-none absolute bottom-2 left-2 flex items-center gap-1.5 border border-[#FAF8F4]/25 bg-[#141413]/85 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#FAF8F4]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C8F135]" aria-hidden="true" />
                        <span>{preview.film.sourceBadge} · Muted</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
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
  const chapterTablistRef = useRef<HTMLDivElement>(null);
  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<{ start: number; end: number } | null>(null);
  const mmRef = useRef<{ revert: () => void } | null>(null);
  const pinLoadingRef = useRef(false);
  const unmountedRef = useRef(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    unmountedRef.current = false;
    return () => {
      unmountedRef.current = true;
    };
  }, []);

  const bySlug = new Map(flagshipProjects.map((p) => [p.slug, p]));
  const giggleGallery = bySlug.get("giggle-gallery");
  const contextos = bySlug.get("contextos");
  const kish = bySlug.get("kish");
  const civora = bySlug.get("civora");
  const agentshield = bySlug.get("agentshield");

  const setupDesktopPin = useCallback(async () => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track || typeof window === "undefined") return;
    if (mmRef.current || pinLoadingRef.current || unmountedRef.current) return;

    const desktopMedia = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)"
    );
    if (!desktopMedia.matches) return;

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
      if (!desktopMedia.matches) return;

      if (!gsapRegistered) {
        gsap.registerPlugin(ScrollTrigger);
        gsapRegistered = true;
      }

      const mm = gsap.matchMedia();
      mmRef.current = mm;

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
                  wrapper.scrollLeft = 0;
                  if (progressBarRef.current) {
                    progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, self.progress).toFixed(4)})`;
                  }
                  const idx = Math.min(
                    CHAPTERS.length - 1,
                    Math.max(0, Math.round(self.progress * (CHAPTERS.length - 1)))
                  );
                  setActiveIdx((prev) => (prev === idx ? prev : idx));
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
        }
      );
    } finally {
      pinLoadingRef.current = false;
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let cancelled = false;
    let rafId = 0;
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const scheduleSetup = () => {
      if (cancelled || mmRef.current) return;
      const desktopMedia = window.matchMedia(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)"
      );
      if (!desktopMedia.matches) return;

      rafId = window.requestAnimationFrame(() => {
        if (cancelled) return;
        const win = window as Window & {
          requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
          cancelIdleCallback?: (id: number) => void;
        };
        if (typeof win.requestIdleCallback === "function") {
          idleId = win.requestIdleCallback(
            () => {
              if (!cancelled) setupDesktopPin();
            },
            { timeout: 600 }
          );
        } else {
          timerId = setTimeout(() => {
            if (!cancelled) setupDesktopPin();
          }, 280);
        }
      });
    };

    scheduleSetup();

    const desktopQuery = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)"
    );
    const onMediaChange = () => {
      if (desktopQuery.matches) {
        scheduleSetup();
      } else if (mmRef.current) {
        mmRef.current.revert();
        mmRef.current = null;
        triggerRef.current = null;
        setActiveIdx(0);
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = "scaleX(0.06)";
        }
      }
    };
    desktopQuery.addEventListener("change", onMediaChange);

    return () => {
      cancelled = true;
      desktopQuery.removeEventListener("change", onMediaChange);
      if (rafId) window.cancelAnimationFrame(rafId);
      const win = window as Window & {
        cancelIdleCallback?: (id: number) => void;
      };
      if (idleId !== null && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
      if (timerId !== null) clearTimeout(timerId);
      if (mmRef.current) {
        mmRef.current.revert();
        mmRef.current = null;
      }
      triggerRef.current = null;
    };
  }, [setupDesktopPin]);

  const jumpToChapter = useCallback(
    (idx: number, slug: string, options?: { instant?: boolean }) => {
      const safeIdx = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
      setActiveIdx(safeIdx);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(
          0.06,
          safeIdx / Math.max(1, CHAPTERS.length - 1)
        ).toFixed(4)})`;
      }
      if (wrapperRef.current) {
        wrapperRef.current.scrollLeft = 0;
      }

      if (!triggerRef.current && !prefersReduced && window.innerWidth >= 1024) {
        void setupDesktopPin();
      }

      const st = triggerRef.current;
      const instant = Boolean(options?.instant || prefersReduced);
      if (st) {
        const targetY =
          st.start +
          (st.end - st.start) * (safeIdx / Math.max(1, CHAPTERS.length - 1));
        window.scrollTo({
          top: targetY,
          behavior: instant ? ("instant" as ScrollBehavior) : "smooth",
        });
        return;
      }

      const el = document.getElementById(`showcase-${slug}`);
      el?.scrollIntoView({
        behavior: instant ? ("instant" as ScrollBehavior) : "smooth",
        block: "start",
      });
    },
    [prefersReduced, setupDesktopPin]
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
        (activeIdx + delta + CHAPTERS.length) % CHAPTERS.length;
      const nextChapter = CHAPTERS[nextIdx];
      if (!nextChapter) return;

      jumpToChapter(nextIdx, nextChapter.slug, { instant: true });
      if (fromTablist) {
        tabButtonRefs.current[nextIdx]?.focus();
      }
    },
    [activeIdx, jumpToChapter]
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
      className="bg-[#EFECE3] text-[#141413]"
    >
      {/* Section Header */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-5 pb-8 pt-14 sm:px-8">
        <SectionHeadingReveal
          eyebrow="02 · SELECTED FLAGSHIP WORK · 01 — 05"
          headingId="flagship-showcases-heading"
          showRule
          title={
            <>
              Five bespoke{" "}
              <span className="font-serif font-normal italic">case spreads.</span>
            </>
          }
        />

        <TextHoverLink
          href="/projects"
          className="min-h-[40px] pb-0.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#141413] hover:text-[#A82E12]"
        >
          <VariableText>View All 11 Projects</VariableText>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </TextHoverLink>
      </div>

      {/* Pinned Desktop Stage / Stacked Mobile Container */}
      <div
        ref={wrapperRef}
        className="relative overflow-hidden border-y border-[#141413]"
      >
        {/* Persistent Chapter Jump Bar & Progress Hairline */}
        <div className="relative z-20 border-b border-[#DAD6CC] bg-[#FAF8F4]/95 backdrop-blur-sm">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-2 sm:px-8">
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
                    className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27] sm:min-h-[36px] ${
                      isActive
                        ? "border-[#141413] bg-[#141413] text-[#FAF8F4]"
                        : "border-[#DAD6CC] bg-[#F6F3EC] text-[#141413]/80 hover:border-[#141413] hover:text-[#141413]"
                    }`}
                  >
                    <span className={isActive ? "text-[#C8F135]" : "text-[#A82E12]"}>
                      {ch.index}{" "}
                    </span>
                    <span className="sr-only sm:not-sr-only">{ch.shortName}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const prevIdx = Math.max(0, activeIdx - 1);
                    jumpToChapter(prevIdx, CHAPTERS[prevIdx].slug);
                  }}
                  disabled={activeIdx === 0}
                  aria-label="Prev flagship chapter"
                  className="inline-flex min-h-[40px] items-center gap-1 border border-[#141413] bg-[#FAF8F4] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#FAF8F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27] disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-[36px]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = Math.min(CHAPTERS.length - 1, activeIdx + 1);
                    jumpToChapter(nextIdx, CHAPTERS[nextIdx].slug);
                  }}
                  disabled={activeIdx === CHAPTERS.length - 1}
                  aria-label="Next flagship chapter"
                  className="inline-flex min-h-[40px] items-center gap-1 border border-[#141413] bg-[#FAF8F4] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#FAF8F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27] disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-[36px]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-[#5E5C57] lg:inline">
                {CHAPTERS[activeIdx]?.index} / 05
              </span>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="h-[2px] w-full bg-[#DAD6CC]"
          >
            <div
              ref={progressBarRef}
              className="h-full origin-left bg-[#E84A27] transition-transform duration-150"
              style={{ transform: "scaleX(0.06)" }}
            />
          </div>
        </div>

        {/* 5-Spread Track: Horizontal Flex on >=lg with motion-safe, Vertical Stack on <lg or reduced-motion */}
        <div
          ref={trackRef}
          onFocusCapture={(e) => {
            if (typeof window === "undefined" || window.innerWidth < 1024) return;
            const spread = (e.target as HTMLElement | null)?.closest<HTMLElement>(
              'article[id^="showcase-"]'
            );
            const slug = spread?.id.replace(/^showcase-/, "");
            if (!slug) return;
            const idx = CHAPTERS.findIndex((c) => c.slug === slug);
            if (idx >= 0 && idx !== activeIdx) {
              jumpToChapter(idx, slug, { instant: true });
            }
          }}
          className="flex flex-col motion-safe:lg:min-h-[calc(100vh-118px)] motion-safe:lg:w-max motion-safe:lg:flex-row motion-safe:lg:items-stretch"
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
