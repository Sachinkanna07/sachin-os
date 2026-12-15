"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink, FolderGit2, Search } from "lucide-react";
import {
  archiveProjects,
  featuredProjects,
  productProjects,
  projects,
  type PortfolioProject,
  type ProjectTier,
} from "@/data/projects";

function FeaturedProjectCard({ project }: { project: PortfolioProject }) {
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

export function ProjectShowcase({ showArchive = false }: { showArchive?: boolean }) {
  const [tierFilter, setTierFilter] = useState<"all" | ProjectTier>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (tierFilter !== "all" && p.tier !== tierFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [tierFilter, query]);

  const showTieredDefault = showArchive && tierFilter === "all" && !query.trim();

  if (showArchive) {
    return (
      <div className="space-y-10">
        {/* Interactive Explorer Controls */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#263449] bg-[#0E1625] p-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by tier">
            {[
              { id: "all", label: `All (${projects.length})` },
              { id: "featured", label: `Flagship (${featuredProjects.length})` },
              { id: "product", label: `Products (${productProjects.length})` },
              { id: "archive", label: `Archive (${archiveProjects.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTierFilter(tab.id as "all" | ProjectTier)}
                className={`min-h-[36px] rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                  tierFilter === tab.id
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
              placeholder="Filter by stack or name (e.g. Python)..."
              aria-label="Search projects by name or stack"
              className="min-h-[38px] w-full rounded-lg border border-[#263449] bg-[#080D18] pl-9 pr-3 font-mono text-xs text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#67E8F9]"
            />
          </div>
        </div>

        {!showTieredDefault ? (
          filtered.length === 0 ? (
            <div className="rounded-xl border border-[#263449] bg-[#121D2E] p-8 text-center text-sm text-[#9AA9BD]">
              No projects match &ldquo;{query}&rdquo;. Clear the search filter
              to view all 11 projects.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project) => (
                <FeaturedProjectCard key={project.slug} project={project} />
              ))}
            </div>
          )
        ) : (
          <ProjectTieredSections showArchive={true} />
        )}
      </div>
    );
  }

  return <ProjectTieredSections showArchive={false} />;
}

function ProjectTieredSections({ showArchive }: { showArchive: boolean }) {
  return (
    <div className="space-y-12">
      {/* Level 1: Featured Engineering Systems */}
      <div>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
              LEVEL 1 · FEATURED ENGINEERING SYSTEMS
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
              Flagship Case Studies
            </h2>
          </div>
          {!showArchive && (
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
            >
              <span>View all 11 projects</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <FeaturedProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>

      {/* Level 2: Additional Products */}
      <div>
        <div className="mb-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A78BFA]">
            LEVEL 2 · ADDITIONAL PRODUCTS
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-[#F8FAFC]">
            Mobile &amp; Domain Systems
          </h3>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {productProjects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between rounded-xl border border-[#263449] bg-[#121D2E]/80 p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-[#67E8F9]">
                    {project.index} · {project.systemBadge}
                  </span>
                  <span className="text-[11px] text-[#9AA9BD]">
                    {project.statusLabel}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-xl font-bold text-[#F8FAFC]">
                  {project.name}
                </h4>
                <p className="mt-2 text-sm text-[#CBD5E1]">{project.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-[#263449] bg-[#080D18] px-2 py-0.5 font-mono text-[11px] text-[#9AA9BD]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#263449] pt-3">
                <span className="text-[11px] text-[#9AA9BD]">
                  {project.caveat}
                </span>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex min-h-[34px] items-center gap-1 rounded bg-[#67E8F9] px-3 py-1.5 font-mono text-xs font-semibold text-[#080D18] hover:bg-[#a5f3fc]"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[34px] items-center gap-1 rounded border border-[#263449] bg-[#080D18] px-3 py-1.5 font-mono text-xs text-[#F8FAFC] hover:border-[#67E8F9]/60"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" />
                    <span>Repo</span>
                  </a>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[34px] items-center gap-1 rounded border border-[#263449] bg-[#080D18] px-3 py-1.5 font-mono text-xs text-[#67E8F9] hover:border-[#67E8F9]/60"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Level 3: Archive */}
      {showArchive && (
        <div>
          <div className="mb-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9AA9BD]">
              LEVEL 3 · PROJECT ARCHIVE (06–11)
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-[#F8FAFC]">
              Earlier Builds, Academic Utilities &amp; Prototypes
            </h3>
          </div>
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
                  <h4 className="mt-1.5 font-display text-lg font-semibold text-[#F8FAFC]">
                    {project.name}
                  </h4>
                  <p className="mt-1 text-xs text-[#9AA9BD]">{project.category}</p>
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
      )}
    </div>
  );
}
