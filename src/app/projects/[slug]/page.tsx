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
    <article className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6 sm:py-16">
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
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#5E5C57] transition-colors hover:text-[#A82E12]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Project Explorer (11)</span>
        </Link>

        <SectionReveal variant="clip">
          <header className="mt-6 border-b border-[#141413] pb-8">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span className="font-semibold text-[#A82E12]">
                <TextScramble
                  text={`SYSTEM ${project.index} · ${project.category}`}
                  trigger="mount"
                  durationMs={340}
                />
              </span>
              <StatusBadge
                kind={project.statusKind}
                label={project.slug === "kish" ? "DEMO" : undefined}
                size="sm"
              />
              <span className="text-[#5E5C57]">
                {project.statusLabel} · {project.period}
              </span>
            </div>

            <div className="mt-3 font-serif text-5xl font-normal leading-[1.05] text-[#141413] sm:text-6xl">
              <CaseStudyTitleReveal slug={project.slug} name={project.name} />
            </div>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#5E5C57] sm:text-lg">
            {project.summary}
          </p>

          <div className="mt-6 grid gap-4 rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-5 text-sm sm:grid-cols-2">
            <div>
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5E5C57]">
                Problem
              </span>
              <p className="mt-1.5 leading-relaxed text-[#141413]/90">
                {project.problemLine}
              </p>
            </div>
            <div className="border-t border-[#DAD6CC] pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
                What Was Built
              </span>
              <p className="mt-1.5 leading-relaxed text-[#141413]/90">
                {project.builtLine}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-sm border border-[#DAD6CC] bg-[#EFECE3] px-2.5 py-1 font-mono text-xs text-[#141413]"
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
      <div className="grid gap-px border border-[#DAD6CC] bg-[#DAD6CC] md:grid-cols-3">
        <section className="bg-[#FAF8F4] p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
            01 — Introduction
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#141413]/85">
            {cs.overview}
          </p>
        </section>

        <section className="bg-[#FAF8F4] p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
            02 — Problem
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#141413]/85">
            {cs.problem}
          </p>
        </section>

        <section className="bg-[#FAF8F4] p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
            03 — Solution
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#141413]/85">
            {cs.solution}
          </p>
        </section>
      </div>

      {/* 04 Architecture & Data Flow */}
      <section className="space-y-5">
        <MaskedTextReveal trigger="inView" durationMs={360} yPx={8}>
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A82E12]">
            04 — Architecture &amp; Data Flow
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#5E5C57]">
            {cs.architectureSummary}
          </p>
        </MaskedTextReveal>

        <ArchitectureDiagram
          title={`${project.name} System Architecture`}
          nodes={cs.architectureNodes}
          edges={cs.architectureEdges}
          dataFlow={cs.dataFlow}
        />

        <div className="rounded-sm border border-[#DAD6CC] bg-[#EFECE3] p-5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#141413]">
            End-to-End Data Movement
          </p>
          <ol className="mt-3 grid gap-2 font-mono text-xs text-[#141413]/85 sm:grid-cols-2">
            {cs.dataFlow.map((step) => (
              <li
                key={step}
                className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] px-3.5 py-2.5"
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
          className={`space-y-5 rounded-sm border p-6 sm:p-8 ${
            useDarkPlate
              ? "border-[#141413] bg-[#141413] text-[#FAF8F4]"
              : "border-[#DAD6CC] bg-[#FAF8F4] text-[#141413]"
          }`}
        >
          <MaskedTextReveal trigger="inView" durationMs={340} yPx={6}>
            <div className="flex flex-wrap items-end justify-between gap-2 border-b pb-3 border-current/15">
              <h2
                className={`font-mono text-[11px] font-semibold uppercase tracking-[0.2em] ${
                  useDarkPlate ? "text-[#C8F135]" : "text-[#A82E12]"
                }`}
              >
                Exhibition Plate — Verified Screenshots &amp; Assets
              </h2>
              <span
                className={`font-mono text-[10px] uppercase tracking-wider ${
                  useDarkPlate ? "text-[#B5B2AA]" : "text-[#5E5C57]"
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
                className={`overflow-hidden rounded-sm border p-3 ${
                  useDarkPlate
                    ? "border-[#2E2D2A] bg-[#1E1D1B]"
                    : "border-[#DAD6CC] bg-[#EFECE3]"
                }`}
              >
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden rounded-sm border ${
                    useDarkPlate
                      ? "border-[#2E2D2A] bg-[#0F0F0E]"
                      : "border-[#DAD6CC] bg-[#FAF8F4]"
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
                    useDarkPlate ? "text-[#C9C6BE]" : "text-[#5E5C57]"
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
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A82E12]">
          05 — Technology Stack &amp; Rationale
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {cs.technologyDetails.map((t) => (
            <div
              key={t.area}
              className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-5"
            >
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A82E12]">
                {t.area}
              </div>
              <div className="mt-1 font-sans text-sm font-bold text-[#141413]">
                {t.stack}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5E5C57]">
                {t.rationale}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 06 Implemented Features & 07 Engineering Decisions */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
            06 — Implemented Features
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#141413]/85">
            {cs.keyFeatures.map((f) => (
              <li key={f} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E84A27]" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
            07 — Engineering Decisions
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#141413]/85">
            {cs.myImplementation.map((m) => (
              <li key={m} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#141413]" />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 08 Technical Challenges & 09 Trade-Offs */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="space-y-3 rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
            08 — Technical Challenges
          </h2>
          <div className="space-y-3">
            {cs.challenges.map((c) => (
              <div
                key={c.challenge}
                className="rounded-sm border border-[#DAD6CC] bg-[#EFECE3] p-4"
              >
                <h3 className="font-sans text-sm font-bold text-[#141413]">
                  {c.challenge}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5E5C57]">
                  {c.resolution}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3 rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141413]">
            09 — Architectural Trade-Offs
          </h2>
          <ul className="space-y-2.5 text-xs leading-relaxed text-[#141413]/85">
            {cs.tradeOffs.map((t) => (
              <li
                key={t}
                className="rounded-sm border border-[#DAD6CC] bg-[#EFECE3] p-3.5"
              >
                {t}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 10 Testing & Results + 11 Limitations & Future Improvements */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-sm border border-[#141413] bg-[#141413] p-6 text-[#FAF8F4]">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8F135]">
            10 — Testing &amp; Verified Results
          </h2>
          <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#E6E3DC]">
            {cs.testingAndResults.map((r) => (
              <li key={r} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#C8F135]" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
            11 — Limitations &amp; Future Improvements
          </h2>
          <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#5E5C57]">
            {cs.limitationsAndNextSteps.map((l) => (
              <li key={l} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#E84A27]" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 12 Repository, Demo & Playground Lab Links */}
      <section className="rounded-sm border border-[#141413] bg-[#EFECE3] p-6">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#141413]">
          12 — Repository, Demo &amp; Engineering Playground
        </h2>
        <p className="mt-2 max-w-3xl text-xs leading-relaxed text-[#5E5C57]">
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
