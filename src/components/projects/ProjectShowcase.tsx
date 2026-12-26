"use client";

import Image from "next/image";
import Link from "next/link";
import { ViewTransition, useEffect, useMemo, useRef, useState } from "react";
import { m } from "motion/react";
import { useSafeReducedMotion } from "@/components/motion/MotionPrimitives";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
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
 * Zero bytes fetched until hover, keyboard focus, or explicit tap/click toggle.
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
        objectFit === "contain"
          ? "bg-[#0F141C] object-contain"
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
  const prefersReduced = useSafeReducedMotion();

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
    ? "min-h-[36px] px-2.5 py-1 text-[11px]"
    : "min-h-[40px] px-3.5 py-1.5 text-xs";
  const iconSize = isCompact ? "h-3 w-3" : "h-3.5 w-3.5";

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Primary CTA: Case Study */}
      <Link
        href={`/projects/${project.slug}`}
        data-cursor="CASE →"
        className={`inline-flex items-center gap-1.5 rounded border font-mono font-semibold uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF] ${sizing} ${
          dark
            ? "border-[#0047FF] bg-[#0047FF] text-[#FFFFFF] hover:border-[#7AA2FF] hover:bg-[#161D28]"
            : "swiss-btn-primary border-[#0047FF] bg-[#0047FF] text-[#FFFFFF]"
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
          className={`inline-flex items-center gap-1.5 rounded border font-mono font-semibold uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF] ${sizing} ${
            dark
              ? "border-[#273142] bg-[#161D28] text-[#F3F5F8] hover:border-[#7AA2FF] hover:text-[#7AA2FF]"
              : "border-[#0F141C] bg-[#FFFFFF] text-[#0F141C] hover:bg-[#E8ECF2]"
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
          className={`inline-flex items-center gap-1.5 rounded border font-mono font-medium uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF] ${sizing} ${
            dark
              ? "border-[#273142] bg-transparent text-[#B3BDCC] hover:border-[#F3F5F8] hover:text-[#F3F5F8]"
              : "border-[#CBD2DF] bg-[#FFFFFF] text-[#0F141C] hover:border-[#0F141C] hover:bg-[#E8ECF2]"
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
          className={`inline-flex items-center gap-1.5 rounded border font-mono font-medium uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF] ${sizing} ${
            dark
              ? "border-[#273142] bg-transparent text-[#B3BDCC] hover:border-[#7AA2FF] hover:text-[#7AA2FF]"
              : "border-[#CBD2DF] bg-[#E8ECF2] text-[#0F141C] hover:border-[#0F141C] hover:bg-[#FFFFFF]"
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
          className={`inline-flex min-h-[36px] items-center gap-1 rounded px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF] ${
            dark ? "text-[#7AA2FF]" : "text-[#0035C5]"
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
  const prefersReduced = useSafeReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);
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
          setPinned(false);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Audit #12: Explicit tap/click (`pinned`) plays/pauses inline clip cleanly (even under reduced motion if user explicitly triggers it),
  // while automatic hover preview only runs on fine-pointer hover when reduced motion is off.
  const isPreviewActive =
    Boolean(film) && inView && (pinned || (!prefersReduced && hovered));

  const toggleInlinePreview = () => {
    if (!film) return;
    setPinned((prev) => {
      const next = !prev;
      if (!next) {
        setHovered(false);
      }
      return next;
    });
  };

  return (
    <article
      ref={cardRef}
      className={`group flex h-full flex-col justify-between overflow-hidden rounded border transition-colors ${
        isDarkPlate
          ? "border-[#273142] bg-[#0F141C] text-[#F3F5F8] hover:border-[#0047FF]"
          : "border-[#CBD2DF] bg-[#FFFFFF] text-[#0F141C] hover:border-[#0047FF]"
      }`}
    >
      <div>
        {previewShot && (
          <div
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse" && !prefersReduced) setHovered(true);
            }}
            onPointerLeave={() => setHovered(false)}
            className={`relative aspect-[16/9] w-full overflow-hidden border-b ${
              isDarkPlate
                ? "border-[#273142] bg-[#0F141C]"
                : "border-[#CBD2DF] bg-[#E8ECF2]"
            }`}
          >
            {film ? (
              /* Audit #12: Tapping/clicking media preview surface plays/toggles inline demo clip, strictly separate from Case Study Link */
              <button
                type="button"
                data-preview-toggle="true"
                aria-pressed={pinned}
                onClick={toggleInlinePreview}
                className="relative block h-full w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0047FF]"
              >
                <ViewTransition name={`project-hero-${project.slug}`}>
                  <Image
                    src={previewShot.src}
                    alt=""
                    aria-hidden="true"
                    fill
                    priority={isWide}
                    sizes={
                      isWide
                        ? "(max-width: 768px) 94vw, 1100px"
                        : "(max-width: 768px) 94vw, 540px"
                    }
                    className={`swiss-image-hover ${
                      project.slug === "civora"
                        ? "object-contain p-3"
                        : "object-cover object-top"
                    }`}
                  />
                </ViewTransition>

                {isPreviewActive && (
                  <div className="pointer-events-none absolute inset-0 z-10 bg-[#0F141C] transition-opacity duration-200">
                    <CardFilmVideo
                      film={film}
                      objectFit={project.slug === "civora" ? "contain" : "cover"}
                    />
                  </div>
                )}

                <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 inline-flex items-center gap-1.5 rounded border border-[#273142] bg-[#0F141C]/90 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#F3F5F8] backdrop-blur-sm">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      isPreviewActive ? "bg-[#C8320F]" : "bg-[#7AA2FF]"
                    }`}
                  />
                  <span>
                    {isPreviewActive
                      ? "Playing inline · Click to stop"
                      : "Click / Tap to preview clip"}
                  </span>
                </span>

                <span
                  className={`pointer-events-none absolute right-2.5 top-2.5 z-20 inline-flex min-h-[34px] items-center gap-1.5 rounded border px-2.5 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] backdrop-blur-sm transition-colors ${
                    isPreviewActive
                      ? "border-[#0047FF] bg-[#0047FF] text-[#FFFFFF]"
                      : "border-[#273142] bg-[#0F141C]/88 text-[#F3F5F8]"
                  }`}
                >
                  {isPreviewActive ? (
                    <Pause className="h-2.5 w-2.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-2.5 w-2.5" aria-hidden="true" />
                  )}
                  <span>
                    {isPreviewActive
                      ? " Stop Preview"
                      : ` Preview · ${formatClipDuration(film.durationSec)}`}
                  </span>
                </span>
                <span className="sr-only">{` for ${project.name}`}</span>
              </button>
            ) : (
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
                    className={`swiss-image-hover ${
                      project.slug === "civora"
                        ? "object-contain p-3"
                        : "object-cover object-top"
                    }`}
                  />
                </ViewTransition>
              </Link>
            )}
          </div>
        )}

        <div className="p-6">
          <MaskedTextReveal trigger="inView" durationMs={320} yPx={6}>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
              <span
                className={
                  isDarkPlate
                    ? "font-semibold text-[#7AA2FF]"
                    : "font-semibold text-[#0035C5]"
                }
              >
                {`${project.index} // ${project.systemBadge}`}
              </span>
              <StatusBadge
                kind={project.statusKind}
                label={project.slug === "kish" ? "DEMO" : undefined}
                size="xs"
              />
            </div>
          </MaskedTextReveal>

          <h3
            className={`mt-3 font-display text-2xl font-bold tracking-tight transition-transform duration-200 ${
              !prefersReduced && isPreviewActive ? "translate-x-1" : ""
            }`}
          >
            <Link
              href={`/projects/${project.slug}`}
              className={`inline-flex items-center gap-2 transition-colors ${
                isDarkPlate
                  ? "text-[#F3F5F8] hover:text-[#7AA2FF]"
                  : "text-[#0F141C] hover:text-[#0035C5]"
              }`}
            >
              <span className="inline-block">
                <VariableText active={isPreviewActive} weightShift>
                  {project.name}
                </VariableText>
              </span>
              <ArrowRight
                aria-hidden="true"
                className={`h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 ${
                  isPreviewActive ? "translate-x-1" : ""
                } ${isDarkPlate ? "text-[#7AA2FF]" : "text-[#0047FF]"}`}
              />
            </Link>
          </h3>

          <MaskedTextReveal trigger="inView" delayMs={60} durationMs={320} yPx={6}>
            <p
              className={`mt-1 font-mono text-[11px] uppercase tracking-wider ${
                isDarkPlate ? "text-[#B3BDCC]" : "text-[#46505E]"
              }`}
            >
              {project.category} · {project.period}
            </p>
          </MaskedTextReveal>

          <p
            className={`mt-3 text-sm leading-relaxed ${
              isDarkPlate ? "text-[#F3F5F8]/90" : "text-[#0F141C]/90"
            }`}
          >
            {project.summary}
          </p>

          <div
            className={`mt-4 space-y-2 rounded border p-3.5 text-xs ${
              isDarkPlate
                ? "border-[#273142] bg-[#161D28] text-[#F3F5F8]"
                : "border-[#CBD2DF] bg-[#E8ECF2] text-[#0F141C]"
            }`}
          >
            <p>
              <span
                className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                  isDarkPlate ? "text-[#B3BDCC]" : "text-[#46505E]"
                }`}
              >
                Problem:{" "}
              </span>
              {project.problemLine}
            </p>
            <p>
              <span
                className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                  isDarkPlate ? "text-[#7AA2FF]" : "text-[#0035C5]"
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
                className={`rounded border px-2 py-0.5 font-mono text-[10px] ${
                  isDarkPlate
                    ? "border-[#273142] bg-[#161D28] text-[#F3F5F8]"
                    : "border-[#CBD2DF] bg-[#F3F5F8] text-[#0F141C]"
                }`}
              >
                {tech}
              </span>
            ))}
          </div>

          <ul
            className={`mt-4 space-y-1.5 text-xs ${
              isDarkPlate ? "text-[#B3BDCC]" : "text-[#46505E]"
            }`}
          >
            {project.highlights.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  className={`mt-1.5 h-1.5 w-1.5 shrink-0 ${
                    isDarkPlate ? "bg-[#7AA2FF]" : "bg-[#0047FF]"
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
            ? "border-[#273142] bg-[#161D28]"
            : "border-[#CBD2DF] bg-[#F3F5F8]"
        }`}
      >
        <p
          className={`mb-3 font-mono text-[11px] leading-relaxed ${
            isDarkPlate ? "text-[#B3BDCC]" : "text-[#46505E]"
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
    <article className="grid gap-4 border-b border-[#CBD2DF] py-5 transition-colors hover:bg-[#E8ECF2]/70 md:grid-cols-12 md:items-center md:px-3">
      <div className="md:col-span-5">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="font-semibold text-[#0035C5]">{project.index}</span>
          <span className="text-[#CBD2DF]">/</span>
          <span className="text-[#46505E]">{project.period}</span>
          <StatusBadge kind={project.statusKind} size="xs" />
        </div>
        <h3 className="mt-1.5 font-display text-lg font-semibold text-[#0F141C]">
          <Link
            href={`/projects/${project.slug}`}
            className="group group/rowlink inline-flex items-center gap-1.5 transition-colors hover:text-[#0035C5]"
          >
            <span className="inline-block">
              <VariableText weightShift>{project.name}</VariableText>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover/rowlink:translate-x-0.5 group-hover/rowlink:opacity-100"
            />
          </Link>
        </h3>
        <p className="mt-0.5 text-xs leading-relaxed text-[#46505E]">
          {project.summary}
        </p>
      </div>

      <div className="md:col-span-3">
        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-[#46505E]">
          {project.category}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded border border-[#CBD2DF] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[10px] text-[#0F141C]"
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
  const [groupFilter, setGroupFilter] = useState<
    "all" | "flagship" | "archive"
  >("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [techFilter, setTechFilter] = useState<string>("All");
  const [liveOnly, setLiveOnly] = useState(false);
  const [query, setQuery] = useState("");
  const prefersReduced = useSafeReducedMotion();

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
      if (categoryFilter !== "All" && p.category !== categoryFilter)
        return false;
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
      {/* Swiss Technical Monograph Filter Console */}
      <div className="swiss-surface-paper p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter by project tier"
          >
            {[
              { id: "all", label: `All (${projects.length})` },
              {
                id: "flagship",
                label: `Flagship (${flagshipProjects.length})`,
              },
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
                  className={`relative min-h-[40px] overflow-hidden rounded border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                    selected
                      ? "border-[#0F141C] bg-[#0F141C] text-[#F3F5F8]"
                      : "border-[#CBD2DF] bg-[#F3F5F8] text-[#0F141C] hover:border-[#0F141C]"
                  }`}
                >
                  <span className="relative z-10">{tab.label}</span>
                  {selected && (
                    <m.span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-[#0047FF]"
                      initial={false}
                      animate={{ opacity: 1 }}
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
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                liveOnly
                  ? "border-[#0047FF] bg-[#0047FF] font-semibold text-[#FFFFFF]"
                  : "border-[#CBD2DF] bg-[#F3F5F8] text-[#46505E] hover:border-[#0F141C] hover:text-[#0F141C]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  liveOnly ? "bg-[#FFFFFF]" : "bg-[#C8320F]"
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
              className="min-h-[40px] rounded border border-[#CBD2DF] bg-[#F3F5F8] px-3 font-mono text-xs text-[#0F141C] focus:border-[#0047FF] focus:outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Categories" : cat}
                </option>
              ))}
            </select>

            <div className="relative w-full sm:w-64">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#46505E]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search build or stack..."
                aria-label="Search projects"
                className="min-h-[40px] w-full rounded border border-[#CBD2DF] bg-[#F3F5F8] pl-9 pr-3 font-mono text-xs text-[#0F141C] placeholder:text-[#46505E] focus-visible:border-[#0047FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF]/35"
              />
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#CBD2DF] pt-3">
          <div className="flex flex-wrap gap-1.5">
            {TECH_FILTERS.map((tech) => (
              <button
                key={tech}
                type="button"
                aria-pressed={techFilter === tech}
                onClick={() => setTechFilter(tech)}
                className={`min-h-[34px] rounded border px-2.5 py-1 font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF] ${
                  techFilter === tech
                    ? "border-[#0047FF] bg-[#0047FF] font-semibold text-[#FFFFFF]"
                    : "border-[#CBD2DF] bg-[#F3F5F8] text-[#46505E] hover:border-[#0F141C] hover:text-[#0F141C]"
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
              className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0035C5] underline-offset-4 hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {!isDefaultView ? (
        filtered.length === 0 ? (
          <div className="swiss-surface-paper p-10 text-center">
            <p className="font-serif text-2xl italic text-[#0F141C]">
              No matching builds in the catalogue.
            </p>
            <p className="mt-2 font-mono text-xs text-[#46505E]">
              Adjust your search query or reset filters to inspect all 11 projects.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="swiss-btn-primary mt-4 rounded border border-[#0047FF] bg-[#0047FF] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]"
            >
              Show All 11 Builds
            </button>
          </div>
        ) : (
          <div
            key={`filtered-${filtered.map((p) => p.slug).join("-")}`}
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
                  className="group swiss-surface-paper flex flex-col justify-between p-6 transition-colors hover:border-[#0047FF]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="font-semibold text-[#0035C5]">
                        {project.index} · {project.period}
                      </span>
                      <StatusBadge kind={project.statusKind} size="xs" />
                    </div>
                    <h3 className="mt-2.5 font-display text-xl font-bold text-[#0F141C]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0035C5]"
                      >
                        <span className="inline-block">{project.name}</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                        />
                      </Link>
                    </h3>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#46505E]">
                      {project.category}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#46505E]">
                      {project.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.stack.map((t) => (
                        <span
                          key={t}
                          className="rounded border border-[#CBD2DF] bg-[#E8ECF2] px-2 py-0.5 font-mono text-[10px] text-[#0F141C]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 border-t border-[#CBD2DF] pt-4">
                    <CardActionHierarchy project={project} variant="compact" />
                  </div>
                </article>
              )
            )}
          </div>
        )
      ) : (
        <div className="space-y-14">
          {/* Flagship Exhibition Grid 01-05 */}
          <section aria-labelledby="flagship-exhibition-heading">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-[#CBD2DF] pb-3">
              <SectionHeadingReveal
                eyebrow="EXHIBITION // 01 — 05"
                headingId="flagship-exhibition-heading"
                showRule
                titleClassName="mt-1 font-display text-2xl font-bold text-[#0F141C] sm:text-3xl"
                title={
                  <>
                    Flagship{" "}
                    <span className="font-serif font-normal italic swiss-italic-buffer">
                      Systems
                    </span>{" "}
                    &amp; Products
                  </>
                }
              />
              <p className="font-mono text-[11px] text-[#46505E]">
                Graphite plates denote visual UI &amp; mobile exhibition builds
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
            <div className="mb-2 flex flex-wrap items-end justify-between gap-3 border-b border-[#0F141C] pb-3">
              <SectionHeadingReveal
                eyebrow="LEDGER // 06 — 11"
                headingId="archive-ledger-heading"
                showRule
                titleClassName="mt-1 font-display text-2xl font-bold text-[#0F141C] sm:text-3xl"
                title={
                  <>
                    Engineering{" "}
                    <span className="font-serif font-normal italic swiss-italic-buffer">
                      Archive
                    </span>
                  </>
                }
              />
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#46505E]">
                Experiments, Prototypes &amp; Earlier Builds
              </p>
            </div>

            <div>
              {archiveProjects.map((project) => (
                <div key={project.slug}>
                  <ArchiveLedgerRow project={project} />
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
