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
      <div className="rounded-2xl border border-[#263449] bg-[#121D2E]/90 p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-4 border-b border-[#263449] pb-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
              ENGINEERING CONTROL CENTRE · SYSTEM INDEX
            </p>
            <h2
              id="control-centre-heading"
              className="mt-1.5 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
            >
              Interactive Systems Explorer
            </h2>
            <p className="mt-1 text-sm text-[#9AA9BD]">
              Select a flagship system to inspect its purpose, stack, clickable
              SVG architecture, and repository links. Status badges are
              illustrative descriptive labels, not live telemetry.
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
                  className={`w-full rounded-xl border p-4 text-left transition-all ${
                    isSelected
                      ? "border-[#67E8F9] bg-[#16243A]"
                      : "border-[#263449] bg-[#080D18]/80 hover:border-[#3b4f6e] hover:bg-[#080D18]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[#67E8F9]">
                      {item.index} · {item.systemBadge}
                    </span>
                    <StatusBadge kind={item.statusKind} size="xs" />
                  </div>
                  <div className="mt-1.5 font-display text-lg font-semibold text-[#F8FAFC]">
                    {item.name}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[#9AA9BD]">
                    {item.statusLabel}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="min-w-0 space-y-5 rounded-xl border border-[#263449] bg-[#080D18]/85 p-5 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#263449] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="text-[#67E8F9]">SYSTEM {active.index}</span>
                  <span className="text-[#263449]">/</span>
                  <span className="text-[#9AA9BD]">{active.category}</span>
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#F8FAFC]">
                  {active.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[#9AA9BD]">
                  {active.statusLabel}
                </p>
              </div>
              <StatusBadge kind={active.statusKind} size="sm" />
            </div>

            <p className="text-sm leading-relaxed text-[#CBD5E1]">
              {active.summary}
            </p>

            <div className="grid gap-3 rounded-lg border border-[#263449] bg-[#0E1625] p-3.5 text-xs sm:grid-cols-2">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#9AA9BD]">
                  Problem
                </span>
                <p className="mt-1 leading-relaxed text-[#CBD5E1]">
                  {active.problemLine}
                </p>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#67E8F9]">
                  What Was Built
                </span>
                <p className="mt-1 leading-relaxed text-[#CBD5E1]">
                  {active.builtLine}
                </p>
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#9AA9BD]">
                <Layers className="h-3.5 w-3.5 text-[#67E8F9]" />
                <span>Technology Stack</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {active.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#263449] bg-[#121D2E] px-2.5 py-1 font-mono text-xs text-[#F8FAFC]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#9AA9BD]">
                <Cpu className="h-3.5 w-3.5 text-[#67E8F9]" />
                <span>Implemented Capabilities</span>
              </div>
              <ul className="space-y-1.5 text-sm text-[#CBD5E1]">
                {active.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#67E8F9]" />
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

            <div className="rounded-lg border border-[#263449] bg-[#0E1625] px-3.5 py-2.5 text-xs text-[#9AA9BD]">
              <span className="font-mono font-semibold text-[#F8FAFC]">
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
