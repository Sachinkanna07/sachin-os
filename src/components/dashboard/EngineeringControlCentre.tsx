"use client";

import { useState } from "react";
import { Cpu, Layers } from "lucide-react";
import { flagshipProjects } from "@/data/projects";
import { ArchitectureDiagram } from "@/components/visualizations/ArchitectureDiagram";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { ProjectActionBar } from "@/components/projects/ProjectActionBar";

export function EngineeringControlCentre() {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    flagshipProjects[0].slug
  );

  const active =
    flagshipProjects.find((p) => p.slug === selectedSlug) ??
    flagshipProjects[0];

  return (
    <section
      aria-labelledby="control-centre-heading"
      className="mx-auto max-w-6xl px-4 sm:px-6"
    >
      <div className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-4 border-b border-[#141413] pb-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C93818]">
              ENGINEERING CONTROL CENTRE · SYSTEM INDEX
            </p>
            <h2
              id="control-centre-heading"
              className="mt-1.5 font-sans text-2xl font-bold text-[#141413] sm:text-3xl"
            >
              Interactive Systems{" "}
              <span className="font-serif font-normal italic">Explorer</span>
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm text-[#5E5C57]">
              Select a flagship system to inspect its purpose, stack, clickable
              SVG architecture, and verified repository links. Status badges are
              descriptive build labels, not live telemetry.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-2.5 lg:col-span-4">
            {flagshipProjects.map((item) => {
              const isSelected = item.slug === active.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setSelectedSlug(item.slug)}
                  className={`w-full rounded-sm border p-4 text-left transition-colors ${
                    isSelected
                      ? "border-[#141413] bg-[#141413] text-[#FAF8F4]"
                      : "border-[#DAD6CC] bg-[#F6F3EC] text-[#141413] hover:border-[#141413]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                    <span className={isSelected ? "text-[#C8F135]" : "text-[#C93818]"}>
                      {item.index} · {item.systemBadge}
                    </span>
                    <StatusBadge kind={item.statusKind} size="xs" />
                  </div>
                  <div className="mt-1.5 font-sans text-lg font-bold">
                    {item.name}
                  </div>
                  <div
                    className={`mt-0.5 font-mono text-[11px] ${
                      isSelected ? "text-[#C9C6BE]" : "text-[#5E5C57]"
                    }`}
                  >
                    {item.statusLabel}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="min-w-0 space-y-5 rounded-sm border border-[#DAD6CC] bg-[#F6F3EC] p-5 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DAD6CC] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="font-semibold text-[#C93818]">
                    SYSTEM {active.index}
                  </span>
                  <span className="text-[#DAD6CC]">/</span>
                  <span className="text-[#5E5C57]">{active.category}</span>
                </div>
                <h3 className="mt-1 font-serif text-3xl font-normal text-[#141413]">
                  {active.name}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-[#5E5C57]">
                  {active.statusLabel}
                </p>
              </div>
              <StatusBadge kind={active.statusKind} size="sm" />
            </div>

            <p className="text-sm leading-relaxed text-[#141413]/85">
              {active.summary}
            </p>

            <div className="grid gap-3 rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-4 text-xs sm:grid-cols-2">
              <div>
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#5E5C57]">
                  Problem
                </span>
                <p className="mt-1 leading-relaxed text-[#141413]/90">
                  {active.problemLine}
                </p>
              </div>
              <div className="border-t border-[#DAD6CC] pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C93818]">
                  What Was Built
                </span>
                <p className="mt-1 leading-relaxed text-[#141413]/90">
                  {active.builtLine}
                </p>
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5E5C57]">
                <Layers className="h-3.5 w-3.5 text-[#C93818]" />
                <span>Technology Stack</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {active.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] px-2.5 py-1 font-mono text-xs text-[#141413]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5E5C57]">
                <Cpu className="h-3.5 w-3.5 text-[#C93818]" />
                <span>Implemented Capabilities</span>
              </div>
              <ul className="space-y-1.5 text-sm text-[#141413]/85">
                {active.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E84A27]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <ArchitectureDiagram
              key={active.slug}
              title={`${active.name} Pipeline & Component Graph`}
              nodes={active.caseStudy.architectureNodes}
              edges={active.caseStudy.architectureEdges}
              dataFlow={active.caseStudy.dataFlow}
            />

            <div className="rounded-sm border border-[#DAD6CC] bg-[#EFECE3] px-3.5 py-2.5 text-xs text-[#5E5C57]">
              <span className="font-mono font-semibold text-[#141413]">
                Scope note:{" "}
              </span>
              {active.caveat}
            </div>

            <ProjectActionBar
              project={active}
              variant="showcase"
              labUseHashOnSystems
              className="pt-1"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
