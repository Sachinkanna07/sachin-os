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
      <span className="inline-flex shrink-0 items-center gap-1 rounded border border-[#C8320F]/45 bg-[#C8320F]/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C8320F]">
        <Lock className="h-2.5 w-2.5" aria-hidden="true" />
        <span>Protected Preview</span>
      </span>
    );
  }

  if (project.repoVisibility === "private") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 rounded border border-[#CBD2DF] bg-[#E8ECF2] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#46505E]">
        <Lock className="h-2.5 w-2.5" aria-hidden="true" />
        <span>Private Repo</span>
      </span>
    );
  }

  if (project.statusKind === "SOURCE") {
    return (
      <span className="inline-flex shrink-0 items-center rounded border border-[#0047FF]/35 bg-[#0047FF]/8 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0035C5]">
        Source
      </span>
    );
  }

  return (
    <span className="inline-flex shrink-0 items-center rounded border border-[#CBD2DF] bg-[#E8ECF2] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#46505E]">
      {project.statusKind}
    </span>
  );
}

export function EngineeringArchive() {
  return (
    <section
      id="archive"
      aria-labelledby="engineering-archive-heading"
      className="border-t border-[#CBD2DF] bg-[#F3F5F8] py-16 text-[#0F141C] sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8">
          <SectionHeadingReveal
            eyebrow="04 · ENGINEERING LEDGER · 06 — 11"
            eyebrowClassName="text-[#0035C5]"
            headingId="engineering-archive-heading"
            showRule
            titleClassName="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#0F141C] sm:text-4xl"
            title={
              <>
                Archive &amp;{" "}
                <span className="swiss-italic-buffer font-serif font-normal italic text-[#0035C5]">
                  earlier builds.
                </span>
              </>
            }
            subtitle="Six foundational prototypes and academic systems spanning campus tooling, computer vision, scheduling, and web platforms."
            subtitleClassName="mt-2 max-w-2xl text-sm leading-relaxed text-[#46505E]"
          />

          <TextHoverLink
            href="/projects?tier=archive"
            className="min-h-[40px] pb-0.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0F141C] hover:text-[#0035C5]"
          >
            <VariableText>Open Full Explorer</VariableText>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </TextHoverLink>
        </div>

        <div className="overflow-hidden rounded border border-[#CBD2DF] bg-[#FFFFFF]">
          {/* Column Header (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden border-b border-[#CBD2DF] bg-[#E8ECF2] px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#46505E] lg:grid lg:grid-cols-12 lg:gap-6"
          >
            <div className="col-span-4">No. / Project</div>
            <div className="col-span-3">Primary Stack</div>
            <div className="col-span-2">Honest Status</div>
            <div className="col-span-3 text-right">Links</div>
          </div>

          {/* Hairline Ledger Rows */}
          <ol className="divide-y divide-[#CBD2DF]">
            {archiveProjects.map((project) => (
              <li
                key={project.slug}
                className="group grid items-center gap-4 bg-[#FFFFFF] px-4 py-5 transition-colors hover:bg-[#F3F5F8] lg:grid-cols-12 lg:gap-6"
              >
                {/* Number, Name & Concise Summary */}
                <div className="flex min-w-0 items-start gap-4 lg:col-span-4">
                  <span className="mt-0.5 w-7 shrink-0 font-mono text-xs font-semibold text-[#0035C5]">
                    {project.index}
                  </span>
                  <div className="min-w-0 flex-1">
                    <TextHoverLink
                      href={`/projects/${project.slug}`}
                      className="font-display text-lg font-bold tracking-tight text-[#0F141C] hover:text-[#0035C5]"
                    >
                      <VariableText>{project.name}</VariableText>
                    </TextHoverLink>
                    <p className="mt-1 text-xs leading-relaxed text-[#46505E]">
                      {project.summary}
                    </p>
                  </div>
                </div>

                {/* Stack */}
                <div className="flex min-w-0 flex-wrap gap-1.5 pl-11 lg:col-span-3 lg:pl-0">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#CBD2DF] bg-[#E8ECF2] px-2 py-0.5 font-mono text-[10px] font-medium text-[#0F141C]"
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
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded border border-[#CBD2DF] bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-medium text-[#0F141C] transition-colors hover:border-[#0047FF] hover:text-[#0035C5]"
                    >
                      <FolderGit2 className="h-3 w-3" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}

                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded border border-[#0F141C] bg-[#0F141C] px-3 py-1 font-mono text-[11px] font-semibold text-[#FFFFFF] transition-colors duration-150 hover:border-[#0047FF] hover:bg-[#0047FF]"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-4 font-mono text-[11px] text-[#46505E]">
          Note: Solvynk&apos;s preview deployment is SSO-protected and omitted
          from public links. Private repositories are labeled honestly rather
          than linked.
        </p>
      </div>
    </section>
  );
}
