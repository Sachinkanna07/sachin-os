"use client";

import Link from "next/link";
import { useState } from "react";
import { GitBranch, Table2 } from "lucide-react";
import { flagshipProjects, projects } from "@/data/projects";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { ProjectActionBar } from "@/components/projects/ProjectActionBar";

const SECURITY_BOUNDARIES: Record<string, string> = {
  "giggle-gallery": "Server Auth.js + signed Blob/Razorpay",
  contextos: "PatternSecretScanner + loopback PID lock",
  kish: "Client state machine (demo only)",
  civora: "Firebase custom claims + Cloud Functions",
  agentshield: "Default-deny proxy + deterministic policy",
};

const TECH_NODES = [
  "Python",
  "TypeScript",
  "React",
  "Next.js",
  "PostgreSQL",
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
      {/* Flagship Comparison Interface */}
      <section className="rounded-2xl border border-[#263449] bg-[#121D2E]/90 p-5 sm:p-7">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
          <Table2 className="h-4 w-4" />
          <span>FLAGSHIP SYSTEM COMPARISON</span>
        </div>
        <h2 className="mt-1.5 font-display text-2xl font-bold text-[#F8FAFC]">
          Architecture &amp; Scope Comparison Matrix
        </h2>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#263449] font-mono text-[11px] uppercase text-[#67E8F9]">
                <th className="py-3 pr-4">System</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 pr-4">Primary Domain</th>
                <th className="py-3 pr-4">Persistence</th>
                <th className="py-3 pr-4">Trust / Security Boundary</th>
                <th className="py-3">Source &amp; Demo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#263449]/70 text-[#CBD5E1]">
              {flagshipProjects.map((p) => (
                <tr key={p.slug}>
                  <td className="py-3 pr-4 font-display text-sm font-bold text-[#F8FAFC]">
                    <Link
                      href={`/projects/${p.slug}`}
                      className="hover:text-[#67E8F9]"
                    >
                      {p.index} {p.name}
                    </Link>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex flex-col items-start gap-1">
                      <StatusBadge kind={p.statusKind} size="xs" />
                      <span className="font-mono text-[10px] text-[#9AA9BD]">
                        {p.statusLabel}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">{p.category}</td>
                  <td className="py-3 pr-4 font-mono text-[11px]">
                    {p.stack.filter((s) =>
                      /sqlite|postgres|firebase|local/i.test(s)
                    ).join(", ") || "Browser Demo State"}
                  </td>
                  <td className="py-3 pr-4 text-[#9AA9BD]">
                    {SECURITY_BOUNDARIES[p.slug] ?? "Scoped runtime boundary"}
                  </td>
                  <td className="py-3">
                    <ProjectActionBar
                      project={p}
                      variant="compact"
                      hideCaseStudy
                      showLab={false}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Technology Dependency Graph */}
      <section className="rounded-2xl border border-[#263449] bg-[#0E1625]/90 p-5 sm:p-7">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A78BFA]">
          <GitBranch className="h-4 w-4" />
          <span>PROJECT DEPENDENCY &amp; STACK GRAPH</span>
        </div>
        <h2 className="mt-1.5 font-display text-2xl font-bold text-[#F8FAFC]">
          Explore Projects by Shared Technology
        </h2>
        <p className="mt-1 text-xs text-[#9AA9BD]">
          Select any language, database, or protocol node to highlight every
          project in the portfolio built with it.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {TECH_NODES.map((tech) => {
            const active = selectedTech === tech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => setSelectedTech(tech)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border-[#67E8F9] bg-[#121D2E] text-[#67E8F9]"
                    : "border-[#263449] bg-[#080D18] text-[#9AA9BD] hover:text-[#F8FAFC]"
                }`}
              >
                {tech} ({projects.filter((p) => matchesTech(p.stack, tech)).length})
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {connectedProjects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between rounded-xl border border-[#263449] bg-[#121D2E]/85 p-4 transition-colors hover:border-[#67E8F9]/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#67E8F9]">
                  <span>
                    {project.index} · {project.isFlagship ? "FLAGSHIP" : "ARCHIVE"}
                  </span>
                  <StatusBadge kind={project.statusKind} size="xs" />
                </div>
                <div className="mt-1.5 font-display text-base font-bold text-[#F8FAFC]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-[#67E8F9]"
                  >
                    {project.name}
                  </Link>
                </div>
                <p className="mt-1 text-xs text-[#9AA9BD]">{project.category}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] ${
                        s.toLowerCase().includes(selectedTech.toLowerCase())
                          ? "border-[#67E8F9]/50 bg-[#67E8F9]/15 text-[#67E8F9]"
                          : "border-[#263449] bg-[#080D18] text-[#9AA9BD]"
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4 border-t border-[#263449] pt-3">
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
