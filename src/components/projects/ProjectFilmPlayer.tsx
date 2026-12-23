"use client";

import Image from "next/image";
import { ViewTransition, useEffect, useId, useState } from "react";
import {
  Play,
  FileText,
  Film,
  ChevronDown,
  ChevronUp,
  Info,
  RotateCcw,
} from "lucide-react";
import type { ProjectFilm } from "@/data/films";

export interface ProjectFilmPlayerProps {
  film: ProjectFilm;
  theme?: "dark" | "paper";
  className?: string;
}

function formatDuration(seconds: number): string {
  const rounded = Math.max(0, Math.round(seconds));
  const mins = Math.floor(rounded / 60);
  const secs = rounded % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function ProjectFilmPlayer({
  film,
  theme = "paper",
  className = "",
}: ProjectFilmPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [activeCueIndex, setActiveCueIndex] = useState<number | null>(null);
  const transcriptId = useId();
  const isDark = theme === "dark";

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      const reduced = mq.matches;
      setPrefersReduced(reduced);
      if (reduced) {
        setShowTranscript(true);
      }
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const containerClasses = isDark
    ? "border-[#141413] bg-[#141413] text-[#FAF8F4]"
    : "border-[#DAD6CC] bg-[#FAF8F4] text-[#141413]";

  const borderSubtle = isDark ? "border-[#2E2D2A]" : "border-[#DAD6CC]";
  const mutedText = isDark ? "text-[#B5B2AA]" : "text-[#5E5C57]";
  const accentEyebrow = isDark ? "text-[#C8F135]" : "text-[#A82E12]";

  const badgeClasses = isDark
    ? "border-[#C8F135]/40 bg-[#C8F135]/10 text-[#C8F135]"
    : "border-[#141413]/20 bg-[#EFECE3] text-[#141413]";

  const surfaceInset = isDark
    ? "border-[#2E2D2A] bg-[#1B1A18]"
    : "border-[#DAD6CC] bg-[#EFECE3]";

  const toggleBtnClasses = isDark
    ? "border-[#2E2D2A] bg-[#1E1D1B] text-[#FAF8F4] hover:border-[#C8F135]/60 hover:text-[#C8F135] focus-visible:outline-[#C8F135]"
    : "border-[#141413]/20 bg-[#EFECE3] text-[#141413] hover:border-[#141413] hover:bg-[#141413] hover:text-[#FAF8F4] focus-visible:outline-[#A82E12]";

  const handleTimeUpdate = (currentTime: number) => {
    const idx = film.captions.findIndex(
      (cue) => currentTime >= cue.startSec && currentTime < cue.endSec
    );
    setActiveCueIndex(idx >= 0 ? idx : null);
  };

  return (
    <section
      aria-labelledby={`${transcriptId}-heading`}
      className={`overflow-hidden rounded-sm border ${containerClasses} ${className}`.trim()}
    >
      {/* Editorial Top Strip */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 sm:px-6 ${borderSubtle}`}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${accentEyebrow}`}
          >
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            <span id={`${transcriptId}-heading`}>
              Demonstration Film &middot; {formatDuration(film.durationSec)}
            </span>
          </span>
          <span
            className={`inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${badgeClasses}`}
          >
            {film.sourceBadge}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowTranscript((prev) => !prev)}
          aria-expanded={showTranscript}
          aria-controls={transcriptId}
          className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${toggleBtnClasses}`}
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Transcript &amp; Storyboard</span>
          {showTranscript ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Main 16:9 Stage (0 KB video fetched before Play!) */}
      <div className="p-4 sm:p-6">
        <div
          className={`relative aspect-video w-full overflow-hidden rounded-sm border ${borderSubtle} bg-[#141413]`}
        >
          {isPlaying ? (
            <video
              controls
              autoPlay
              muted
              playsInline
              preload="auto"
              poster={film.posterSrc}
              aria-label={`${film.title} — ${film.sourceBadge}`}
              onTimeUpdate={(e) => handleTimeUpdate(e.currentTarget.currentTime)}
              onEnded={() => setActiveCueIndex(null)}
              className="h-full w-full bg-[#141413] object-contain"
            >
              <source src={film.videoSrc} type="video/webm" />
              <track
                kind="captions"
                src={film.captionsSrc}
                srcLang="en"
                label="English captions"
                default
              />
              Your browser does not support WebM video playback. Use the
              Transcript &amp; Storyboard view below to read every timestamped
              step.
            </video>
          ) : (
            <div className="group relative h-full w-full">
              <ViewTransition name={`project-hero-${film.slug}`}>
                <Image
                  src={film.posterSrc}
                  alt={film.posterAlt}
                  fill
                  sizes="(max-width: 640px) 94vw, (max-width: 1024px) 92vw, 920px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  priority={false}
                />
              </ViewTransition>

              {/* Bottom scrim preserving artwork highlights while keeping captions crisp */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141413]/65 via-transparent to-transparent"
              />

              {/* Top-right metadata strip */}
              <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-2 sm:right-4 sm:top-4">
                <span className="rounded-sm border border-[#FAF8F4]/25 bg-[#141413]/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FAF8F4] backdrop-blur-sm">
                  Silent WebM &middot; Captions Included
                </span>
                <span className="rounded-sm border border-[#FAF8F4]/25 bg-[#141413]/80 px-2 py-1 font-mono text-[10px] tabular-nums text-[#C8F135] backdrop-blur-sm">
                  {formatDuration(film.durationSec)}
                </span>
              </div>

              {/* Centered accessible click-to-play trigger */}
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label={`Play Film · ${formatDuration(film.durationSec)} — ${film.title} (${film.sourceBadge}). Loads ${film.fileSizeLabel} WebM video on demand.`}
                className="absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#C8F135]"
              >
                <span className="inline-flex items-center gap-3 rounded-sm border border-[#C8F135] bg-[#141413]/92 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] shadow-lg transition-all duration-200 group-hover:bg-[#C8F135] group-hover:text-[#141413]">
                  <Play
                    className="h-4 w-4 fill-current"
                    aria-hidden="true"
                  />
                  <span>Play Film &middot; {formatDuration(film.durationSec)}</span>
                </span>
              </button>

              {/* Bottom caption preview */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 px-4 pb-3.5 sm:px-5 sm:pb-4">
                <div className="max-w-xl">
                  <p className="font-serif text-lg leading-snug text-[#FAF8F4] sm:text-xl">
                    {film.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#FAF8F4]/75">
                    Click to load &amp; play ({film.fileSizeLabel} &middot; 0 KB
                    fetched on page load)
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Honest Source Disclosure Row */}
        <div
          className={`mt-4 flex flex-wrap items-start justify-between gap-3 rounded-sm border px-4 py-3 text-xs ${surfaceInset}`}
        >
          <div className="flex items-start gap-2.5">
            <Info
              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${accentEyebrow}`}
              aria-hidden="true"
            />
            <div className="space-y-0.5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                Source Environment: {film.sourceEnvironment}
              </p>
              <p className={`leading-relaxed ${mutedText}`}>
                {film.disclosureNote}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-center">
            {isPlaying && (
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveCueIndex(null);
                }}
                className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] underline underline-offset-4 transition-colors ${
                  isDark
                    ? "text-[#C8F135] hover:text-[#FAF8F4]"
                    : "text-[#A82E12] hover:text-[#141413]"
                }`}
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Unload Video</span>
              </button>
            )}
            <a
              href={film.captionsSrc}
              target="_blank"
              rel="noopener noreferrer"
              className={`font-mono text-[10px] uppercase tracking-[0.12em] underline underline-offset-4 transition-colors ${mutedText} ${
                isDark ? "hover:text-[#FAF8F4]" : "hover:text-[#141413]"
              }`}
            >
              WebVTT (.vtt)
            </a>
          </div>
        </div>

        {prefersReduced && (
          <p
            className={`mt-3 font-mono text-[11px] leading-relaxed ${accentEyebrow}`}
          >
            Reduced-motion preference detected — Transcript &amp; Storyboard
            view is expanded automatically below. Video playback remains manual.
          </p>
        )}

        {/* Transcript & Storyboard View */}
        {showTranscript && (
          <div
            id={transcriptId}
            className={`mt-4 overflow-hidden rounded-sm border ${borderSubtle}`}
          >
            <div
              className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 ${surfaceInset} ${borderSubtle}`}
            >
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
                Timestamped Transcript &amp; Storyboard ({film.captions.length}{" "}
                Steps)
              </span>
              <span className={`font-mono text-[10px] ${mutedText}`}>
                Synced with {film.captionsSrc.split("/").pop()}
              </span>
            </div>

            <ol className={`divide-y ${isDark ? "divide-[#2E2D2A]" : "divide-[#DAD6CC]"}`}>
              {film.captions.map((cue, index) => {
                const isActive = activeCueIndex === index;
                return (
                  <li
                    key={`${cue.startTime}-${cue.endTime}`}
                    className={`grid gap-2 px-4 py-3 text-xs transition-colors sm:grid-cols-[120px_180px_1fr] sm:items-baseline sm:gap-4 ${
                      isActive
                        ? isDark
                          ? "bg-[#C8F135]/10"
                          : "bg-[#E84A27]/8"
                        : isDark
                          ? "bg-[#181716]"
                          : "bg-[#FAF8F4]"
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] font-semibold tabular-nums ${
                        isActive ? accentEyebrow : mutedText
                      }`}
                    >
                      {cue.startTime} &rarr; {cue.endTime}
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
                      {cue.stage}
                    </span>
                    <p
                      className={`leading-relaxed ${
                        isDark ? "text-[#E6E3DC]" : "text-[#141413]/90"
                      }`}
                    >
                      {cue.text}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
