"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  flagshipProjects,
  type TechnicalDepth,
} from "@/data/projects";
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
      {/* Section: Five-Flagship Systems Index */}
      <section
        id="flagship-index"
        aria-labelledby="flagship-index-heading"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-5 sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DAD6CC] pb-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A82E12]">
                FLAGSHIP SYSTEMS INDEX · 01 — 05
              </p>
              <h2
                id="flagship-index-heading"
                className="mt-1 font-sans text-2xl font-bold text-[#141413] sm:text-3xl"
              >
                Core Engineering{" "}
                <span className="font-serif font-normal italic">Systems</span>
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 font-mono text-xs font-medium uppercase tracking-wider text-[#A82E12] hover:underline"
            >
              <span>Browse All 11 Projects</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-2 divide-y divide-[#DAD6CC]">
            {flagshipProjects.map((project) => {
              const isSelected = project.slug === active.slug;
              return (
                <div
                  key={project.slug}
                  className={`flex flex-col justify-between gap-3 py-3.5 transition-colors sm:flex-row sm:items-center ${
                    isSelected ? "bg-[#EFECE3] px-3" : "px-1"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedSlug(project.slug)}
                    className="flex flex-1 flex-col text-left sm:flex-row sm:items-center sm:gap-5"
                  >
                    <span className="font-mono text-xs font-semibold text-[#A82E12]">
                      {project.index}
                    </span>
                    <span className="font-sans text-lg font-bold text-[#141413]">
                      {project.name}
                    </span>
                    <span className="font-mono text-xs text-[#5E5C57]">
                      {project.category}
                    </span>
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge
                      kind={project.statusKind}
                      label={project.slug === "kish" ? "DEMO" : undefined}
                      size="xs"
                    />
                    <span className="rounded-sm border border-[#DAD6CC] bg-[#F6F3EC] px-2 py-0.5 font-mono text-[10px] text-[#5E5C57]">
                      {project.stack.slice(0, 3).join(" · ")}
                    </span>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#141413] hover:text-[#A82E12]"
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

      {/* Section: Featured Project Interactive Showcase */}
      <section
        aria-labelledby="featured-showcase-heading"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-4 border-b border-[#DAD6CC] pb-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A82E12]">
                FEATURED PROJECT SHOWCASE · SYSTEM {active.index}
              </p>
              <h2
                id="featured-showcase-heading"
                className="mt-1 font-sans text-2xl font-bold text-[#141413] sm:text-3xl"
              >
                {active.name} —{" "}
                <span className="font-serif font-normal italic">
                  Architecture &amp; Depth
                </span>
              </h2>
            </div>

            {/* 3-Level Technical Depth Switcher */}
            <div
              role="group"
              aria-label="Explanation technical depth"
              className="inline-flex rounded-sm border border-[#DAD6CC] bg-[#EFECE3] p-0.5"
            >
              {DEPTH_LABELS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDepth(item.id)}
                  className={`rounded-sm px-3 py-1.5 font-mono text-[11px] transition-colors ${
                    depth === item.id
                      ? "bg-[#141413] text-[#FAF8F4]"
                      : "text-[#5E5C57] hover:text-[#141413]"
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
                    className={`rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors ${
                      p.slug === active.slug
                        ? "border-[#141413] bg-[#141413] text-[#FAF8F4]"
                        : "border-[#DAD6CC] bg-[#F6F3EC] text-[#5E5C57] hover:border-[#141413] hover:text-[#141413]"
                    }`}
                  >
                    {p.index} {p.name}
                  </button>
                ))}
              </div>

              <div className="rounded-sm border border-[#DAD6CC] bg-[#EFECE3] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="font-semibold text-[#A82E12]">
                    {active.systemBadge}
                  </span>
                  <StatusBadge
                    kind={active.statusKind}
                    label={active.slug === "kish" ? "DEMO" : undefined}
                    size="xs"
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#141413]/90">
                  {active.depthDescriptions[depth]}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5E5C57]">
                  Verified Capabilities
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-[#141413]/85">
                  {active.highlights.slice(0, 4).map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#E84A27]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-sm border border-[#DAD6CC] bg-[#F6F3EC] px-3.5 py-2.5 text-[11px] text-[#5E5C57]">
                <strong className="font-mono text-[#141413]">Scope: </strong>
                {active.caveat}
              </div>

              <ProjectActionBar project={active} variant="showcase" />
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
