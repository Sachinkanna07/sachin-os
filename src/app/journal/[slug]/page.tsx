import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { journalArticles } from "@/data/journal";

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
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
      <div>
        <Link
          href="/journal"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9AA9BD] hover:text-[#67E8F9]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Engineering Journal</span>
        </Link>

        <header className="mt-5 border-b border-[#263449] pb-6">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#67E8F9]">
            <span>{article.date}</span>
            <span>·</span>
            <span className="text-[#9AA9BD]">{article.readTime}</span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-3 text-base text-[#CBD5E1]">{article.summary}</p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {article.tags.map((t) => (
                <span
                  key={t}
                  className="rounded border border-[#263449] bg-[#121D2E] px-2.5 py-0.5 font-mono text-[11px] text-[#9AA9BD]"
                >
                  {t}
                </span>
              ))}
            </div>

            {article.relatedProjectSlug && article.relatedProjectName && (
              <Link
                href={`/projects/${article.relatedProjectSlug}`}
                className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
              >
                <span>{article.relatedProjectName}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </header>
      </div>

      {article.diagramSteps && article.diagramSteps.length > 0 && (
        <section
          aria-label="Architecture pipeline flow"
          className="rounded-xl border border-[#263449] bg-[#0E1625] p-5"
        >
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#67E8F9]">
            System Flow Diagram
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3">
            {article.diagramSteps.map((step) => (
              <div
                key={step.stage}
                className="rounded-lg border border-[#263449] bg-[#121D2E] p-3"
              >
                <div className="font-mono text-[11px] font-semibold text-[#67E8F9]">
                  {step.stage}
                </div>
                <p className="mt-1 text-xs text-[#CBD5E1]">{step.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {article.codeSnippet && (
        <section
          aria-label="Representative code snippet"
          className="overflow-hidden rounded-xl border border-[#263449] bg-[#080D18]"
        >
          <div className="flex items-center justify-between border-b border-[#263449] bg-[#0E1625] px-4 py-2 font-mono text-[11px] text-[#9AA9BD]">
            <span>{article.codeSnippet.filename}</span>
            <span className="uppercase text-[#67E8F9]">
              {article.codeSnippet.language}
            </span>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#E2E8F0]">
            <code>{article.codeSnippet.code}</code>
          </pre>
        </section>
      )}

      <div className="space-y-6">
        {orderedSections.map((sec) => (
          <section
            key={sec.heading}
            className="rounded-xl border border-[#263449] bg-[#121D2E]/85 p-5 sm:p-6"
          >
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
              ## {sec.heading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
              {sec.body}
            </p>
          </section>
        ))}
      </div>

      {/* Article Navigation */}
      <nav
        aria-label="Article navigation"
        className="grid gap-4 border-t border-[#263449] pt-6 sm:grid-cols-2"
      >
        {prevArticle ? (
          <Link
            href={`/journal/${prevArticle.slug}`}
            className="rounded-xl border border-[#263449] bg-[#0E1625] p-4 transition-colors hover:border-[#67E8F9]/60"
          >
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#9AA9BD]">
              <ArrowLeft className="h-3 w-3" />
              <span>Previous Article</span>
            </span>
            <p className="mt-1 font-display text-sm font-bold text-[#F8FAFC]">
              {prevArticle.title}
            </p>
          </Link>
        ) : (
          <div />
        )}

        {nextArticle && (
          <Link
            href={`/journal/${nextArticle.slug}`}
            className="rounded-xl border border-[#263449] bg-[#0E1625] p-4 text-right transition-colors hover:border-[#67E8F9]/60"
          >
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#9AA9BD]">
              <span>Next Article</span>
              <ArrowRight className="h-3 w-3" />
            </span>
            <p className="mt-1 font-display text-sm font-bold text-[#F8FAFC]">
              {nextArticle.title}
            </p>
          </Link>
        )}
      </nav>
    </article>
  );
}
