"use client";

import Image from "next/image";
import { ViewTransition, useId, useState } from "react";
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
import { useSafeReducedMotion } from "@/components/motion/MotionPrimitives";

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
  const [transcriptOverride, setTranscriptOverride] = useState<boolean | null>(
    null
  );
  const [activeCueIndex, setActiveCueIndex] = useState<number | null>(null);
  const prefersReduced = useSafeReducedMotion();
  const showTranscript = transcriptOverride ?? prefersReduced;
  const transcriptId = useId();
  const isDark = theme === "dark";

  const containerClasses = isDark
    ? "border-[#273142] bg-[#0F141C] text-[#F3F5F8]"
    : "border-[#CBD2DF] bg-[#FFFFFF] text-[#0F141C]";

  const borderSubtle = isDark ? "border-[#273142]" : "border-[#CBD2DF]";
  const mutedText = isDark ? "text-[#B3BDCC]" : "text-[#46505E]";
  const accentEyebrow = isDark ? "text-[#7AA2FF]" : "text-[#0035C5]";

  const badgeClasses = isDark
    ? "border-[#7AA2FF]/40 bg-[#161D28] text-[#7AA2FF]"
    : "border-[#CBD2DF] bg-[#E8ECF2] text-[#0F141C]";

  const surfaceInset = isDark
    ? "border-[#273142] bg-[#161D28]"
    : "border-[#CBD2DF] bg-[#E8ECF2]";

  const toggleBtnClasses = isDark
    ? "border-[#273142] bg-[#161D28] text-[#F3F5F8] hover:border-[#7AA2FF] hover:text-[#7AA2FF] focus-visible:outline-[#7AA2FF]"
    : "border-[#CBD2DF] bg-[#E8ECF2] text-[#0F141C] hover:border-[#0F141C] hover:bg-[#0F141C] hover:text-[#F3F5F8] focus-visible:outline-[#0047FF]";

  const handleTimeUpdate = (currentTime: number) => {
    const idx = film.captions.findIndex(
      (cue) => currentTime >= cue.startSec && currentTime < cue.endSec
    );
    setActiveCueIndex(idx >= 0 ? idx : null);
  };

  return (
    <section
      aria-labelledby={`${transcriptId}-heading`}
      className={`overflow-hidden rounded border ${containerClasses} ${className}`.trim()}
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
            className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${badgeClasses}`}
          >
            {film.sourceBadge}
          </span>
        </div>

        <button
          type="button"
          onClick={() =>
            setTranscriptOverride((prev) => !(prev ?? prefersReduced))
          }
          aria-expanded={showTranscript}
          aria-controls={transcriptId}
          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded border px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${toggleBtnClasses}`}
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
          className={`relative aspect-video w-full overflow-hidden rounded border ${borderSubtle} bg-[#0F141C]`}
        >
          {isPlaying ? (
            <video
              controls
              autoPlay
              muted
              playsInline
              preload="none"
              poster={film.posterSrc}
              aria-label={`${film.title} — ${film.sourceBadge}`}
              onTimeUpdate={(e) => handleTimeUpdate(e.currentTarget.currentTime)}
              onEnded={() => setActiveCueIndex(null)}
              className="h-full w-full bg-[#0F141C] object-contain"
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
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F141C]/80 via-[#0F141C]/15 to-transparent"
              />

              {/* Top-right metadata strip */}
              <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-2 sm:right-4 sm:top-4">
                <span className="rounded border border-[#273142] bg-[#0F141C]/90 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F3F5F8] backdrop-blur-sm">
                  Silent WebM &middot; Captions Included
                </span>
                <span className="rounded border border-[#273142] bg-[#0F141C]/90 px-2 py-1 font-mono text-[10px] tabular-nums text-[#7AA2FF] backdrop-blur-sm">
                  {formatDuration(film.durationSec)}
                </span>
              </div>

              {/* Centered accessible click-to-play trigger */}
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label={`Play Film · ${formatDuration(film.durationSec)} — ${film.title} (${film.sourceBadge}). Loads ${film.fileSizeLabel} WebM video on demand.`}
                className="absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#0047FF]"
              >
                <span className="inline-flex items-center gap-3 rounded border border-[#0047FF] bg-[#0047FF] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors duration-150 group-hover:border-[#F3F5F8] group-hover:bg-[#0F141C]">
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
                  <p className="font-display text-lg font-bold leading-snug text-[#F3F5F8] sm:text-xl">
                    {film.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#B3BDCC]">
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
          className={`mt-4 flex flex-wrap items-start justify-between gap-3 rounded border px-4 py-3 text-xs ${surfaceInset}`}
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
                    ? "text-[#7AA2FF] hover:text-[#F3F5F8]"
                    : "text-[#0035C5] hover:text-[#0F141C]"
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
                isDark ? "hover:text-[#F3F5F8]" : "hover:text-[#0F141C]"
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
            className={`mt-4 overflow-hidden rounded border ${borderSubtle}`}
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

            <ol className={`divide-y ${isDark ? "divide-[#273142]" : "divide-[#CBD2DF]"}`}>
              {film.captions.map((cue, index) => {
                const isActive = activeCueIndex === index;
                return (
                  <li
                    key={`${cue.startTime}-${cue.endTime}`}
                    className={`grid gap-2 px-4 py-3 text-xs transition-colors sm:grid-cols-[120px_180px_1fr] sm:items-baseline sm:gap-4 ${
                      isActive
                        ? isDark
                          ? "bg-[#0047FF]/20"
                          : "bg-[#0047FF]/10"
                        : isDark
                          ? "bg-[#161D28]"
                          : "bg-[#FFFFFF]"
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
                        isDark ? "text-[#F3F5F8]" : "text-[#0F141C]"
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
