"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  archiveProjects,
  flagshipProjects,
  projects,
  type PortfolioProject,
} from "@/data/projects";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { ProjectActionBar } from "@/components/projects/ProjectActionBar";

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

const DARK_PLATE_SLUGS = new Set(["giggle-gallery", "civora"]);

function FlagshipExhibitionCard({ project }: { project: PortfolioProject }) {
  const isDarkPlate = DARK_PLATE_SLUGS.has(project.slug);
  const previewShot = project.screenshots?.[0];

  return (
    <article
      className={`group flex flex-col justify-between overflow-hidden rounded-sm border transition-colors ${
        isDarkPlate
          ? "border-[#141413] bg-[#141413] text-[#FAF8F4] hover:border-[#E84A27]"
          : "border-[#DAD6CC] bg-[#FAF8F4] text-[#141413] hover:border-[#141413]"
      }`}
    >
      <div>
        {previewShot && (
          <div
            className={`relative aspect-[16/9] w-full overflow-hidden border-b ${
              isDarkPlate
                ? "border-[#2E2D2A] bg-[#0F0F0E]"
                : "border-[#DAD6CC] bg-[#EFECE3]"
            }`}
          >
            <Image
              src={previewShot.src}
              alt={previewShot.alt}
              fill
              sizes="(max-width: 768px) 100vw, 560px"
              className={`transition-transform duration-500 group-hover:scale-[1.02] ${
                project.slug === "civora" ? "object-contain p-3" : "object-cover object-top"
              }`}
            />
          </div>
        )}

        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <span className={isDarkPlate ? "text-[#E84A27]" : "text-[#C93818]"}>
              {project.index} · {project.systemBadge}
            </span>
            <StatusBadge kind={project.statusKind} size="xs" />
          </div>

          <h3 className="mt-3 font-sans text-2xl font-bold tracking-tight">
            <Link
              href={`/projects/${project.slug}`}
              className={`transition-colors ${
                isDarkPlate
                  ? "text-[#FAF8F4] hover:text-[#C8F135]"
                  : "text-[#141413] hover:text-[#C93818]"
              }`}
            >
              {project.name}
            </Link>
          </h3>

          <p
            className={`mt-1 font-mono text-[11px] uppercase tracking-wider ${
              isDarkPlate ? "text-[#B5B2AA]" : "text-[#5E5C57]"
            }`}
          >
            {project.category} · {project.period}
          </p>

          <p
            className={`mt-3 text-sm leading-relaxed ${
              isDarkPlate ? "text-[#E6E3DC]" : "text-[#141413]/85"
            }`}
          >
            {project.summary}
          </p>

          <div
            className={`mt-4 space-y-2 rounded-sm border p-3.5 text-xs ${
              isDarkPlate
                ? "border-[#2E2D2A] bg-[#1E1D1B] text-[#E6E3DC]"
                : "border-[#DAD6CC] bg-[#EFECE3] text-[#141413]/85"
            }`}
          >
            <p>
              <span
                className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                  isDarkPlate ? "text-[#B5B2AA]" : "text-[#5E5C57]"
                }`}
              >
                Problem:{" "}
              </span>
              {project.problemLine}
            </p>
            <p>
              <span
                className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                  isDarkPlate ? "text-[#C8F135]" : "text-[#C93818]"
                }`}
              >
                Built:{" "}
              </span>
              {project.builtLine}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className={`rounded-sm border px-2 py-0.5 font-mono text-[10px] ${
                  isDarkPlate
                    ? "border-[#2E2D2A] bg-[#1E1D1B] text-[#E6E3DC]"
                    : "border-[#DAD6CC] bg-[#F6F3EC] text-[#141413]"
                }`}
              >
                {tech}
              </span>
            ))}
          </div>

          <ul
            className={`mt-4 space-y-1.5 text-xs ${
              isDarkPlate ? "text-[#C9C6BE]" : "text-[#5E5C57]"
            }`}
          >
            {project.highlights.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  className={`mt-1.5 h-1.5 w-1.5 shrink-0 ${
                    isDarkPlate ? "bg-[#E84A27]" : "bg-[#C93818]"
                  }`}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className={`border-t px-6 pb-6 pt-4 ${
          isDarkPlate
            ? "border-[#2E2D2A] bg-[#1A1917]"
            : "border-[#DAD6CC] bg-[#F6F3EC]/60"
        }`}
      >
        <p
          className={`mb-3 font-mono text-[11px] leading-relaxed ${
            isDarkPlate ? "text-[#B5B2AA]" : "text-[#5E5C57]"
          }`}
        >
          {project.caveat}
        </p>
        <ProjectActionBar project={project} variant="card" />
      </div>
    </article>
  );
}

