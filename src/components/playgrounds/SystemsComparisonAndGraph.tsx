"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { GitBranch, Table2 } from "lucide-react";
import { flagshipProjects, projects } from "@/data/projects";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { ProjectActionBar } from "@/components/projects/ProjectActionBar";

const SpatialSystemsCanvas = dynamic(
  () =>
    import("@/components/playgrounds/SpatialSystemsCanvas").then(
      (m) => m.SpatialSystemsCanvas
    ),
  {
    ssr: false,
    loading: () => <SpatialCanvasSkeleton />,
  }
);

function SpatialCanvasSkeleton() {
  return (
    <div className="flex min-h-[620px] items-center justify-center rounded border border-[#CBD2DF] bg-[#FFFFFF] p-6 font-mono text-xs text-[#46505E]">
      Loading Interactive 3D Systems Topology...
    </div>
  );
}

function ViewportSpatialCanvas() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (mounted) return;
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mounted]);

  return (
    <div ref={hostRef}>
      {mounted ? (
        <SpatialSystemsCanvas useHashAnchors />
      ) : (
        <SpatialCanvasSkeleton />
      )}
    </div>
  );
}

interface SystemMatrixMeta {
  persistence: string;
  boundary: string;
  entrypoints: string;
  runtimeScope: string;
}

const SYSTEM_MATRIX_META: Record<string, SystemMatrixMeta> = {
  "giggle-gallery": {
    persistence: "Neon PostgreSQL + Drizzle ORM + Vercel Blob (row locks)",
    boundary:
      "Auth.js role guard + UUID upload intents + idempotent Razorpay test-mode finalizer & HMAC webhook",
    entrypoints: "auth.ts, lib/authz.ts, lib/blob-validation.ts, lib/razorpay.ts",
    runtimeScope: "Test-mode payments",
  },
  contextos: {
    persistence: "SQLite Schema v7 (WAL) + ephemeral BM25 & dense indexes",
    boundary:
      "PatternSecretScanner (pre-persistence) + loopback daemon + RRF (k=60, graph opt-in) + read-only-default STDIO MCP",
    entrypoints:
      "cli/app.py, api/server.py, services/retrieval.py, mcp/server.py",
    runtimeScope: "Local single-machine",
  },
  kish: {
    persistence: "Client-side React state only (no database)",
    boundary:
      "Simulated EN / தமிழ் state machine; sequential intake → queue → weighbridge → receipt",
    entrypoints: "kish-app.vercel.app (browser state)",
    runtimeScope: "Simulated UI demo",
  },
  civora: {
    persistence: "Cloud Firestore + Private Storage (emulator verified)",
    boundary:
      "Firebase Auth custom claims + Node 22 transactional Cloud Functions + locked firestore.rules",
    entrypoints: "app/src/*, functions/workflows/*.js, firestore.rules",
    runtimeScope: "Emulator prototype (KPRIET)",
  },
  agentshield: {
    persistence: "PostgreSQL + Prisma audit trail (mock tool handlers)",
    boundary:
      "Proxy interceptor + deterministic rules > Gemini advisory + single-use approval window + pattern-based redaction (known limits)",
    entrypoints:
      "Proxy interceptor, deterministic rule evaluator, advisory scan & audit redactor (private source)",
    runtimeScope: "Prototype · mock tools",
  },
};

const TECH_NODES = [
  "Python",
  "TypeScript",
  "React",
  "Next.js",
  "Express",
  "PostgreSQL",
  "Drizzle",
  "SQLite",
  "Flask",
  "Kotlin",
  "Firebase",
  "MCP",
  "Gemini API",
];

function matchesTech(stack: string[], tech: string): boolean {
  return stack.some((item) => item.toLowerCase().includes(tech.toLowerCase()));
}

