"use client";

import Image from "next/image";
import Link from "next/link";
import { ViewTransition, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Film,
  FlaskConical,
  FolderGit2,
  Pause,
  Play,
  Search,
  Tag,
} from "lucide-react";
import {
  archiveProjects,
  flagshipProjects,
  projects,
  type PortfolioProject,
} from "@/data/projects";
import { getFilmBySlug, type ProjectFilm } from "@/data/films";
import { StatusBadge } from "@/components/projects/StatusBadge";
import {
  KineticHeadline,
  MaskedTextReveal,
  SectionHeadingReveal,
  VariableText,
} from "@/components/motion/TypographyPrimitives";

const FILTER_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function formatClipDuration(seconds: number): string {
  const rounded = Math.max(0, Math.round(seconds));
  const mins = Math.floor(rounded / 60);
  const secs = rounded % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Strictly conditionally mounted muted looping WebM preview.
 * Zero bytes fetched until hover, keyboard focus, or explicit toggle.
 */
function CardFilmVideo({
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
      // Ignore autoplay promise rejection on fast pointer leave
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
        objectFit === "contain" ? "bg-[#0F0F0E] object-contain" : "object-cover object-top"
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

/**
 * Shared-element editorial title reveal used on /projects/[slug] while keeping
 * the route page itself a pure Next.js async Server Component.
 */
export function CaseStudyTitleReveal({
  slug,
  name,
}: {
  slug: string;
  name: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <span className="block">
      <ViewTransition name={`project-title-${slug}`}>
        <KineticHeadline
          as="h1"
          ariaLabel={name}
          trigger="mount"
          wordStaggerMs={prefersReduced ? 0 : 28}
          className="inline-block"
          segments={[{ text: name }]}
        />
      </ViewTransition>
    </span>
  );
}

const TECH_FILTERS = [
  "All",
  "Python",
  "TypeScript",
  "React",
  "Next.js",
  "PostgreSQL",
  "SQLite",
  "Kotlin",
  "Flask",
  "Java",
];

function CardActionHierarchy({
  project,
  variant = "card",
  dark = false,
}: {
  project: PortfolioProject;
  variant?: "card" | "compact";
  dark?: boolean;
}) {
  const hasPublicDemo =
    project.deploymentVisibility === "public-live" && Boolean(project.demoUrl);
  const isKish = project.slug === "kish";
  const releaseTag = project.releaseUrl?.split("/").pop();
  const isCompact = variant === "compact";

  const sizing = isCompact
    ? "min-h-[34px] px-2.5 py-1 text-[11px]"
    : "min-h-[38px] px-3.5 py-1.5 text-xs";
  const iconSize = isCompact ? "h-3 w-3" : "h-3.5 w-3.5";

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Primary CTA: Case Study */}
      <Link
        href={`/projects/${project.slug}`}
        data-cursor="CASE →"
        className={`inline-flex items-center gap-1.5 rounded-sm border font-mono font-semibold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27] ${sizing} ${
          dark
            ? "border-[#C8F135] bg-[#C8F135] text-[#141413] hover:bg-[#d8fa5b]"
            : "border-[#141413] bg-[#141413] text-[#FAF8F4] hover:border-[#B83214] hover:bg-[#B83214]"
        }`}
      >
        <span>Case Study</span>
        <ArrowUpRight className={iconSize} aria-hidden="true" />
      </Link>

      {/* Secondary CTAs: Interactive Demo / Live Demo + GitHub Source */}
      {hasPublicDemo && project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor={isKish ? "DEMO ↗" : "LIVE ↗"}
          className={`inline-flex items-center gap-1.5 rounded-sm border font-mono font-semibold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27] ${sizing} ${
            dark
              ? "border-[#FAF8F4]/35 bg-[#FAF8F4]/10 text-[#FAF8F4] hover:border-[#FAF8F4] hover:bg-[#FAF8F4] hover:text-[#141413]"
              : "border-[#141413] bg-[#FAF8F4] text-[#141413] hover:bg-[#EFECE3]"
          }`}
        >
          <ExternalLink className={iconSize} aria-hidden="true" />
          <span>{isKish ? "Interactive Demo" : "Live Demo"}</span>
        </a>
      )}

      {project.deploymentVisibility === "sso-protected" && (
        <StatusBadge kind="PROTECTED PREVIEW" size={isCompact ? "xs" : "sm"} />
      )}

      {project.repoVisibility === "public" && project.repoUrl ? (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-sm border font-mono font-medium uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27] ${sizing} ${
            dark
              ? "border-[#FAF8F4]/25 bg-transparent text-[#FAF8F4]/90 hover:border-[#FAF8F4] hover:text-[#FAF8F4]"
              : "border-[#DAD6CC] bg-[#FAF8F4] text-[#141413] hover:border-[#141413]"
          }`}
        >
          <FolderGit2 className={iconSize} aria-hidden="true" />
          <span>GitHub</span>
        </a>
      ) : (
        <StatusBadge kind="PRIVATE REPO" size={isCompact ? "xs" : "sm"} />
      )}

      {project.releaseUrl && (
        <a
          href={project.releaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-sm border font-mono font-medium uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27] ${sizing} ${
            dark
              ? "border-[#FAF8F4]/25 bg-transparent text-[#FAF8F4]/90 hover:border-[#FAF8F4]"
              : "border-[#DAD6CC] bg-[#EFECE3] text-[#141413] hover:border-[#141413]"
          }`}
        >
          <Tag className={iconSize} aria-hidden="true" />
          <span>{releaseTag ?? "Release"}</span>
        </a>
      )}

      {/* Tertiary CTA: Interactive Lab */}
      {project.labAnchor && (
        <Link
          href={project.labAnchor}
          className={`inline-flex items-center gap-1 rounded-sm px-2 py-1 font-mono text-[11px] font-medium uppercase tracking-wider underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27] ${
            dark ? "text-[#C8F135]" : "text-[#A82E12]"
          }`}
        >
          <FlaskConical className="h-3 w-3" aria-hidden="true" />
          <span>Lab</span>
        </Link>
      )}
    </div>
  );
}

