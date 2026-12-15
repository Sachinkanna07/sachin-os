"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Flame,
  FolderGit2,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { projects, type PortfolioProject } from "@/data/projects";
import { ArchitectureDiagram } from "@/components/visualizations/ArchitectureDiagram";

const controlSystems: PortfolioProject[] = projects.slice(0, 5);

export function EngineeringControlCentre() {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    controlSystems[0].slug
  );

  const active =
    controlSystems.find((p) => p.slug === selectedSlug) ?? controlSystems[0];

  return (
    <section
      aria-labelledby="control-centre-heading"
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6"
    >
      <div className="rounded-2xl border border-[#253247] bg-[#111B2C]/85 p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-4 border-b border-[#253247] pb-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
              ENGINEERING CONTROL CENTRE · SYSTEM INDEX / 001
            </p>
            <h2
              id="control-centre-heading"
              className="mt-1.5 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
            >
              Interactive Systems Explorer
            </h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Select a system to inspect its purpose, stack, architecture,
              implementation notes, and repository links. Status badges are
              descriptive labels, not live monitoring telemetry.
            </p>
          </div>
          <Link
            href="/systems"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#253247] bg-[#080D18] px-3.5 py-2 font-mono text-xs text-[#67E8F9] transition-colors hover:border-[#67E8F9]/60"
          >
            <span>Open Full /systems Lab</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Left selector index */}
          <div className="space-y-2.5 lg:col-span-4">
            {controlSystems.map((item) => {
              const isSelected = item.slug === active.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setSelectedSlug(item.slug)}
                  className={`w-full rounded-xl border p-4 text-left transition-all ${
                    isSelected
                      ? "border-[#67E8F9] bg-[#152238] shadow-[0_0_0_1px_rgba(103,232,249,0.2)]"
                      : "border-[#253247] bg-[#080D18]/70 hover:border-[#3b4f6e] hover:bg-[#080D18]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[#67E8F9]">
                      {item.index} · {item.systemBadge}
                    </span>
                    <span className="rounded border border-[#253247] bg-[#111B2C] px-1.5 py-0.5 text-[10px] text-[#94A3B8]">
                      {item.tier === "featured" ? "FLAGSHIP" : "PRODUCT"}
                    </span>
                  </div>
                  <div className="mt-1.5 font-display text-lg font-semibold text-[#F8FAFC]">
                    {item.name}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[#94A3B8]">
                    {item.statusLabel}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right active system inspector */}
          <div className="space-y-5 rounded-xl border border-[#253247] bg-[#080D18]/80 p-5 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#253247] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="text-[#67E8F9]">
                    SYSTEM {active.index}
                  </span>
                  <span className="text-[#253247]">/</span>
                  <span className="text-[#94A3B8]">{active.category}</span>
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#F8FAFC]">
                  {active.name}
                </h3>
              </div>
              <span className="rounded-md border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-2.5 py-1 font-mono text-[11px] text-[#C4B5FD]">
                {active.statusLabel}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#CBD5E1]">
              {active.summary}
            </p>

            <div>
              <div className="mb-2 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
                <Layers className="h-3.5 w-3.5 text-[#67E8F9]" />
                <span>Technology Stack</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {active.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#253247] bg-[#111B2C] px-2.5 py-1 font-mono text-xs text-[#F8FAFC]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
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

            {active.caseStudy && (
              <ArchitectureDiagram
                title={`${active.name} Pipeline & Component Graph`}
                nodes={active.caseStudy.architectureNodes}
                edges={active.caseStudy.architectureEdges}
              />
            )}

            <div className="rounded-lg border border-[#253247] bg-[#111B2C]/60 px-3.5 py-2.5 text-xs text-[#94A3B8]">
              <span className="font-mono font-semibold text-[#F8FAFC]">
                Scope note:{" "}
              </span>
              {active.caveat}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={`/projects/${active.slug}`}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#67E8F9] px-4 py-2 text-xs font-semibold text-[#080D18] transition-colors hover:bg-[#a5f3fc]"
              >
                <span>Read Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              {active.hasInteractivePlayground && (
                <Link
                  href={`/systems#${active.hasInteractivePlayground}-playground`}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#A78BFA]/50 bg-[#A78BFA]/15 px-4 py-2 text-xs font-semibold text-[#EDE9FE] transition-colors hover:bg-[#A78BFA]/25"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Try Interactive Simulation</span>
                </Link>
              )}

              <Link
                href="/grillme"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#121D2E] px-3.5 py-2 text-xs font-medium text-[#EDE9FE] transition-colors hover:border-[#A78BFA]/60"
              >
                <Flame className="h-3.5 w-3.5 text-[#A78BFA]" />
                <span>Grill Me</span>
              </Link>

              <a
                href={active.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#253247] bg-[#111B2C] px-4 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#67E8F9]/60"
              >
                <FolderGit2 className="h-3.5 w-3.5" />
                <span>Repository</span>
              </a>

              {active.demoUrl && (
                <a
                  href={active.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#253247] bg-[#111B2C] px-4 py-2 text-xs font-medium text-[#67E8F9] transition-colors hover:border-[#67E8F9]/60"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Live Demo</span>
                </a>
              )}

              {active.releaseUrl && (
                <a
                  href={active.releaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#253247] bg-[#111B2C] px-4 py-2 text-xs font-medium text-[#67E8F9] transition-colors hover:border-[#67E8F9]/60"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>RC4 Release</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