export function SystemsComparisonAndGraph() {
  const [selectedTech, setSelectedTech] = useState<string>("Python");
  const connectedProjects = projects.filter((p) =>
    matchesTech(p.stack, selectedTech)
  );

  return (
    <div className="space-y-10">
      {/* Interactive 3D-Projected Spatial Systems Polyhedron (viewport-gated) */}
      <ViewportSpatialCanvas />

      {/* Flagship Comparison Matrix */}
      <section className="swiss-surface-paper p-5 sm:p-7">
        <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0035C5]">
          <Table2 className="h-4 w-4" aria-hidden="true" />
          <span>FLAGSHIP SYSTEM COMPARISON</span>
        </div>
        <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0F141C]">
          Architecture &amp; Scope{" "}
          <span className="font-serif font-normal italic swiss-italic-buffer">
            Matrix
          </span>
        </h2>
        <p className="mt-1 max-w-3xl text-xs text-[#46505E]">
          Side-by-side breakdown of verified persistence engines, trust
          boundaries, key source entrypoints, and explicit runtime scope across
          all five flagship systems.
        </p>

        {/* Mobile (< 768px) Responsive Stacked Cards */}
        <div className="mt-5 space-y-3 md:hidden">
          {flagshipProjects.map((p) => {
            const meta = SYSTEM_MATRIX_META[p.slug];
            return (
              <article
                key={p.slug}
                className="space-y-3 rounded border border-[#CBD2DF] bg-[#F3F5F8] p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#CBD2DF] pb-2.5">
                  <div>
                    <Link
                      href={`/projects/${p.slug}`}
                      className="font-display text-base font-bold text-[#0F141C] transition-colors hover:text-[#0035C5]"
                    >
                      {p.index} {p.name}
                    </Link>
                    <p className="font-sans text-[11px] text-[#46505E]">
                      {p.category}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <StatusBadge
                      kind={p.statusKind}
                      label={p.slug === "kish" ? "DEMO" : undefined}
                      size="xs"
                    />
                    <span className="font-mono text-[10px] font-medium text-[#0035C5]">
                      {meta?.runtimeScope ?? p.statusLabel}
                    </span>
                  </div>
                </div>

                <dl className="space-y-2 text-xs">
                  <div>
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#46505E]">
                      Persistence
                    </dt>
                    <dd className="mt-0.5 font-mono text-[11px] text-[#0F141C]">
                      {meta?.persistence ?? "Browser Demo State"}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#46505E]">
                      Trust / Security Boundary
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-[#46505E]">
                      {meta?.boundary ?? "Scoped runtime boundary"}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#46505E]">
                      Key Entrypoints
                    </dt>
                    <dd className="mt-0.5 font-mono text-[10px] text-[#46505E]">
                      {meta?.entrypoints ?? "—"}
                    </dd>
                  </div>
                </dl>

                <div className="border-t border-[#CBD2DF] pt-2.5">
                  <ProjectActionBar
                    project={p}
                    variant="compact"
                    hideCaseStudy
                    showLab={false}
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* Desktop (md+) Full Accessible Table */}
        <div
          tabIndex={0}
          role="region"
          aria-label="Flagship system architecture and scope comparison table"
          className="mt-5 hidden overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF] md:block"
        >
          <table className="w-full min-w-[820px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#0F141C] font-mono text-[11px] uppercase tracking-wider text-[#0F141C]">
                <th className="py-3 pr-4">System</th>
                <th className="py-3 pr-4">Status &amp; Scope</th>
                <th className="py-3 pr-4">Persistence</th>
                <th className="py-3 pr-4">Trust / Security Boundary</th>
                <th className="py-3 pr-4">Key Entrypoints</th>
                <th className="py-3">Source &amp; Demo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#CBD2DF] text-[#0F141C]">
              {flagshipProjects.map((p) => {
                const meta = SYSTEM_MATRIX_META[p.slug];
                return (
                  <tr key={p.slug} className="align-top hover:bg-[#E8ECF2]/70">
                    <td className="py-3.5 pr-4 font-display text-sm font-bold text-[#0F141C]">
                      <Link
                        href={`/projects/${p.slug}`}
                        className="transition-colors hover:text-[#0035C5]"
                      >
                        {p.index} {p.name}
                      </Link>
                      <span className="mt-0.5 block font-sans text-[11px] font-normal text-[#46505E]">
                        {p.category}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4">
                      <div className="flex flex-col items-start gap-1">
                        <StatusBadge
                          kind={p.statusKind}
                          label={p.slug === "kish" ? "DEMO" : undefined}
                          size="xs"
                        />
                        <span className="font-mono text-[10px] text-[#0035C5]">
                          {meta?.runtimeScope ?? p.statusLabel}
                        </span>
                      </div>
                    </td>
                    <td className="max-w-[180px] py-3.5 pr-4 font-mono text-[11px] leading-relaxed text-[#0F141C]">
                      {meta?.persistence ?? "Browser Demo State"}
                    </td>
                    <td className="max-w-[230px] py-3.5 pr-4 leading-relaxed text-[#46505E]">
                      {meta?.boundary ?? "Scoped runtime boundary"}
                    </td>
                    <td className="max-w-[190px] py-3.5 pr-4 font-mono text-[10px] leading-relaxed text-[#46505E]">
                      {meta?.entrypoints ?? "—"}
                    </td>
                    <td className="py-3.5">
                      <ProjectActionBar
                        project={p}
                        variant="compact"
                        hideCaseStudy
                        showLab={false}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Technology Dependency Constellation & Graph */}
      <section className="swiss-surface-paper p-5 sm:p-7">
        <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0035C5]">
          <GitBranch className="h-4 w-4" aria-hidden="true" />
          <span>PROJECT DEPENDENCY &amp; STACK CONSTELLATION</span>
        </div>
        <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0F141C]">
          Explore Projects by{" "}
          <span className="font-serif font-normal italic swiss-italic-buffer">
            Shared Stack
          </span>
        </h2>
        <p className="mt-1 text-xs text-[#46505E]">
          Select any language, database, or protocol node to trace verified
          stack usage across all 11 documented builds.
        </p>

        {/* Deep Slate Graphite SVG Bipartite Constellation */}
        <div
          tabIndex={0}
          role="region"
          aria-label="Project dependency graph scroll region"
          className="mt-5 overflow-x-auto rounded border border-[#273142] bg-[#0F141C] p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF]"
        >
          <svg
            viewBox="0 0 740 184"
            className="h-auto w-full min-w-[540px]"
            role="img"
            aria-label={`Technology dependency graph connecting ${selectedTech} to ${connectedProjects.length} projects`}
          >
            {/* Edges */}
            {connectedProjects.map((project, idx) => {
              const count = connectedProjects.length;
              const spacing = count > 1 ? 620 / (count - 1) : 0;
              const targetX = count === 1 ? 370 : 60 + idx * spacing;
              const targetY = 136;
              return (
                <path
                  key={`edge-${project.slug}`}
                  d={`M 370 50 C 370 92, ${targetX} 86, ${targetX} ${targetY - 18}`}
                  fill="none"
                  stroke="#7AA2FF"
                  strokeWidth="1.8"
                  strokeOpacity="0.9"
                  className="svg-flow-line"
                />
              );
            })}

            {/* Central selected Tech Hub */}
            <rect
              x="290"
              y="14"
              width="160"
              height="38"
              rx="4"
              fill="#0047FF"
              stroke="#7AA2FF"
              strokeWidth="1.2"
            />
            <text
              x="370"
              y="37"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="12"
              fontWeight="700"
              fontFamily="monospace"
            >
              {selectedTech} ({connectedProjects.length})
            </text>

            {/* Connected Project Leaf Nodes */}
            {connectedProjects.map((project, idx) => {
              const count = connectedProjects.length;
              const spacing = count > 1 ? 620 / (count - 1) : 0;
              const cx = count === 1 ? 370 : 60 + idx * spacing;
              const shortLabel =
                project.name.length > 14
                  ? `${project.name.slice(0, 12)}…`
                  : project.name;
              return (
                <g key={`node-${project.slug}`}>
                  <rect
                    x={cx - 56}
                    y="120"
                    width="112"
                    height="46"
                    rx="4"
                    fill="#161D28"
                    stroke={project.isFlagship ? "#7AA2FF" : "#273142"}
                    strokeWidth="1.4"
                  />
                  <text
                    x={cx}
                    y="137"
                    textAnchor="middle"
                    fill={project.isFlagship ? "#7AA2FF" : "#B3BDCC"}
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    {project.index}
                  </text>
                  <text
                    x={cx}
                    y="154"
                    textAnchor="middle"
                    fill="#F3F5F8"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="sans-serif"
                  >
                    {shortLabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {TECH_NODES.map((tech) => {
            const count = projects.filter((p) =>
              matchesTech(p.stack, tech)
            ).length;
            const active = selectedTech === tech;
            return (
              <button
                key={tech}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedTech(tech)}
                className={`min-h-[36px] rounded border px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border-[#0047FF] bg-[#0047FF] text-[#FFFFFF]"
                    : "border-[#CBD2DF] bg-[#F3F5F8] text-[#46505E] hover:border-[#0F141C] hover:text-[#0F141C]"
                }`}
              >
                {tech} ({count})
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {connectedProjects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between rounded border border-[#CBD2DF] bg-[#F3F5F8] p-4 transition-colors hover:border-[#0047FF]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                  <span className="font-semibold text-[#0035C5]">
                    {project.index} ·{" "}
                    {project.isFlagship ? "FLAGSHIP" : "ARCHIVE"}
                  </span>
                  <StatusBadge
                    kind={project.statusKind}
                    label={project.slug === "kish" ? "DEMO" : undefined}
                    size="xs"
                  />
                </div>
                <div className="mt-1.5 font-display text-base font-bold text-[#0F141C]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-[#0035C5]"
                  >
                    {project.name}
                  </Link>
                </div>
                <p className="mt-0.5 font-mono text-[11px] text-[#46505E]">
                  {project.category}
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] ${
                        s.toLowerCase().includes(selectedTech.toLowerCase())
                          ? "border-[#0047FF] bg-[#0047FF] font-semibold text-[#FFFFFF]"
                          : "border-[#CBD2DF] bg-[#FFFFFF] text-[#46505E]"
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4 border-t border-[#CBD2DF] pt-3">
                <ProjectActionBar
                  project={project}
                  variant="compact"
                  showLab={false}
                />
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
