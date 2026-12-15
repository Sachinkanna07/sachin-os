"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  FlaskConical,
  FolderGit2,
} from "lucide-react";
import {
  flagshipProjects,
  type TechnicalDepth,
} from "@/data/projects";
import { ArchitectureDiagram } from "@/components/visualizations/ArchitectureDiagram";

const DEPTH_LABELS: { id: TechnicalDepth; label: string }[] = [
  { id: "brief", label: "Brief Overview" },
  { id: "systems", label: "Systems Design" },
  { id: "deep", label: "Deep Internals" },
];

export function FlagshipShowcase() {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    flagshipProjects[0].slug
  );
  const [depth, setDepth] = useState<TechnicalDepth>("systems");

  const active =
    flagshipProjects.find((p) => p.slug === selectedSlug) ??
    flagshipProjects[0];

  return (
    <div className="space-y-12">
      {/* Section 2: Five-Flagship Systems Index */}
      <section
        id="flagship-index"
        aria-labelledby="flagship-index-heading"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="rounded-2xl border border-[#263449] bg-[#0E1625]/90 p-5 sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#263449] pb-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
                FLAGSHIP SYSTEMS INDEX · 01 — 05
              </p>
              <h2
                id="flagship-index-heading"
                className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
              >
                Core Engineering Systems
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
            >
              <span>Browse All 11 Projects</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 divide-y divide-[#263449]">
            {flagshipProjects.map((project) => {
              const isSelected = project.slug === active.slug;
              return (
                <div
                  key={project.slug}
                  className={`flex flex-col justify-between gap-3 py-3.5 transition-colors sm:flex-row sm:items-center ${
                    isSelected ? "bg-[#121D2E]/60 px-3 rounded-lg" : "px-1"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedSlug(project.slug)}
                    className="flex flex-1 flex-col text-left sm:flex-row sm:items-center sm:gap-5"
                  >
                    <span className="font-mono text-xs font-semibold text-[#67E8F9]">
                      {project.index}
                    </span>
                    <span className="font-display text-lg font-bold text-[#F8FAFC]">
                      {project.name}
                    </span>
                    <span className="text-xs text-[#9AA9BD]">
                      {project.category}
                    </span>
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded border border-[#263449] bg-[#080D18] px-2 py-0.5 font-mono text-[10px] text-[#9AA9BD]">
                      {project.stack.slice(0, 3).join(" · ")}
                    </span>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Featured Project Interactive Showcase */}
      <section
        aria-labelledby="featured-showcase-heading"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="rounded-2xl border border-[#263449] bg-[#121D2E]/90 p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-4 border-b border-[#263449] pb-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
                FEATURED PROJECT SHOWCASE · SYSTEM {active.index}
              </p>
              <h2
                id="featured-showcase-heading"
                className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
              >
                {active.name} — Architecture &amp; Engineering Depth
              </h2>
            </div>

            {/* 3-Level Technical Depth Switcher */}
            <div
              role="group"
              aria-label="Explanation technical depth"
              className="inline-flex rounded-lg border border-[#263449] bg-[#080D18] p-1"
            >
              {DEPTH_LABELS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDepth(item.id)}
                  className={`rounded-md px-3 py-1.5 font-mono text-[11px] transition-colors ${
                    depth === item.id
                      ? "bg-[#121D2E] text-[#67E8F9]"
                      : "text-[#9AA9BD] hover:text-[#F8FAFC]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* Left project selector pills + depth narrative */}
            <div className="min-w-0 space-y-5 lg:col-span-5">
              <div className="flex flex-wrap gap-2">
                {flagshipProjects.map((p) => (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => setSelectedSlug(p.slug)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                      p.slug === active.slug
                        ? "border-[#67E8F9] bg-[#0E1625] text-[#67E8F9]"
                        : "border-[#263449] bg-[#080D18] text-[#9AA9BD] hover:text-[#F8FAFC]"
                    }`}
                  >
                    {p.index} {p.name}
                  </button>
                ))}
              </div>

              <div className="rounded-xl border border-[#263449] bg-[#080D18]/85 p-4">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-[#67E8F9]">{active.systemBadge}</span>
                  <span className="text-[#A78BFA]">{active.statusLabel}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                  {active.depthDescriptions[depth]}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#9AA9BD]">
                  Verified Capabilities
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-[#CBD5E1]">
                  {active.highlights.slice(0, 4).map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#67E8F9]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-[#263449] bg-[#0E1625] px-3.5 py-2.5 text-[11px] text-[#9AA9BD]">
                <strong className="font-mono text-[#F8FAFC]">Scope: </strong>
                {active.caveat}
              </div>

              <div className="flex flex-wrap gap-2.5">
                <Link
                  href={`/projects/${active.slug}`}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#67E8F9] px-4 py-2 text-xs font-semibold text-[#080D18] hover:bg-[#a5f3fc]"
                >
                  <span>Full Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                {active.labAnchor && (
                  <Link
                    href={active.labAnchor}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#A78BFA]/50 bg-[#A78BFA]/15 px-3.5 py-2 text-xs font-semibold text-[#EDE9FE] hover:bg-[#A78BFA]/25"
                  >
                    <FlaskConical className="h-3.5 w-3.5 text-[#A78BFA]" />
                    <span>{active.labLabel ?? "Interactive Lab"}</span>
                  </Link>
                )}

                <a
                  href={active.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#080D18] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#67E8F9]/60"
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>

                {active.demoUrl && (
                  <a
                    href={active.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#080D18] px-3.5 py-2 text-xs font-medium text-[#67E8F9] hover:border-[#67E8F9]/60"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Demo</span>
                  </a>
                )}
              </div>
            </div>

            {/* Right: Interactive SVG Architecture Diagram */}
            <div className="min-w-0 lg:col-span-7">
              <ArchitectureDiagram
                key={active.slug}
                title={`${active.name} Pipeline & Component Graph`}
                nodes={active.caseStudy.architectureNodes}
                edges={active.caseStudy.architectureEdges}
                dataFlow={active.caseStudy.dataFlow}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
