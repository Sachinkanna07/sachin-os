import Link from "next/link";
import { ArrowUpRight, FolderGit2, Lock } from "lucide-react";
import { archiveProjects, type PortfolioProject } from "@/data/projects";
import {
  SectionHeadingReveal,
  TextHoverLink,
  VariableText,
} from "@/components/motion/TypographyPrimitives";

function ArchiveStatusPill({ project }: { project: PortfolioProject }) {
  if (project.deploymentVisibility === "sso-protected") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 border border-[#A82E12]/45 bg-[#E84A27]/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A82E12]">
        <Lock className="h-2.5 w-2.5" aria-hidden="true" />
        <span>Protected Preview</span>
      </span>
    );
  }

  if (project.repoVisibility === "private") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 border border-[#DAD6CC] bg-[#EFECE3] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#595751]">
        <Lock className="h-2.5 w-2.5" aria-hidden="true" />
        <span>Private Repo</span>
      </span>
    );
  }

  if (project.statusKind === "SOURCE") {
    return (
      <span className="inline-flex shrink-0 items-center border border-[#141413]/25 bg-[#FAF8F4] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#141413]">
        Source
      </span>
    );
  }

  return (
    <span className="inline-flex shrink-0 items-center border border-[#141413]/20 bg-[#EFECE3] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#595751]">
      {project.statusKind}
    </span>
  );
}

export function EngineeringArchive() {
  return (
    <section
      aria-labelledby="engineering-archive-heading"
      className="bg-[#F6F3EC] py-16 text-[#141413] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8">
          <SectionHeadingReveal
            eyebrow="04 · ENGINEERING LEDGER · 06 — 11"
            headingId="engineering-archive-heading"
            showRule
            title={
              <>
                Archive &amp;{" "}
                <span className="font-serif font-normal italic">
                  earlier builds.
                </span>
              </>
            }
            subtitle="Six foundational prototypes and academic systems spanning campus tooling, computer vision, scheduling, and web platforms."
          />

          <TextHoverLink
            href="/projects?tier=archive"
            className="min-h-[40px] pb-0.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#141413] hover:text-[#A82E12]"
          >
            <VariableText>Open Full Explorer</VariableText>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </TextHoverLink>
        </div>

        {/* Column Header (Desktop) */}
        <div
          aria-hidden="true"
          className="hidden border-t border-[#141413] py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5E5C57] lg:grid lg:grid-cols-12 lg:gap-6"
        >
          <div className="col-span-4">No. / Project</div>
          <div className="col-span-3">Primary Stack</div>
          <div className="col-span-2">Honest Status</div>
          <div className="col-span-3 text-right">Links</div>
        </div>

        {/* Hairline Ledger Rows */}
        <ol className="divide-y divide-[#DAD6CC] border-y border-[#141413]">
          {archiveProjects.map((project) => (
            <li
              key={project.slug}
              className="group grid items-center gap-4 bg-[#F6F3EC] py-5 transition-colors hover:bg-[#FAF8F4] lg:grid-cols-12 lg:gap-6 lg:px-3"
            >
              {/* Number, Name & Concise Summary */}
              <div className="flex min-w-0 items-start gap-4 lg:col-span-4">
                <span className="mt-0.5 w-7 shrink-0 font-mono text-xs font-semibold text-[#A82E12]">
                  {project.index}
                </span>
                <div className="min-w-0 flex-1">
                  <TextHoverLink
                    href={`/projects/${project.slug}`}
                    className="font-display text-lg font-bold tracking-tight text-[#141413] hover:text-[#A82E12]"
                  >
                    <VariableText>{project.name}</VariableText>
                  </TextHoverLink>
                  <p className="mt-1 text-xs leading-relaxed text-[#595751]">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* Stack */}
              <div className="flex min-w-0 flex-wrap gap-1.5 pl-11 lg:col-span-3 lg:pl-0">
                {project.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#DAD6CC] bg-[#EFECE3] px-2 py-0.5 font-mono text-[10px] text-[#141413]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Status */}
              <div className="flex flex-wrap items-center gap-2 pl-11 lg:col-span-2 lg:pl-0">
                <ArchiveStatusPill project={project} />
              </div>

              {/* Actions (Zero forbidden preview URLs or private repo links) */}
              <div className="flex flex-wrap items-center gap-3 pl-11 lg:col-span-3 lg:justify-end lg:pl-0">
                {project.repoVisibility === "public" && project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[34px] items-center gap-1.5 border border-[#DAD6CC] bg-[#FAF8F4] px-3 py-1 font-mono text-[11px] font-medium text-[#141413] transition-colors hover:border-[#141413]"
                  >
                    <FolderGit2 className="h-3 w-3" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}

                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex min-h-[34px] items-center gap-1 border border-[#141413] bg-[#141413] px-3 py-1 font-mono text-[11px] font-semibold text-[#FAF8F4] transition-colors duration-150 hover:border-[#E84A27] hover:bg-[#B83214]"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-4 font-mono text-[11px] text-[#595751]">
          Note: Solvynk&apos;s preview deployment is SSO-protected and omitted
          from public links. Private repositories are labeled honestly rather
          than linked.
        </p>
      </div>
    </section>
  );
}
