"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink, FlaskConical, FolderGit2, Search } from "lucide-react";
import {
  archiveProjects,
  flagshipProjects,
  projects,
  type PortfolioProject,
} from "@/data/projects";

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

function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[#263449] bg-[#121D2E]/90 p-6 transition-colors hover:border-[#67E8F9]/50">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="text-[#67E8F9]">
            {project.index} · {project.systemBadge}
          </span>
          <span className="rounded border border-[#263449] bg-[#080D18] px-2 py-0.5 text-[10px] text-[#9AA9BD]">
            {project.statusLabel}
          </span>
        </div>

        <h3 className="mt-3 font-display text-2xl font-bold text-[#F8FAFC]">
          {project.name}
        </h3>
        <p className="mt-1 font-mono text-xs text-[#9AA9BD]">
          {project.category}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#263449] bg-[#080D18] px-2.5 py-1 font-mono text-[11px] text-[#F8FAFC]"
            >
              {tech}
            </span>
          ))}
        </div>

        <ul className="mt-4 space-y-1.5 text-xs text-[#9AA9BD]">
          {project.highlights.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#67E8F9]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-[#263449] pt-4">
        <p className="mb-3 text-[11px] text-[#9AA9BD]">{project.caveat}</p>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#67E8F9] px-3.5 py-2 text-xs font-semibold text-[#080D18] hover:bg-[#a5f3fc]"
          >
            <span>Case Study</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          {project.labAnchor && (
            <Link
              href={project.labAnchor}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#A78BFA]/40 bg-[#A78BFA]/15 px-3 py-2 text-xs font-medium text-[#EDE9FE] hover:bg-[#A78BFA]/25"
            >
              <FlaskConical className="h-3.5 w-3.5 text-[#A78BFA]" />
              <span>Lab</span>
            </Link>
          )}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#080D18] px-3 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#67E8F9]/60"
          >
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#080D18] px-3 py-2 text-xs font-medium text-[#67E8F9] hover:border-[#67E8F9]/60"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Demo</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectShowcase() {
  const [groupFilter, setGroupFilter] = useState<"all" | "flagship" | "archive">("all");
  const [techFilter, setTechFilter] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (groupFilter === "flagship" && !p.isFlagship) return false;
      if (groupFilter === "archive" && p.isFlagship) return false;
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
        p.category.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [groupFilter, techFilter, query]);

  const isDefaultView =
    groupFilter === "all" && techFilter === "All" && !query.trim();

  return (
    <div className="space-y-10">
      {/* Filters & Search */}
      <div className="space-y-3 rounded-2xl border border-[#263449] bg-[#0E1625] p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by project tier">
            {[
              { id: "all", label: `All (${projects.length})` },
              { id: "flagship", label: `Flagship (${flagshipProjects.length})` },
              { id: "archive", label: `Archive (${archiveProjects.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  setGroupFilter(tab.id as "all" | "flagship" | "archive")
                }
                className={`min-h-[36px] rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                  groupFilter === tab.id
                    ? "border-[#67E8F9] bg-[#121D2E] text-[#67E8F9]"
                    : "border-[#263449] bg-[#080D18] text-[#9AA9BD] hover:text-[#F8FAFC]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9AA9BD]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search project or technology..."
              aria-label="Search projects"
              className="min-h-[38px] w-full rounded-lg border border-[#263449] bg-[#080D18] pl-9 pr-3 font-mono text-xs text-[#F8FAFC] placeholder:text-[#64748B]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 border-t border-[#263449]/70 pt-3">
          {TECH_FILTERS.map((tech) => (
            <button
              key={tech}
              type="button"
              onClick={() => setTechFilter(tech)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                techFilter === tech
                  ? "border-[#A78BFA] bg-[#A78BFA]/20 text-[#EDE9FE]"
                  : "border-[#263449] bg-[#080D18] text-[#9AA9BD] hover:text-[#F8FAFC]"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      {!isDefaultView ? (
        filtered.length === 0 ? (
          <div className="rounded-xl border border-[#263449] bg-[#121D2E] p-8 text-center text-sm text-[#9AA9BD]">
            No matching projects found. Reset filters to inspect all 11 builds.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )
      ) : (
        <div className="space-y-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
              FLAGSHIP SYSTEMS (01 — 05)
            </p>
            <h2 className="mt-1 mb-5 font-display text-2xl font-bold text-[#F8FAFC]">
              Primary Systems &amp; Products
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {flagshipProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A78BFA]">
              ENGINEERING ARCHIVE (06 — 11)
            </p>
            <h2 className="mt-1 mb-5 font-display text-2xl font-bold text-[#F8FAFC]">
              Experiments, Prototypes &amp; Earlier Builds
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {archiveProjects.map((project) => (
                <article
                  key={project.slug}
                  className="flex flex-col justify-between rounded-xl border border-[#263449] bg-[#0E1625] p-4"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#9AA9BD]">
                      <span className="text-[#67E8F9]">{project.index}</span>
                      <span>{project.period}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-[#F8FAFC]">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#9AA9BD]">
                      {project.category}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                      {project.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.stack.map((t) => (
                        <span
                          key={t}
                          className="rounded border border-[#263449] bg-[#121D2E] px-2 py-0.5 font-mono text-[10px] text-[#9AA9BD]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#263449] pt-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9AA9BD] hover:text-[#F8FAFC]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