const DARK_PLATE_SLUGS = new Set(["giggle-gallery", "civora"]);

function FlagshipExhibitionCard({
  project,
  isWide = false,
}: {
  project: PortfolioProject;
  isWide?: boolean;
}) {
  const isDarkPlate = DARK_PLATE_SLUGS.has(project.slug);
  const previewShot = project.screenshots?.[0];
  const film = getFilmBySlug(project.slug);
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = cardRef.current;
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
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isPreviewActive =
    Boolean(film) && !prefersReduced && inView && (hovered || focused || pinned);

  return (
    <article
      ref={cardRef}
      className={`group flex h-full flex-col justify-between overflow-hidden rounded-sm border transition-colors ${
        isDarkPlate
          ? "border-[#141413] bg-[#141413] text-[#FAF8F4] hover:border-[#E84A27]"
          : "border-[#DAD6CC] bg-[#FAF8F4] text-[#141413] hover:border-[#141413]"
      }`}
    >
      <div>
        {previewShot && (
          <div
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse" && !prefersReduced) setHovered(true);
            }}
            onPointerLeave={() => setHovered(false)}
            onFocus={(e) => {
              if (prefersReduced) return;
              if ((e.target as HTMLElement | null)?.closest("[data-preview-toggle]")) return;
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
            }}
            onBlur={(e) => {
              if ((e.target as HTMLElement | null)?.closest("[data-preview-toggle]")) return;
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setFocused(false);
              }
            }}
            className={`relative aspect-[16/9] w-full overflow-hidden border-b ${
              isDarkPlate
                ? "border-[#2E2D2A] bg-[#0F0F0E]"
                : "border-[#DAD6CC] bg-[#EFECE3]"
            }`}
          >
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`Open ${project.name} case study`}
              className="relative block h-full w-full"
            >
              <ViewTransition name={`project-hero-${project.slug}`}>
                <Image
                  src={previewShot.src}
                  alt={previewShot.alt}
                  fill
                  sizes={
                    isWide
                      ? "(max-width: 768px) 94vw, 1100px"
                      : "(max-width: 768px) 94vw, 540px"
                  }
                  className={`transition-transform duration-500 group-hover:scale-[1.02] ${
                    project.slug === "civora" ? "object-contain p-3" : "object-cover object-top"
                  }`}
                />
              </ViewTransition>

              <AnimatePresence>
                {isPreviewActive && film && (
                  <motion.div
                    key={`card-video-${project.slug}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.24, ease: FILTER_EASE }}
                    className="pointer-events-none absolute inset-0 z-10 bg-[#0F0F0E]"
                  >
                    <CardFilmVideo
                      film={film}
                      objectFit={project.slug === "civora" ? "contain" : "cover"}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </Link>

            {film && (
              <>
                <div className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 flex items-center gap-1.5 border border-[#FAF8F4]/25 bg-[#141413]/85 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#FAF8F4] backdrop-blur-sm">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      isPreviewActive ? "bg-[#C8F135]" : "bg-[#E84A27]"
                    }`}
                  />
                  <span>
                    {prefersReduced
                      ? "Film in case study"
                      : isPreviewActive
                        ? "Live preview · Muted loop"
                        : "Hover / Tap to Preview Film"}
                  </span>
                </div>

                {!prefersReduced ? (
                  <button
                    type="button"
                    data-preview-toggle="true"
                    aria-pressed={pinned}
                    onClick={() => {
                      const nextPinned = !pinned;
                      setPinned(nextPinned);
                      if (!nextPinned) {
                        setFocused(false);
                        setHovered(false);
                      }
                    }}
                    className={`absolute right-2.5 top-2.5 z-20 inline-flex min-h-[36px] items-center gap-1.5 border px-2.5 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] backdrop-blur-sm transition-colors ${
                      pinned || isPreviewActive
                        ? "border-[#C8F135] bg-[#C8F135] text-[#141413]"
                        : "border-[#FAF8F4]/30 bg-[#141413]/80 text-[#FAF8F4] hover:border-[#C8F135] hover:text-[#C8F135]"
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
                        : `Preview · ${formatClipDuration(film.durationSec)}`}
                    </span>
                  </button>
                ) : (
                  <span className="pointer-events-none absolute right-2.5 top-2.5 z-20 inline-flex items-center gap-1 border border-[#FAF8F4]/25 bg-[#141413]/80 px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#FAF8F4]/80">
                    <Film className="h-2.5 w-2.5" aria-hidden="true" />
                    <span>{formatClipDuration(film.durationSec)}</span>
                  </span>
                )}
              </>
            )}
          </div>
        )}

        <div className="p-6">
          <MaskedTextReveal trigger="inView" durationMs={320} yPx={6}>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
              <span className={isDarkPlate ? "text-[#E84A27]" : "text-[#A82E12]"}>
                {project.index} · {project.systemBadge}
              </span>
              <StatusBadge
                kind={project.statusKind}
                label={project.slug === "kish" ? "DEMO" : undefined}
                size="xs"
              />
            </div>
          </MaskedTextReveal>

          <motion.h3
            className="mt-3 font-sans text-2xl font-bold tracking-tight"
            animate={prefersReduced ? { x: 0 } : { x: isPreviewActive ? 4 : 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.22, ease: FILTER_EASE }}
          >
            <Link
              href={`/projects/${project.slug}`}
              className={`inline-flex items-center gap-2 transition-colors ${
                isDarkPlate
                  ? "text-[#FAF8F4] hover:text-[#C8F135]"
                  : "text-[#141413] hover:text-[#A82E12]"
              }`}
            >
              <motion.span
                layoutId={`project-title-${project.slug}`}
                className="inline-block"
              >
                <VariableText active={isPreviewActive} weightShift>
                  {project.name}
                </VariableText>
              </motion.span>
              <ArrowRight
                aria-hidden="true"
                className={`h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 ${
                  isPreviewActive ? "translate-x-1" : ""
                } ${isDarkPlate ? "text-[#C8F135]" : "text-[#E84A27]"}`}
              />
            </Link>
          </motion.h3>

          <MaskedTextReveal trigger="inView" delayMs={60} durationMs={320} yPx={6}>
            <p
              className={`mt-1 font-mono text-[11px] uppercase tracking-wider ${
                isDarkPlate ? "text-[#B5B2AA]" : "text-[#5E5C57]"
              }`}
            >
              {project.category} · {project.period}
            </p>
          </MaskedTextReveal>

          <p
            className={`mt-3 text-sm leading-relaxed ${
              isDarkPlate ? "text-[#E6E3DC]" : "text-[#141413]/85"
            }`}
          >
            {project.summary}
          </p>

          <div
            className={`mt-4 space-y-2 rounded-sm border p-3.5 text-xs ${
              isDarkPlate
                ? "border-[#2E2D2A] bg-[#1E1D1B] text-[#E6E3DC]"
                : "border-[#DAD6CC] bg-[#EFECE3] text-[#141413]/85"
            }`}
          >
            <p>
              <span
                className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                  isDarkPlate ? "text-[#B5B2AA]" : "text-[#5E5C57]"
                }`}
              >
                Problem:{" "}
              </span>
              {project.problemLine}
            </p>
            <p>
              <span
                className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                  isDarkPlate ? "text-[#C8F135]" : "text-[#A82E12]"
                }`}
              >
                Built:{" "}
              </span>
              {project.builtLine}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className={`rounded-sm border px-2 py-0.5 font-mono text-[10px] ${
                  isDarkPlate
                    ? "border-[#2E2D2A] bg-[#1E1D1B] text-[#E6E3DC]"
                    : "border-[#DAD6CC] bg-[#F6F3EC] text-[#141413]"
                }`}
              >
                {tech}
              </span>
            ))}
          </div>

          <ul
            className={`mt-4 space-y-1.5 text-xs ${
              isDarkPlate ? "text-[#C9C6BE]" : "text-[#5E5C57]"
            }`}
          >
            {project.highlights.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  className={`mt-1.5 h-1.5 w-1.5 shrink-0 ${
                    isDarkPlate ? "bg-[#E84A27]" : "bg-[#A82E12]"
                  }`}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className={`border-t px-6 pb-6 pt-4 ${
          isDarkPlate
            ? "border-[#2E2D2A] bg-[#1A1917]"
            : "border-[#DAD6CC] bg-[#F6F3EC]/60"
        }`}
      >
        <p
          className={`mb-3 font-mono text-[11px] leading-relaxed ${
            isDarkPlate ? "text-[#B5B2AA]" : "text-[#5E5C57]"
          }`}
        >
          {project.caveat}
        </p>
        <CardActionHierarchy project={project} variant="card" dark={isDarkPlate} />
      </div>
    </article>
  );
}

function ArchiveLedgerRow({ project }: { project: PortfolioProject }) {
  return (
    <article className="grid gap-4 border-b border-[#DAD6CC] py-5 transition-colors hover:bg-[#EFECE3]/60 md:grid-cols-12 md:items-center md:px-3">
      <div className="md:col-span-5">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="font-semibold text-[#A82E12]">{project.index}</span>
          <span className="text-[#DAD6CC]">/</span>
          <span className="text-[#5E5C57]">{project.period}</span>
          <StatusBadge kind={project.statusKind} size="xs" />
        </div>
        <h3 className="mt-1.5 font-sans text-lg font-medium text-[#141413]">
          <Link
            href={`/projects/${project.slug}`}
            className="group group/rowlink inline-flex items-center gap-1.5 transition-colors hover:text-[#A82E12]"
          >
            <motion.span
              layoutId={`project-title-${project.slug}`}
              className="inline-block"
            >
              <VariableText weightShift>{project.name}</VariableText>
            </motion.span>
            <ArrowRight
              aria-hidden="true"
              className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover/rowlink:translate-x-0.5 group-hover/rowlink:opacity-100"
            />
          </Link>
        </h3>
        <p className="mt-0.5 text-xs leading-relaxed text-[#5E5C57]">
          {project.summary}
        </p>
      </div>

      <div className="md:col-span-3">
        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-[#5E5C57]">
          {project.category}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] px-2 py-0.5 font-mono text-[10px] text-[#141413]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center md:col-span-4 md:justify-end">
        <CardActionHierarchy project={project} variant="compact" />
      </div>
    </article>
  );
}

export function ProjectShowcase() {
  const [groupFilter, setGroupFilter] = useState<"all" | "flagship" | "archive">("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [techFilter, setTechFilter] = useState<string>("All");
  const [liveOnly, setLiveOnly] = useState(false);
  const [query, setQuery] = useState("");
  const prefersReduced = useReducedMotion();

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const liveDeployedCount = useMemo(
    () => projects.filter((p) => p.statusKind === "LIVE").length,
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (groupFilter === "flagship" && !p.isFlagship) return false;
      if (groupFilter === "archive" && p.isFlagship) return false;
      if (categoryFilter !== "All" && p.category !== categoryFilter) return false;
      if (liveOnly && p.statusKind !== "LIVE") {
        return false;
      }
      if (
        techFilter !== "All" &&
        !p.stack.some((s) => s.toLowerCase().includes(techFilter.toLowerCase()))
      ) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.problemLine.toLowerCase().includes(q) ||
        p.builtLine.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [groupFilter, categoryFilter, techFilter, liveOnly, query]);

  const isDefaultView =
    groupFilter === "all" &&
    categoryFilter === "All" &&
    techFilter === "All" &&
    !liveOnly &&
    !query.trim();

  const resetFilters = () => {
    setGroupFilter("all");
    setCategoryFilter("All");
    setTechFilter("All");
    setLiveOnly(false);
    setQuery("");
  };

  return (
    <div className="space-y-12">
      {/* Editorial Filter Console */}
      <div className="space-y-4 rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter by project tier"
          >
            {[
              { id: "all", label: `All (${projects.length})` },
              { id: "flagship", label: `Flagship (${flagshipProjects.length})` },
              { id: "archive", label: `Archive (${archiveProjects.length})` },
            ].map((tab) => {
              const selected = groupFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    setGroupFilter(tab.id as "all" | "flagship" | "archive")
                  }
                  className={`relative min-h-[38px] overflow-hidden rounded-sm border px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                    selected
                      ? "border-[#141413] bg-[#141413] text-[#FAF8F4]"
                      : "border-[#DAD6CC] bg-[#F6F3EC] text-[#141413]/80 hover:border-[#141413] hover:text-[#141413]"
                  }`}
                >
                  <span className="relative z-10">{tab.label}</span>
                  {selected && (
                    <motion.span
                      layoutId="projects-tier-underline"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-[#E84A27]"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { duration: 0.2, ease: FILTER_EASE }
                      }
                    />
                  )}
                </button>
              );
            })}

            <button
              type="button"
              aria-pressed={liveOnly}
              onClick={() => setLiveOnly((prev) => !prev)}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                liveOnly
                  ? "border-[#141413] bg-[#C8F135] font-semibold text-[#141413]"
                  : "border-[#DAD6CC] bg-[#F6F3EC] text-[#5E5C57] hover:border-[#141413] hover:text-[#141413]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  liveOnly ? "bg-[#141413]" : "bg-[#E84A27]"
                }`}
              />
              <span>Live Deployed ({liveDeployedCount})</span>
            </button>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter by category"
              className="min-h-[38px] rounded-sm border border-[#DAD6CC] bg-[#F6F3EC] px-3 font-mono text-xs text-[#141413] focus:border-[#141413] focus:outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Categories" : cat}
                </option>
              ))}
            </select>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5E5C57]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search build or stack..."
                aria-label="Search projects"
                className="min-h-[38px] w-full rounded-sm border border-[#DAD6CC] bg-[#F6F3EC] pl-9 pr-3 font-mono text-xs text-[#141413] placeholder:text-[#595751] focus-visible:border-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27]/40"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DAD6CC] pt-3">
          <div className="flex flex-wrap gap-1.5">
            {TECH_FILTERS.map((tech) => (
              <button
                key={tech}
                type="button"
                aria-pressed={techFilter === tech}
                onClick={() => setTechFilter(tech)}
                className={`min-h-[34px] rounded-sm border px-2.5 py-1 font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27] ${
                  techFilter === tech
                    ? "border-[#A82E12] bg-[#E84A27]/10 font-semibold text-[#A82E12]"
                    : "border-[#DAD6CC] bg-[#F6F3EC] text-[#5E5C57] hover:border-[#141413] hover:text-[#141413]"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>

          {!isDefaultView && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-mono text-[11px] uppercase tracking-wider text-[#A82E12] underline-offset-4 hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {!isDefaultView ? (
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty-state"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: prefersReduced ? 0 : 0.24, ease: FILTER_EASE }}
              className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-10 text-center"
            >
              <p className="font-serif text-2xl italic text-[#141413]">
                No matching builds in the catalogue.
              </p>
              <p className="mt-2 font-mono text-xs text-[#5E5C57]">
                Adjust your search query or reset filters to inspect all 11 projects.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 rounded-sm border border-[#141413] bg-[#141413] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#FAF8F4] hover:border-[#B83214] hover:bg-[#B83214]"
              >
                Show All 11 Builds
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`filtered-${filtered.map((p) => p.slug).join("-")}`}
              initial={prefersReduced ? false : { opacity: 0.72, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.22, ease: FILTER_EASE }}
              className="grid gap-6 md:grid-cols-2"
            >
              {filtered.map((project) =>
                project.isFlagship ? (
                  <div key={project.slug} className="h-full">
                    <FlagshipExhibitionCard project={project} />
                  </div>
                ) : (
                  <article
                    key={project.slug}
                    className="group flex flex-col justify-between rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-6 transition-colors hover:border-[#141413]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="font-semibold text-[#A82E12]">
                          {project.index} · {project.period}
                        </span>
                        <StatusBadge kind={project.statusKind} size="xs" />
                      </div>
                      <h3 className="mt-2.5 font-sans text-xl font-bold text-[#141413]">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 transition-colors hover:text-[#A82E12]"
                        >
                          <span
                            className="inline-block"
                            style={{
                              viewTransitionName: prefersReduced
                                ? undefined
                                : `project-title-${project.slug}`,
                            }}
                          >
                            {project.name}
                          </span>
                          <ArrowRight
                            aria-hidden="true"
                            className="h-4 w-4 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                          />
                        </Link>
                      </h3>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#5E5C57]">
                        {project.category}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5E5C57]">
                        {project.summary}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.stack.map((t) => (
                          <span
                            key={t}
                            className="rounded-sm border border-[#DAD6CC] bg-[#EFECE3] px-2 py-0.5 font-mono text-[10px] text-[#141413]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-5 border-t border-[#DAD6CC] pt-4">
                      <CardActionHierarchy project={project} variant="compact" />
                    </div>
                  </article>
                )
              )}
            </motion.div>
          )}
        </AnimatePresence>
      ) : (
        <div className="space-y-14">
          {/* Flagship Exhibition Grid 01-05 */}
          <section aria-labelledby="flagship-exhibition-heading">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-[#DAD6CC] pb-3">
              <SectionHeadingReveal
                eyebrow="EXHIBITION · 01 — 05"
                headingId="flagship-exhibition-heading"
                showRule
                titleClassName="mt-1 font-sans text-2xl font-bold text-[#141413] sm:text-3xl"
                title={
                  <>
                    Flagship{" "}
                    <span className="font-serif font-normal italic">Systems</span>{" "}
                    &amp; Products
                  </>
                }
              />
              <p className="font-mono text-[11px] text-[#5E5C57]">
                Dark plates denote visual UI &amp; mobile exhibition builds
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {flagshipProjects.map((project, idx) => (
                <div
                  key={project.slug}
                  className={idx === 0 ? "md:col-span-2" : ""}
                >
                  <FlagshipExhibitionCard project={project} isWide={idx === 0} />
                </div>
              ))}
            </div>
          </section>

          {/* Archive Ledger 06-11 */}
          <section aria-labelledby="archive-ledger-heading">
            <div className="mb-2 flex flex-wrap items-end justify-between gap-3 border-b border-[#141413] pb-3">
              <SectionHeadingReveal
                eyebrow="LEDGER · 06 — 11"
                headingId="archive-ledger-heading"
                showRule
                titleClassName="mt-1 font-sans text-2xl font-bold text-[#141413] sm:text-3xl"
                title={
                  <>
                    Engineering{" "}
                    <span className="font-serif font-normal italic">Archive</span>
                  </>
                }
              />
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#5E5C57]">
                Experiments, Prototypes &amp; Earlier Builds
              </p>
            </div>

            <motion.div layout={!prefersReduced}>
              <AnimatePresence mode="popLayout" initial={false}>
                {archiveProjects.map((project) => (
                  <motion.div
                    key={project.slug}
                    layout={!prefersReduced ? "position" : false}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: prefersReduced ? 0 : 0.28, ease: FILTER_EASE }}
                  >
                    <ArchiveLedgerRow project={project} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </section>
        </div>
      )}
    </div>
  );
}
