import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { archiveProjects } from "@/data/projects";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { ProjectActionBar } from "@/components/projects/ProjectActionBar";
import { ScrollReveal } from "@/components/motion/MotionPrimitives";

export function EngineeringArchive() {
  return (
    <section
      aria-labelledby="engineering-archive-heading"
      className="mx-auto max-w-6xl px-4 sm:px-6"
    >
      <ScrollReveal>
        <div className="flex flex-wrap items-end justify-between gap-4 pb-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A78BFA]">
              03 · ENGINEERING ARCHIVE · 06 — 11
            </p>
            <h2
              id="engineering-archive-heading"
              className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
            >
              Earlier Systems &amp; Prototypes
            </h2>
          </div>

          <Link
            href="/projects?tier=archive"
            data-cursor="ARCHIVE"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
          >
            <span>Browse Archive Directory</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="divide-y divide-[#1F2D42] border-y border-[#1F2D42]">
          {archiveProjects.map((project) => (
            <div
              key={project.slug}
              className="group grid items-center gap-4 py-4 transition-colors hover:bg-[#0C1424]/70 lg:grid-cols-12 lg:gap-5 lg:px-2"
            >
              <div className="flex min-w-0 items-center gap-3 lg:col-span-4">
                <span className="w-6 shrink-0 font-mono text-xs font-semibold text-[#67E8F9]">
                  {project.index}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      data-cursor="CASE →"
                      className="truncate font-display text-base font-bold text-[#F8FAFC] transition-colors hover:text-[#67E8F9]"
                    >
                      {project.name}
                    </Link>
                    <StatusBadge kind={project.statusKind} size="xs" />
                  </div>
                  <p className="mt-0.5 truncate text-xs text-[#CBD5E1]">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="flex min-w-0 flex-wrap items-center gap-1.5 lg:col-span-4">
                {project.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#1F2D42] bg-[#0C1424] px-2 py-0.5 font-mono text-[10px] text-[#9AA9BD] transition-colors group-hover:border-[#2B3D59] group-hover:text-[#CBD5E1]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="min-w-0 lg:col-span-4 lg:flex lg:justify-end">
                <ProjectActionBar project={project} variant="compact" />
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