function ArchiveLedgerRow({ project }: { project: PortfolioProject }) {
  return (
    <article className="grid gap-4 border-b border-[#DAD6CC] py-5 transition-colors hover:bg-[#EFECE3]/60 md:grid-cols-12 md:items-center md:px-3">
      <div className="md:col-span-5">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="font-semibold text-[#C93818]">{project.index}</span>
          <span className="text-[#DAD6CC]">/</span>
          <span className="text-[#5E5C57]">{project.period}</span>
          <StatusBadge kind={project.statusKind} size="xs" />
        </div>
        <h3 className="mt-1.5 font-sans text-lg font-bold text-[#141413]">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors hover:text-[#C93818]"
          >
            {project.name}
          </Link>
        </h3>
        <p className="mt-0.5 text-xs leading-relaxed text-[#5E5C57]">
          {project.summary}
        </p>
      </div>

      <div className="md:col-span-3">
        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-[#5E5C57]">
          {project.category}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] px-2 py-0.5 font-mono text-[10px] text-[#141413]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center md:col-span-4 md:justify-end">
        <ProjectActionBar project={project} variant="compact" />
      </div>
    </article>
  );
}

export function ProjectShowcase() {
  const [groupFilter, setGroupFilter] = useState<"all" | "flagship" | "archive">("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [techFilter, setTechFilter] = useState<string>("All");
  const [liveOnly, setLiveOnly] = useState(false);
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const liveDeployedCount = useMemo(
    () =>
      projects.filter(
        (p) => p.deploymentVisibility === "public-live" && Boolean(p.demoUrl)
      ).length,
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (groupFilter === "flagship" && !p.isFlagship) return false;
      if (groupFilter === "archive" && p.isFlagship) return false;
      if (categoryFilter !== "All" && p.category !== categoryFilter) return false;
      if (
        liveOnly &&
        !(p.deploymentVisibility === "public-live" && Boolean(p.demoUrl))
      ) {
        return false;
      }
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
        p.problemLine.toLowerCase().includes(q) ||
        p.builtLine.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [groupFilter, categoryFilter, techFilter, liveOnly, query]);

  const isDefaultView =
    groupFilter === "all" &&
    categoryFilter === "All" &&
    techFilter === "All" &&
    !liveOnly &&
    !query.trim();

  const resetFilters = () => {
    setGroupFilter("all");
    setCategoryFilter("All");
    setTechFilter("All");
    setLiveOnly(false);
    setQuery("");
  };

  return (
    <div className="space-y-12">
      {/* Editorial Filter Console */}
      <div className="space-y-4 rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter by project tier"
          >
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
                className={`min-h-[36px] rounded-sm border px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                  groupFilter === tab.id
                    ? "border-[#141413] bg-[#141413] text-[#FAF8F4]"
                    : "border-[#DAD6CC] bg-[#F6F3EC] text-[#5E5C57] hover:border-[#141413] hover:text-[#141413]"
                }`}
              >
                {tab.label}
              </button>
            ))}

            <button
              type="button"
              aria-pressed={liveOnly}
              onClick={() => setLiveOnly((prev) => !prev)}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                liveOnly
                  ? "border-[#141413] bg-[#C8F135] font-semibold text-[#141413]"
                  : "border-[#DAD6CC] bg-[#F6F3EC] text-[#5E5C57] hover:border-[#141413] hover:text-[#141413]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  liveOnly ? "bg-[#141413]" : "bg-[#E84A27]"
                }`}
              />
              <span>Live Deployed ({liveDeployedCount})</span>
            </button>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter by category"
              className="min-h-[38px] rounded-sm border border-[#DAD6CC] bg-[#F6F3EC] px-3 font-mono text-xs text-[#141413] focus:border-[#141413] focus:outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Categories" : cat}
                </option>
              ))}
            </select>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5E5C57]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search build or stack..."
                aria-label="Search projects"
                className="min-h-[38px] w-full rounded-sm border border-[#DAD6CC] bg-[#F6F3EC] pl-9 pr-3 font-mono text-xs text-[#141413] placeholder:text-[#77756F] focus:border-[#141413] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DAD6CC] pt-3">
          <div className="flex flex-wrap gap-1.5">
            {TECH_FILTERS.map((tech) => (
              <button
                key={tech}
                type="button"
                onClick={() => setTechFilter(tech)}
                className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  techFilter === tech
                    ? "border-[#C93818] bg-[#E84A27]/10 font-semibold text-[#C93818]"
                    : "border-[#DAD6CC] bg-[#F6F3EC] text-[#5E5C57] hover:border-[#141413] hover:text-[#141413]"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>

          {!isDefaultView && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-mono text-[11px] uppercase tracking-wider text-[#C93818] underline-offset-4 hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {!isDefaultView ? (
        filtered.length === 0 ? (
          <div className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-10 text-center">
            <p className="font-serif text-2xl italic text-[#141413]">
              No matching builds in the catalogue.
            </p>
            <p className="mt-2 font-mono text-xs text-[#5E5C57]">
              Adjust your search query or reset filters to inspect all 11 projects.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-sm border border-[#141413] bg-[#141413] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#FAF8F4] hover:bg-[#C93818] hover:border-[#C93818]"
            >
              Show All 11 Builds
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((project) =>
              project.isFlagship ? (
                <FlagshipExhibitionCard key={project.slug} project={project} />
              ) : (
                <article
                  key={project.slug}
                  className="flex flex-col justify-between rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="font-semibold text-[#C93818]">
                        {project.index} · {project.period}
                      </span>
                      <StatusBadge kind={project.statusKind} size="xs" />
                    </div>
                    <h3 className="mt-2.5 font-sans text-xl font-bold text-[#141413]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="hover:text-[#C93818]"
                      >
                        {project.name}
                      </Link>
                    </h3>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#5E5C57]">
                      {project.category}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5E5C57]">
                      {project.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.stack.map((t) => (
                        <span
                          key={t}
                          className="rounded-sm border border-[#DAD6CC] bg-[#EFECE3] px-2 py-0.5 font-mono text-[10px] text-[#141413]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 border-t border-[#DAD6CC] pt-4">
                    <ProjectActionBar project={project} variant="compact" />
                  </div>
                </article>
              )
            )}
          </div>
        )
      ) : (
        <div className="space-y-14">
          {/* Flagship Exhibition Grid 01-05 */}
          <section aria-labelledby="flagship-exhibition-heading">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-[#DAD6CC] pb-3">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C93818]">
                  EXHIBITION · 01 — 05
                </p>
                <h2
                  id="flagship-exhibition-heading"
                  className="mt-1 font-sans text-2xl font-bold text-[#141413] sm:text-3xl"
                >
                  Flagship{" "}
                  <span className="font-serif font-normal italic">Systems</span>{" "}
                  &amp; Products
                </h2>
              </div>
              <p className="font-mono text-[11px] text-[#5E5C57]">
                Dark plates denote visual UI &amp; mobile exhibition builds
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {flagshipProjects.map((project, idx) => (
                <div
                  key={project.slug}
                  className={idx === 0 ? "md:col-span-2" : ""}
                >
                  <FlagshipExhibitionCard project={project} />
                </div>
              ))}
            </div>
          </section>

          {/* Archive Ledger 06-11 */}
          <section aria-labelledby="archive-ledger-heading">
            <div className="mb-2 flex flex-wrap items-end justify-between gap-3 border-b border-[#141413] pb-3">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C93818]">
                  LEDGER · 06 — 11
                </p>
                <h2
                  id="archive-ledger-heading"
                  className="mt-1 font-sans text-2xl font-bold text-[#141413] sm:text-3xl"
                >
                  Engineering{" "}
                  <span className="font-serif font-normal italic">Archive</span>
                </h2>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#5E5C57]">
                Experiments, Prototypes &amp; Earlier Builds
              </p>
            </div>

            <div>
              {archiveProjects.map((project) => (
                <ArchiveLedgerRow key={project.slug} project={project} />
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
