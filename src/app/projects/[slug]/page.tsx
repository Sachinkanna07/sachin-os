import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getProjectBySlug, projects } from "@/data/projects";
import { SITE_URL, profile } from "@/data/profile";
import { ArchitectureDiagram } from "@/components/visualizations/ArchitectureDiagram";
import { CaseStudyDepthOverview } from "@/components/projects/CaseStudyDepthOverview";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { ProjectActionBar } from "@/components/projects/ProjectActionBar";
import { ProjectFilmPlayer } from "@/components/projects/ProjectFilmPlayer";
import { CaseStudyTitleReveal } from "@/components/projects/ProjectShowcase";
import { SectionReveal } from "@/components/motion/MotionPrimitives";
import {
  MaskedTextReveal,
  TextScramble,
} from "@/components/motion/TypographyPrimitives";
import { getFilmBySlug } from "@/data/films";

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

const DARK_GALLERY_SLUGS = new Set(["giggle-gallery", "civora"]);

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
  const useDarkPlate = DARK_GALLERY_SLUGS.has(project.slug);
  const film = getFilmBySlug(project.slug);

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
        ...(project.repoVisibility === "public" && project.repoUrl
          ? { codeRepository: project.repoUrl }
          : {}),
        author: {
          "@type": "Person",
          name: profile.name,
          url: SITE_URL,
        },
      }
    : null;

  return (
    <article className="mx-auto max-w-[1180px] space-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {softwareSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareSchema).replace(/</g, "\\u003c"),
          }}
        />
      )}

      {/* Editorial Header */}
      <div>
        <Link
          href="/projects"
          className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#0035C5] transition-colors hover:text-[#0F141C]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Project Explorer (11)</span>
        </Link>

        <SectionReveal variant="clip">
          <header className="mt-5 border-b border-[#0F141C] pb-8">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span className="font-semibold text-[#0035C5]">
                <TextScramble
                  text={`SYSTEM ${project.index} // ${project.category}`}
                  trigger="mount"
                  durationMs={340}
                />
              </span>
              <StatusBadge
                kind={project.statusKind}
                label={project.slug === "kish" ? "DEMO" : undefined}
                size="sm"
              />
              <span className="text-[#46505E]">
                {project.statusLabel} · {project.period}
              </span>
            </div>

            <div className="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-[#0F141C] sm:text-5xl lg:text-6xl">
              <CaseStudyTitleReveal slug={project.slug} name={project.name} />
            </div>

            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#46505E] sm:text-lg">
              {project.summary}
            </p>

            <div className="mt-6 grid gap-4 rounded border border-[#CBD2DF] bg-[#FFFFFF] p-5 text-sm sm:grid-cols-2">
              <div>
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#46505E]">
                  Problem
                </span>
                <p className="mt-1.5 leading-relaxed text-[#0F141C]">
                  {project.problemLine}
                </p>
              </div>
              <div className="border-t border-[#CBD2DF] pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
                  What Was Built
                </span>
                <p className="mt-1.5 leading-relaxed text-[#0F141C]">
                  {project.builtLine}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[#CBD2DF] bg-[#E8ECF2] px-2.5 py-1 font-mono text-xs font-medium text-[#0F141C]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <ProjectActionBar
              project={project}
              variant="showcase"
              hideCaseStudy
              className="mt-6"
            />
          </header>
        </SectionReveal>
      </div>

      {/* 3-Level Technical Depth Switcher */}
      <CaseStudyDepthOverview depthDescriptions={project.depthDescriptions} />

      {/* Authentic Click-to-Play Project Demonstration Film (0 KB fetched until Play) */}
      {film && (
        <ProjectFilmPlayer
          film={film}
          theme={useDarkPlate ? "dark" : "paper"}
        />
      )}

      {/* 01 Overview, 02 Problem, 03 Solution */}
      <div className="grid gap-px overflow-hidden rounded border border-[#CBD2DF] bg-[#CBD2DF] md:grid-cols-3">
        <section className="bg-[#FFFFFF] p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
            01 — Introduction
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#0F141C]">
            {cs.overview}
          </p>
        </section>

        <section className="bg-[#FFFFFF] p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
            02 — Problem
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#0F141C]">
            {cs.problem}
          </p>
        </section>

        <section className="bg-[#FFFFFF] p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
            03 — Solution
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#0F141C]">
            {cs.solution}
          </p>
        </section>
      </div>

      {/* 04 Architecture & Data Flow */}
      <section className="space-y-5">
        <MaskedTextReveal trigger="inView" durationMs={360} yPx={8}>
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0035C5]">
            04 — Architecture &amp; Signal Flow
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#46505E]">
            {cs.architectureSummary}
          </p>
        </MaskedTextReveal>

        <ArchitectureDiagram
          title={`${project.name} System Architecture`}
          nodes={cs.architectureNodes}
          edges={cs.architectureEdges}
          dataFlow={cs.dataFlow}
        />

        <div className="swiss-surface-tray p-5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F141C]">
            End-to-End Data Movement
          </p>
          <ol className="mt-3 grid gap-2 font-mono text-xs text-[#0F141C] sm:grid-cols-2">
            {cs.dataFlow.map((step) => (
              <li
                key={step}
                className="rounded border border-[#CBD2DF] bg-[#FFFFFF] px-3.5 py-2.5"
              >
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Dual-Mode Exhibition Plate Gallery */}
      {project.screenshots && project.screenshots.length > 0 && (
        <section
          className={`space-y-5 rounded border p-6 sm:p-8 ${
            useDarkPlate
              ? "border-[#273142] bg-[#0F141C] text-[#F3F5F8]"
              : "border-[#CBD2DF] bg-[#FFFFFF] text-[#0F141C]"
          }`}
        >
          <MaskedTextReveal trigger="inView" durationMs={340} yPx={6}>
            <div className="flex flex-wrap items-end justify-between gap-2 border-b border-current/15 pb-3">
              <h2
                className={`font-mono text-[11px] font-semibold uppercase tracking-[0.2em] ${
                  useDarkPlate ? "text-[#7AA2FF]" : "text-[#0035C5]"
                }`}
              >
                Exhibition Plate — Verified Screenshots &amp; Assets
              </h2>
              <span
                className={`font-mono text-[10px] uppercase tracking-wider ${
                  useDarkPlate ? "text-[#B3BDCC]" : "text-[#46505E]"
                }`}
              >
                {project.screenshots.length}{" "}
                {project.screenshots.length === 1 ? "Capture" : "Captures"}
              </span>
            </div>
          </MaskedTextReveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {project.screenshots.map((shot, idx) => (
              <figure
                key={shot.src}
                className={`overflow-hidden rounded border p-3 ${
                  useDarkPlate
                    ? "border-[#273142] bg-[#161D28]"
                    : "border-[#CBD2DF] bg-[#E8ECF2]"
                }`}
              >
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden rounded border ${
                    useDarkPlate
                      ? "border-[#273142] bg-[#0F141C]"
                      : "border-[#CBD2DF] bg-[#FFFFFF]"
                  }`}
                >
                  {!film && idx === 0 ? (
                    <ViewTransition name={`project-hero-${project.slug}`}>
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 460px"
                        className="object-contain"
                      />
                    </ViewTransition>
                  ) : (
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 460px"
                      className="object-contain"
                    />
                  )}
                </div>
                <figcaption
                  className={`mt-2.5 font-mono text-[11px] leading-relaxed ${
                    useDarkPlate ? "text-[#B3BDCC]" : "text-[#46505E]"
                  }`}
                >
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* 05 Technology */}
      <section className="space-y-4">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0035C5]">
          05 — Technology Stack &amp; Rationale
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {cs.technologyDetails.map((t) => (
            <div key={t.area} className="swiss-surface-paper p-5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0035C5]">
                {t.area}
              </div>
              <div className="mt-1 font-display text-sm font-bold text-[#0F141C]">
                {t.stack}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#46505E]">
                {t.rationale}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 06 Implemented Features & 07 Engineering Decisions */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="swiss-surface-paper p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
            06 — Implemented Features
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#0F141C]">
            {cs.keyFeatures.map((f) => (
              <li key={f} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0047FF]" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="swiss-surface-paper p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
            07 — Engineering Decisions
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#0F141C]">
            {cs.myImplementation.map((m) => (
              <li key={m} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0F141C]" />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 08 Technical Challenges & 09 Trade-Offs */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="swiss-surface-paper space-y-3 p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
            08 — Technical Challenges
          </h2>
          <div className="space-y-3">
            {cs.challenges.map((c) => (
              <div
                key={c.challenge}
                className="rounded border border-[#CBD2DF] bg-[#E8ECF2] p-4"
              >
                <h3 className="font-display text-sm font-bold text-[#0F141C]">
                  {c.challenge}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#46505E]">
                  {c.resolution}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="swiss-surface-paper space-y-3 p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F141C]">
            09 — Architectural Trade-Offs
          </h2>
          <ul className="space-y-2.5 text-xs leading-relaxed text-[#0F141C]">
            {cs.tradeOffs.map((t) => (
              <li
                key={t}
                className="rounded border border-[#CBD2DF] bg-[#E8ECF2] p-3.5"
              >
                {t}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 10 Testing & Results + 11 Limitations & Future Improvements */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded border border-[#273142] bg-[#0F141C] p-6 text-[#F3F5F8]">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7AA2FF]">
            10 — Testing &amp; Verified Results
          </h2>
          <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#F3F5F8]/90">
            {cs.testingAndResults.map((r) => (
              <li key={r} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#7AA2FF]" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="swiss-surface-paper p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8320F]">
            11 — Limitations &amp; Scope Boundaries
          </h2>
          <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#46505E]">
            {cs.limitationsAndNextSteps.map((l) => (
              <li key={l} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#C8320F]" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 12 Repository, Demo & Playground Lab Links */}
      <section className="swiss-surface-tray p-6">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0F141C]">
          12 — Repository, Demo &amp; Engineering Playground
        </h2>
        <p className="mt-2 max-w-3xl text-xs leading-relaxed text-[#46505E]">
          {project.caveat}
        </p>
        <ProjectActionBar
          project={project}
          variant="showcase"
          hideCaseStudy
          className="mt-5"
        />
      </section>
    </article>
  );
}
