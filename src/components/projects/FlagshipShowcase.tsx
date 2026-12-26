"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { flagshipProjects, type TechnicalDepth } from "@/data/projects";
import { ArchitectureDiagram } from "@/components/visualizations/ArchitectureDiagram";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { ProjectActionBar } from "@/components/projects/ProjectActionBar";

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
      <section
        id="flagship-index"
        aria-labelledby="flagship-index-heading"
        className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8"
      >
        <div className="rounded border border-[#CBD2DF] bg-[#FFFFFF] p-5 sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#CBD2DF] pb-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
                FLAGSHIP SYSTEMS INDEX · 01 — 05
              </p>
              <h2
                id="flagship-index-heading"
                className="mt-1 font-display text-2xl font-bold text-[#0F141C] sm:text-3xl"
              >
                Core Engineering{" "}
                <span className="swiss-italic-buffer font-serif font-normal italic text-[#0035C5]">
                  Systems
                </span>
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#0035C5] hover:underline"
            >
              <span>Browse All 11 Projects</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-2 divide-y divide-[#CBD2DF]">
            {flagshipProjects.map((project) => {
              const isSelected = project.slug === active.slug;
              return (
                <div
                  key={project.slug}
                  className={`flex flex-col justify-between gap-3 py-3.5 transition-colors sm:flex-row sm:items-center ${
                    isSelected ? "rounded bg-[#E8ECF2] px-3" : "px-1"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedSlug(project.slug)}
                    className="flex flex-1 flex-col text-left sm:flex-row sm:items-center sm:gap-5"
                  >
                    <span className="font-mono text-xs font-semibold text-[#0035C5]">
                      {project.index}
                    </span>
                    <span className="font-display text-lg font-bold text-[#0F141C]">
                      {project.name}
                    </span>
                    <span className="font-mono text-xs text-[#46505E]">
                      {project.category}
                    </span>
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge
                      kind={project.statusKind}
                      label={project.slug === "kish" ? "DEMO" : undefined}
                      size="xs"
                    />
                    <span className="rounded border border-[#CBD2DF] bg-[#F3F5F8] px-2 py-0.5 font-mono text-[10px] text-[#46505E]">
                      {project.stack.slice(0, 3).join(" · ")}
                    </span>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#0F141C] hover:text-[#0035C5]"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="featured-showcase-heading"
        className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8"
      >
        <div className="rounded border border-[#CBD2DF] bg-[#FFFFFF] p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-4 border-b border-[#CBD2DF] pb-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
                FEATURED PROJECT SHOWCASE · SYSTEM {active.index}
              </p>
              <h2
                id="featured-showcase-heading"
                className="mt-1 font-display text-2xl font-bold text-[#0F141C] sm:text-3xl"
              >
                {active.name} —{" "}
                <span className="swiss-italic-buffer font-serif font-normal italic text-[#0035C5]">
                  Architecture &amp; Depth
                </span>
              </h2>
            </div>

            <div
              role="group"
              aria-label="Explanation technical depth"
              className="inline-flex rounded border border-[#CBD2DF] bg-[#E8ECF2] p-0.5"
            >
              {DEPTH_LABELS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDepth(item.id)}
                  className={`rounded px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                    depth === item.id
                      ? "bg-[#0047FF] text-[#FFFFFF]"
                      : "text-[#46505E] hover:text-[#0F141C]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-5">
              <div className="flex flex-wrap gap-2">
                {flagshipProjects.map((p) => (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => setSelectedSlug(p.slug)}
                    className={`rounded border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                      p.slug === active.slug
                        ? "border-[#0047FF] bg-[#0047FF] text-[#FFFFFF]"
                        : "border-[#CBD2DF] bg-[#F3F5F8] text-[#46505E] hover:border-[#0F141C] hover:text-[#0F141C]"
                    }`}
                  >
                    {p.index} {p.name}
                  </button>
                ))}
              </div>

              <div className="rounded border border-[#CBD2DF] bg-[#E8ECF2] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="font-semibold text-[#0035C5]">
                    {active.systemBadge}
                  </span>
                  <StatusBadge
                    kind={active.statusKind}
                    label={active.slug === "kish" ? "DEMO" : undefined}
                    size="xs"
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#0F141C]">
                  {active.depthDescriptions[depth]}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#46505E]">
                  Verified Capabilities
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-[#0F141C]">
                  {active.highlights.slice(0, 4).map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#0047FF]"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded border border-[#CBD2DF] bg-[#F3F5F8] px-3.5 py-2.5 text-[11px] text-[#46505E]">
                <strong className="font-mono text-[#0F141C]">Scope: </strong>
                {active.caveat}
              </div>

              <ProjectActionBar project={active} variant="showcase" />
            </div>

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
