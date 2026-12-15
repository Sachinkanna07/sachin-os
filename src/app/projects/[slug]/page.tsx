import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, FlaskConical, FolderGit2 } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getProjectBySlug, projects } from "@/data/projects";
import { SITE_URL, profile } from "@/data/profile";
import { ArchitectureDiagram } from "@/components/visualizations/ArchitectureDiagram";
import { CaseStudyDepthOverview } from "@/components/projects/CaseStudyDepthOverview";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return buildMetadata({ title: "Project Not Found" });
  return buildMetadata({
    title: `${project.name} Case Study`,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const cs = project.caseStudy;

  const softwareSchema = project.includeSoftwareSchema
    ? {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: project.name,
        applicationCategory: "DeveloperApplication",
        operatingSystem:
          project.slug === "civora" ? "Android" : "Web / Cross-platform",
        description: project.summary,
        url: `${SITE_URL}/projects/${project.slug}`,
        codeRepository: project.repoUrl,
        author: {
          "@type": "Person",
          name: profile.name,
          url: SITE_URL,
        },
      }
    : null;

  return (
    <article className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      {softwareSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />
      )}

      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9AA9BD] hover:text-[#67E8F9]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All 11 Projects</span>
        </Link>

        <div className="mt-5 border-b border-[#263449] pb-6">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-[#67E8F9]">
              SYSTEM {project.index} · {project.category}
            </span>
            <span className="rounded border border-[#A78BFA]/40 bg-[#A78BFA]/10 px-2 py-0.5 text-[#EDE9FE]">
              {project.statusLabel}
            </span>
            <span className="text-[#9AA9BD]">· {project.period}</span>
          </div>

          <h1 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-5xl">
            {project.name}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#263449] bg-[#121D2E] px-3 py-1 font-mono text-xs text-[#F8FAFC]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 3-Level Technical Depth Switcher */}
      <CaseStudyDepthOverview depthDescriptions={project.depthDescriptions} />

      {/* 01 Overview, 02 Problem, 03 Solution */}
      <div className="grid gap-6 md:grid-cols-3">
        <section className="rounded-xl border border-[#263449] bg-[#121D2E]/85 p-5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
            01 — Introduction &amp; Overview
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
            {cs.overview}
          </p>
        </section>

        <section className="rounded-xl border border-[#263449] bg-[#121D2E]/85 p-5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
            02 — Problem
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
            {cs.problem}
          </p>
        </section>

        <section className="rounded-xl border border-[#263449] bg-[#121D2E]/85 p-5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
            03 — Solution
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
            {cs.solution}
          </p>
        </section>
      </div>

      {/* 04 Architecture & Data Flow */}
      <section className="space-y-4">
        <div>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
            04 — Architecture &amp; Data Flow
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
            {cs.architectureSummary}
          </p>
        </div>

        <ArchitectureDiagram
          title={`${project.name} System Architecture`}
          nodes={cs.architectureNodes}
          edges={cs.architectureEdges}
          dataFlow={cs.dataFlow}
        />

        <div className="rounded-xl border border-[#263449] bg-[#0E1625] p-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#A78BFA]">
            End-to-End Data Movement
          </p>
          <ol className="mt-2 grid gap-2 font-mono text-xs text-[#CBD5E1] sm:grid-cols-2">
            {cs.dataFlow.map((step) => (
              <li
                key={step}
                className="rounded-lg border border-[#263449] bg-[#121D2E]/70 px-3 py-2"
              >
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Verified Screenshots / Diagrams if available */}
      {project.screenshots && project.screenshots.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
            Verified Screenshots &amp; Architecture Assets
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {project.screenshots.map((shot) => (
              <figure
                key={shot.src}
                className="overflow-hidden rounded-xl border border-[#263449] bg-[#0E1625] p-3"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#263449] bg-[#080D18]">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 460px"
                    className="object-contain"
                  />
                </div>
                <figcaption className="mt-2 font-mono text-[11px] text-[#9AA9BD]">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* 05 Technology */}
      <section className="space-y-4">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
          05 — Technology Stack &amp; Rationale
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {cs.technologyDetails.map((t) => (
            <div
              key={t.area}
              className="rounded-xl border border-[#263449] bg-[#121D2E]/85 p-4"
            >
              <div className="font-mono text-xs text-[#67E8F9]">{t.area}</div>
              <div className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                {t.stack}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#9AA9BD]">
                {t.rationale}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 06 Implemented Features & 07 Engineering Decisions */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-[#263449] bg-[#121D2E]/85 p-5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
            06 — Implemented Features
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[#CBD5E1]">
            {cs.keyFeatures.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#67E8F9]" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-[#263449] bg-[#121D2E]/85 p-5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
            07 — Engineering Decisions
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[#CBD5E1]">
            {cs.myImplementation.map((m) => (
              <li key={m} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A78BFA]" />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 08 Technical Challenges & 09 Trade-Offs */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="space-y-3 rounded-xl border border-[#263449] bg-[#121D2E]/85 p-5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
            08 — Technical Challenges
          </h2>
          <div className="space-y-3">
            {cs.challenges.map((c) => (
              <div
                key={c.challenge}
                className="rounded-lg border border-[#263449] bg-[#0E1625] p-3.5"
              >
                <h3 className="text-sm font-semibold text-[#F8FAFC]">
                  {c.challenge}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                  {c.resolution}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3 rounded-xl border border-[#263449] bg-[#121D2E]/85 p-5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#A78BFA]">
            09 — Architectural Trade-Offs
          </h2>
          <ul className="space-y-2.5 text-xs leading-relaxed text-[#CBD5E1]">
            {cs.tradeOffs.map((t) => (
              <li
                key={t}
                className="rounded-lg border border-[#263449] bg-[#0E1625] p-3"
              >
                {t}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 10 Testing & Results + 11 Limitations & Future Improvements */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-[#263449] bg-[#121D2E]/85 p-5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#4ADE80]">
            10 — Testing and Verified Results
          </h2>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#CBD5E1]">
            {cs.testingAndResults.map((r) => (
              <li key={r}>• {r}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-[#263449] bg-[#121D2E]/85 p-5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#EDE9FE]">
            11 — Limitations &amp; Future Improvements
          </h2>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#CBD5E1]">
            {cs.limitationsAndNextSteps.map((l) => (
              <li key={l}>• {l}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* 12 Repository, Demo & Playground Lab Links */}
      <section className="rounded-xl border border-[#263449] bg-[#121D2E] p-5">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
          12 — Repository, Demo &amp; Engineering Playground
        </h2>
        <div className="mt-3 flex flex-wrap gap-3">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#67E8F9] px-4 py-2 text-xs font-semibold text-[#080D18] hover:bg-[#a5f3fc]"
          >
            <FolderGit2 className="h-4 w-4" />
            <span>GitHub Repository</span>
          </a>

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#263449] bg-[#080D18] px-4 py-2 text-xs font-semibold text-[#67E8F9] hover:border-[#67E8F9]/60"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Live Demo</span>
            </a>
          )}

          {project.releaseUrl && (
            <a
              href={project.releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#263449] bg-[#080D18] px-4 py-2 text-xs font-semibold text-[#67E8F9] hover:border-[#67E8F9]/60"
            >
              <ExternalLink className="h-4 w-4" />
              <span>RC4 Release Tag</span>
            </a>
          )}

          {project.labAnchor && (
            <Link
              href={project.labAnchor}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#A78BFA]/50 bg-[#A78BFA]/15 px-4 py-2 text-xs font-semibold text-[#EDE9FE] hover:bg-[#A78BFA]/25"
            >
              <FlaskConical className="h-4 w-4 text-[#A78BFA]" />
              <span>{project.labLabel ?? "Open Playground Lab"}</span>
            </Link>
          )}
        </div>
      </section>
    </article>
  );
}
