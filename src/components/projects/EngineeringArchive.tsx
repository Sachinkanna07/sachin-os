"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, FolderGit2 } from "lucide-react";
import { archiveProjects } from "@/data/projects";

export function EngineeringArchive() {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  return (
    <section
      aria-labelledby="engineering-archive-heading"
      className="mx-auto max-w-6xl px-4 sm:px-6"
    >
      <div className="rounded-2xl border border-[#263449] bg-[#0E1625]/85 p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#263449] pb-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A78BFA]">
              ENGINEERING ARCHIVE · 06 — 11
            </p>
            <h2
              id="engineering-archive-heading"
              className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
            >
              ENGINEERING ARCHIVE
            </h2>
            <p className="mt-1 text-sm italic text-[#9AA9BD]">
              Experiments, prototypes and systems built along the engineering
              journey.
            </p>
          </div>
          <Link
            href="/projects?tier=archive"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
          >
            <span>Open Archive Directory</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Compact Editorial Two-Column Numbered Index */}
        <div className="mt-6 grid gap-x-8 gap-y-4 md:grid-cols-2">
          {archiveProjects.map((project) => {
            const isExpanded = expandedSlug === project.slug;
            return (
              <div
                key={project.slug}
                className="border-b border-[#263449]/80 pb-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span className="text-[#67E8F9]">{project.index}</span>
                      <span className="text-[#9AA9BD]">· {project.period}</span>
                      <span className="rounded border border-[#263449] bg-[#080D18] px-1.5 py-0.5 text-[10px] text-[#9AA9BD]">
                        {project.statusLabel}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#F8FAFC]">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                      {project.summary}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[#263449] bg-[#121D2E] px-2 py-0.5 font-mono text-[10px] text-[#9AA9BD]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedSlug(isExpanded ? null : project.slug)
                    }
                    aria-expanded={isExpanded}
                    aria-label={`Toggle technical notes for ${project.name}`}
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#263449] bg-[#121D2E] px-2.5 py-1.5 font-mono text-[11px] text-[#9AA9BD] hover:border-[#67E8F9]/60 hover:text-[#F8FAFC]"
                  >
                    <span>{isExpanded ? "Hide" : "Details"}</span>
                    {isExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {isExpanded && (
                  <div className="mt-3 space-y-2.5 rounded-xl border border-[#263449] bg-[#080D18]/90 p-3.5 text-xs">
                    <div>
                      <span className="font-mono text-[10px] uppercase text-[#67E8F9]">
                        Problem &amp; Solution:{" "}
                      </span>
                      <span className="text-[#CBD5E1]">
                        {project.caseStudy.solution}
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase text-[#A78BFA]">
                        Trade-Off:{" "}
                      </span>
                      <span className="text-[#9AA9BD]">
                        {project.caseStudy.tradeOffs[0]}
                      </span>
                    </div>
                    {project.screenshots && project.screenshots[0] && (
                      <div className="relative h-36 w-full overflow-hidden rounded-lg border border-[#263449] bg-[#0E1625]">
                        <Image
                          src={project.screenshots[0].src}
                          alt={project.screenshots[0].alt}
                          fill
                          sizes="(max-width: 768px) 90vw, 420px"
                          className="object-contain p-2"
                        />
                      </div>
                    )}
                    <div className="flex flex-wrap gap-3 pt-1 font-mono text-[11px]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 text-[#67E8F9] hover:underline"
                      >
                        <span>Full Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#9AA9BD] hover:text-[#F8FAFC]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                )}

                {!isExpanded && (
                  <div className="mt-2.5 flex flex-wrap gap-4 font-mono text-[11px]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-[#67E8F9] hover:underline"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#9AA9BD] hover:text-[#F8FAFC]"
                    >
                      <FolderGit2 className="h-3 w-3" />
                      <span>GitHub</span>
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
