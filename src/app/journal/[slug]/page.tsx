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
  if (!article) return buildMetadata({ title: "Article Not Found" });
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
    <article className="mx-auto max-w-3xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      {/* Top Return Navigation */}
      <div>
        <TextHoverLink
          href="/journal"
          className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5E5C57] hover:text-[#A82E12]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <VariableText>Back to Engineering Journal</VariableText>
        </TextHoverLink>

        {/* Article Masthead */}
        <header className="mt-6 border-b-2 border-[#141413] pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
            <div className="flex items-center gap-3 text-[#A82E12]">
              <TextScramble
                text={`Essay 0${index + 1}`}
                trigger="mount"
                durationMs={260}
              />
              <span aria-hidden="true" className="text-[#595751]">·</span>
              <span className="text-[#5E5C57]">{article.date}</span>
              <span aria-hidden="true" className="text-[#595751]">·</span>
              <span className="text-[#5E5C57]">{article.readTime}</span>
            </div>

            {article.relatedProjectSlug && article.relatedProjectName && (
              <Link
                href={`/projects/${article.relatedProjectSlug}`}
                className="inline-flex items-center gap-1 text-[#A82E12] hover:underline"
              >
                <span>{article.relatedProjectName}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          <KineticHeadline
            as="h1"
            ariaLabel={article.title}
            trigger="mount"
            wordStaggerMs={26}
            className="mt-4 font-serif text-4xl leading-[1.06] tracking-tight text-[#141413] sm:text-5xl"
            segments={[{ text: article.title }]}
          />
          <MaskedTextReveal trigger="mount" delayMs={80} yPx={8}>
            <p className="mt-5 font-serif text-xl italic leading-[1.45] text-[#5E5C57] sm:text-[22px]">
              {article.summary}
            </p>
          </MaskedTextReveal>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {article.tags.map((t) => (
              <span
                key={t}
                className="border border-[#DAD6CC] bg-[#FAF8F4] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#5E5C57]"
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
          className="border border-[#DAD6CC] bg-[#FAF8F4] p-5 sm:p-6"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A82E12]">
            Architecture Pipeline · System Flow
          </p>
          <div className="mt-4 grid gap-px border border-[#DAD6CC] bg-[#DAD6CC] sm:grid-cols-2 md:grid-cols-3">
            {article.diagramSteps.map((step) => (
              <div key={step.stage} className="bg-[#FAF8F4] p-3.5">
                <div className="font-mono text-[11px] font-semibold text-[#141413]">
                  {step.stage}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#5E5C57]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Charcoal Code Exhibition Block */}
      {article.codeSnippet && (
        <section
          aria-label="Representative code snippet"
          className="overflow-hidden border border-[#141413] bg-[#141413]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#32312E] bg-[#1C1B19] px-4 py-2.5 font-mono text-[11px]">
            <span className="truncate text-[#DAD6CC]">
              {article.codeSnippet.filename}
            </span>
            <span className="shrink-0 bg-[#C8F135] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#141413]">
              {article.codeSnippet.language}
            </span>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#F6F3EC] sm:p-5">
            <code>{article.codeSnippet.code}</code>
          </pre>
        </section>
      )}

      {/* Magazine Essay Body */}
      <div className="divide-y divide-[#DAD6CC] border-t border-b border-[#DAD6CC]">
        {orderedSections.map((sec, idx) => (
          <section key={sec.heading} className="py-7">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-[#A82E12]">
                0{idx + 1}
              </span>
              <h2 className="font-serif text-2xl leading-tight text-[#141413] sm:text-[26px]">
                {sec.heading}
              </h2>
            </div>
            <p className="mt-3 text-[15px] leading-[1.8] text-[#2A2927]">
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
            className="group border border-[#DAD6CC] bg-[#FAF8F4] p-5 transition-colors hover:border-[#141413]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5E5C57]">
              <ArrowLeft className="h-3 w-3" />
              <span>Previous Essay</span>
            </span>
            <p className="mt-2 font-serif text-xl leading-snug text-[#141413] transition-colors group-hover:text-[#A82E12]">
              {prevArticle.title}
            </p>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {nextArticle && (
          <Link
            href={`/journal/${nextArticle.slug}`}
            className="group border border-[#DAD6CC] bg-[#FAF8F4] p-5 transition-colors hover:border-[#141413] sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5E5C57]">
              <span>Next Essay</span>
              <ArrowRight className="h-3 w-3" />
            </span>
            <p className="mt-2 font-serif text-xl leading-snug text-[#141413] transition-colors group-hover:text-[#A82E12]">
              {nextArticle.title}
            </p>
          </Link>
        )}
      </nav>
    </article>
  );
}
