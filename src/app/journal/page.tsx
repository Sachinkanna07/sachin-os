import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { journalArticles } from "@/data/journal";

export const metadata = buildMetadata({
  title: "Engineering Journal",
  description:
    "Technical engineering articles grounded in ContextOS, AgentShield, Giggle Gallery, Civora, and VSecure Networks cybersecurity training.",
  path: "/journal",
});

export default function JournalPage() {
  const published = journalArticles.filter((a) => a.status === "published");
  const planned = journalArticles.filter((a) => a.status === "planned");

  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-[#263449] pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
          ENGINEERING JOURNAL · ARCHITECTURE &amp; LEARNING LOGS
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
          Engineering Notes, Diagrams &amp; Trade-Offs
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#9AA9BD]">
          Grounded write-ups covering local-first AI memory, hybrid retrieval,
          policy gateways, marketplace checkout idempotency, Android custom
          claims, and cybersecurity monitoring—paired with flow diagrams and
          representative repository code.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
          Published Articles ({published.length})
        </h2>
        <div className="space-y-4">
          {published.map((article) => (
            <article
              key={article.slug}
              className="rounded-2xl border border-[#263449] bg-[#121D2E]/85 p-6 transition-colors hover:border-[#67E8F9]/60"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#9AA9BD]">
                <span className="text-[#67E8F9]">{article.date}</span>
                <span>{article.readTime}</span>
              </div>
              <Link href={`/journal/${article.slug}`} className="group block">
                <h3 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] group-hover:text-[#67E8F9]">
                  {article.title}
                </h3>
              </Link>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                {article.summary}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {article.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-[#263449] bg-[#080D18] px-2 py-0.5 font-mono text-[11px] text-[#9AA9BD]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
                  {article.relatedProjectSlug && article.relatedProjectName && (
                    <Link
                      href={`/projects/${article.relatedProjectSlug}`}
                      className="inline-flex items-center gap-1 text-[#A78BFA] hover:underline"
                    >
                      <span>{article.relatedProjectName}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                  <Link
                    href={`/journal/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-[#67E8F9] hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Read Article</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#9AA9BD]">
          Upcoming Topics (Drafting / Planned)
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {planned.map((article) => (
            <div
              key={article.slug}
              className="rounded-xl border border-dashed border-[#263449] bg-[#0E1625] p-5"
            >
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#EDE9FE]">
                <Clock className="h-3.5 w-3.5 text-[#A78BFA]" />
                <span>PLANNED</span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-[#F8FAFC]">
                {article.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#9AA9BD]">
                {article.summary}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
