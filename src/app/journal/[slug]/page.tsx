import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { journalArticles } from "@/data/journal";
import {
  KineticHeadline,
  MaskedTextReveal,
  TextHoverLink,
  TextScramble,
  VariableText,
} from "@/components/motion/TypographyPrimitives";

const publishedArticles = journalArticles.filter(
  (a) => a.status === "published"
);

export function generateStaticParams() {
  return publishedArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = publishedArticles.find((a) => a.slug === slug);
  if (!article) {
    return buildMetadata({
      title: "Article Not Found",
      path: "/journal",
    });
  }
  return buildMetadata({
    title: article.title,
    description: article.summary,
    path: `/journal/${article.slug}`,
  });
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = publishedArticles.findIndex((a) => a.slug === slug);
  const article = index >= 0 ? publishedArticles[index] : undefined;

  if (!article || !article.sections) {
    notFound();
  }

  const prevArticle = index > 0 ? publishedArticles[index - 1] : null;
  const nextArticle =
    index + 1 < publishedArticles.length ? publishedArticles[index + 1] : null;

  const orderedSections = [
    { heading: "Context", body: article.sections.context },
    { heading: "The Problem", body: article.sections.problem },
    { heading: "Investigation", body: article.sections.investigation },
    { heading: "Implementation", body: article.sections.implementation },
    { heading: "Technical Decisions", body: article.sections.technicalDecisions },
    { heading: "Results", body: article.sections.results },
    { heading: "Limitations", body: article.sections.limitations },
    { heading: "What I Learned", body: article.sections.learned },
  ];

  return (
    <div className="mx-auto max-w-[920px] px-4 py-10 sm:px-6 sm:py-14">
      {/* Opaque crisp #FFFFFF paper column masks global drafting grid lines for clean long-form reading */}
      <article className="space-y-10 rounded border border-[#CBD2DF] bg-[#FFFFFF] p-6 sm:p-10 lg:p-12">
        {/* Top Return Navigation & Article Masthead */}
        <div>
          <TextHoverLink
            href="/journal"
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#46505E] hover:text-[#0035C5]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <VariableText>Back to Engineering Journal</VariableText>
          </TextHoverLink>

          <header className="mt-6 border-b-2 border-[#0F141C] pb-8">
            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
              <div className="flex items-center gap-3 text-[#0035C5]">
                <TextScramble
                  text={`Essay 0${index + 1}`}
                  trigger="mount"
                  durationMs={240}
                />
                <span aria-hidden="true" className="text-[#46505E]">
                  ·
                </span>
                <span className="text-[#46505E]">{article.date}</span>
                <span aria-hidden="true" className="text-[#46505E]">
                  ·
                </span>
                <span className="text-[#46505E]">{article.readTime}</span>
              </div>

              {article.relatedProjectSlug && article.relatedProjectName && (
                <Link
                  href={`/projects/${article.relatedProjectSlug}`}
                  className="swiss-underline-link inline-flex items-center gap-1 text-[#0035C5]"
                >
                  <span>{article.relatedProjectName}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>

            <KineticHeadline
              as="h1"
              ariaLabel={article.title}
              trigger="mount"
              wordStaggerMs={24}
              className="mt-4 font-display text-[clamp(2rem,3.6vw,3.125rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#0F141C]"
              segments={[{ text: article.title }]}
            />

            <MaskedTextReveal trigger="mount" delayMs={60} yPx={8}>
              <p className="mt-5 font-serif text-xl italic leading-[1.45] text-[#46505E] sm:text-[22px]">
                {article.summary}
              </p>
            </MaskedTextReveal>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {article.tags.map((t) => (
                <span
                  key={t}
                  className="rounded border border-[#CBD2DF] bg-[#F3F5F8] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0F141C]"
                >
                  {t}
                </span>
              ))}
            </div>
          </header>
        </div>

        {/* System Flow Diagram Callout */}
        {article.diagramSteps && article.diagramSteps.length > 0 && (
          <section
            aria-label="Architecture pipeline flow"
            className="rounded border border-[#CBD2DF] bg-[#F3F5F8] p-5 sm:p-6"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
              Architecture Pipeline · System Flow
            </p>
            <div className="mt-4 grid gap-px overflow-hidden rounded border border-[#CBD2DF] bg-[#CBD2DF] sm:grid-cols-2 md:grid-cols-3">
              {article.diagramSteps.map((step) => (
                <div key={step.stage} className="bg-[#FFFFFF] p-3.5">
                  <div className="font-mono text-[11px] font-semibold text-[#0F141C]">
                    {step.stage}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#46505E]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Deep Graphite Code Exhibition Block (#0F141C) */}
        {article.codeSnippet && (
          <section
            aria-label="Representative code snippet"
            className="overflow-hidden rounded border border-[#0F141C] bg-[#0F141C]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#273142] bg-[#161D28] px-4 py-2.5 font-mono text-[11px]">
              <span className="truncate text-[#B3BDCC]">
                {article.codeSnippet.filename}
              </span>
              <span className="shrink-0 rounded border border-[#273142] bg-[#0F141C] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#7AA2FF]">
                {article.codeSnippet.language}
              </span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#F3F5F8] sm:p-5">
              <code>{article.codeSnippet.code}</code>
            </pre>
          </section>
        )}

        {/* Clean Long-Form Essay Body (<= 70ch measure, zero grid clutter) */}
        <div className="divide-y divide-[#CBD2DF] border-y border-[#CBD2DF]">
          {orderedSections.map((sec, idx) => (
            <section key={sec.heading} className="py-7">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] font-semibold text-[#0035C5]">
                  0{idx + 1}
                </span>
                <h2 className="font-display text-2xl font-bold leading-tight tracking-[-0.015em] text-[#0F141C]">
                  {sec.heading}
                </h2>
              </div>
              <p className="mt-3 max-w-[70ch] text-[16px] leading-[1.75] text-[#0F141C]">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        {/* Previous / Next Article Editorial Navigation */}
        <nav
          aria-label="Article navigation"
          className="grid gap-4 pt-2 sm:grid-cols-2"
        >
          {prevArticle ? (
            <Link
              href={`/journal/${prevArticle.slug}`}
              className="swiss-hover-lift group rounded border border-[#CBD2DF] bg-[#F3F5F8] p-5 transition-colors hover:border-[#0047FF] hover:bg-[#FFFFFF]"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#46505E]">
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                <span>Previous Essay</span>
              </span>
              <p className="mt-2 font-display text-lg font-bold leading-snug text-[#0F141C] transition-colors group-hover:text-[#0035C5]">
                {prevArticle.title}
              </p>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextArticle && (
            <Link
              href={`/journal/${nextArticle.slug}`}
              className="swiss-hover-lift group rounded border border-[#CBD2DF] bg-[#F3F5F8] p-5 transition-colors hover:border-[#0047FF] hover:bg-[#FFFFFF] sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#46505E]">
                <span>Next Essay</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
              <p className="mt-2 font-display text-lg font-bold leading-snug text-[#0F141C] transition-colors group-hover:text-[#0035C5]">
                {nextArticle.title}
              </p>
            </Link>
          )}
        </nav>
      </article>
    </div>
  );
}
