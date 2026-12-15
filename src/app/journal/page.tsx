import Link from "next/link";
import { BookOpen, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { journalArticles } from "@/data/journal";

export const metadata = buildMetadata({
  title: "Engineering Journal",
  description:
    "Technical notes documenting architecture, experiments, limitations, and engineering decisions across ContextOS, AgentShield, and cybersecurity.",
  path: "/journal",
});

export default function JournalPage() {
  const published = journalArticles.filter((a) => a.status === "published");
  const planned = journalArticles.filter((a) => a.status === "planned");

  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-[#253247] pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
          ENGINEERING JOURNAL · ARCHITECTURE LOGS
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
          Engineering Notes &amp; Trade-Offs
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#94A3B8]">
          Structured write-ups following an 8-part engineering template:
          context, problem, investigation, implementation, technical decisions,
          results, limitations, and lessons learned.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
          Published Articles ({published.length})
        </h2>
        <div className="space-y-4">
          {published.map((article) => (
            <Link
              key={article.slug}
              href={`/journal/${article.slug}`}
              className="group block rounded-2xl border border-[#253247] bg-[#111B2C]/80 p-6 transition-colors hover:border-[#67E8F9]/60"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#94A3B8]">
                <span className="text-[#67E8F9]">{article.date}</span>
                <span>{article.readTime}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] group-hover:text-[#67E8F9]">
                {article.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                {article.summary}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {article.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-[#253247] bg-[#080D18] px-2 py-0.5 font-mono text-[11px] text-[#94A3B8]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#67E8F9]">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Read Article</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
          Upcoming Topics (Drafting / Planned)
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {planned.map((article) => (
            <div
              key={article.slug}
              className="rounded-xl border border-dashed border-[#253247] bg-[#080D18]/75 p-5"
            >
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#C4B5FD]">
                <Clock className="h-3.5 w-3.5" />
                <span>PLANNED</span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-[#F8FAFC]">
                {article.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                {article.summary}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
