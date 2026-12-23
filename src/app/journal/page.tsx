import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { journalArticles } from "@/data/journal";
import { SectionReveal } from "@/components/motion/MotionPrimitives";
import {
  KineticHeadline,
  MaskedTextReveal,
  TextHoverLink,
  TextScramble,
  VariableText,
} from "@/components/motion/TypographyPrimitives";

export const metadata = buildMetadata({
  title: "Engineering Journal",
  description:
    "Technical engineering articles grounded in ContextOS, AgentShield, Giggle Gallery, Civora, and VSecure Networks cybersecurity training.",
  path: "/journal",
});

export default function JournalPage() {
  const published = journalArticles.filter((a) => a.status === "published");
  const planned = journalArticles.filter((a) => a.status === "planned");
  const [leadArticle, ...restArticles] = published;

  return (
    <div className="mx-auto max-w-5xl space-y-16 px-4 py-12 sm:px-6 sm:py-16 lg:space-y-20">
      {/* Editorial Masthead */}
      <header className="border-b-2 border-[#141413] pb-8">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.2em]">
          <span className="text-[#A82E12]">
            <TextScramble
              text="005 / THE ENGINEERING JOURNAL"
              trigger="mount"
              durationMs={320}
            />
          </span>
          <span className="text-[#5E5C57]">
            {published.length} Published · {planned.length} Planned
          </span>
        </div>
        <KineticHeadline
          as="h1"
          ariaLabel="Architecture Notes, Diagrams & Trade-Offs"
          trigger="mount"
          wordStaggerMs={28}
          className="mt-4 font-serif text-5xl leading-[1.02] tracking-tight text-[#141413] sm:text-6xl"
          segments={[
            { text: "Architecture Notes," },
            { text: "Diagrams", className: "italic" },
            { text: "& Trade-Offs" },
          ]}
        />
        <MaskedTextReveal trigger="mount" delayMs={90} yPx={8}>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#5E5C57]">
            Grounded write-ups covering local-first AI memory, hybrid retrieval,
            policy gateways, marketplace checkout idempotency, Android custom
            claims, and cybersecurity monitoring—paired with flow diagrams and
            representative repository code.
          </p>
        </MaskedTextReveal>
      </header>

      {/* Published Articles */}
      <section aria-labelledby="published-heading" className="space-y-10">
        <div className="flex items-baseline justify-between border-b border-[#DAD6CC] pb-3">
          <h2
            id="published-heading"
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#141413]"
          >
            Published Essays ({published.length})
          </h2>
          <span className="font-mono text-[11px] text-[#595751]">
            Reverse Chronological
          </span>
        </div>

        {/* Lead Essay Feature */}
        {leadArticle && (
          <article className="border border-[#141413] bg-[#FAF8F4] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
              <span className="inline-flex items-center gap-2 text-[#A82E12]">
                <span className="bg-[#141413] px-2 py-0.5 text-[10px] text-[#C8F135]">
                  Featured · 01
                </span>
                <span>{leadArticle.date}</span>
                <span aria-hidden="true" className="text-[#595751]">·</span>
                <span className="text-[#5E5C57]">{leadArticle.readTime}</span>
              </span>
            </div>

            <Link href={`/journal/${leadArticle.slug}`} className="group block">
              <h3 className="mt-4 font-serif text-3xl leading-[1.08] text-[#141413] transition-colors group-hover:text-[#A82E12] sm:text-4xl lg:text-[42px]">
                {leadArticle.title}
              </h3>
            </Link>
            <p className="mt-4 max-w-3xl text-[16px] leading-[1.7] text-[#2A2927]">
              {leadArticle.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#DAD6CC] pt-5">
              <div className="flex flex-wrap gap-1.5">
                {leadArticle.tags.map((t) => (
                  <span
                    key={t}
                    className="border border-[#DAD6CC] bg-[#EFECE3] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#5E5C57]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-5 font-mono text-xs">
                {leadArticle.relatedProjectSlug &&
                  leadArticle.relatedProjectName && (
                    <Link
                      href={`/projects/${leadArticle.relatedProjectSlug}`}
                      className="inline-flex items-center gap-1 text-[#5E5C57] transition-colors hover:text-[#141413]"
                    >
                      <span>{leadArticle.relatedProjectName}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                <Link
                  href={`/journal/${leadArticle.slug}`}
                  className="inline-flex items-center gap-1.5 bg-[#141413] px-4 py-2 text-[11px] uppercase tracking-wider text-[#FAF8F4] transition-colors hover:bg-[#B83214]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Read Essay</span>
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* Editorial Broadsheet List for Remaining Published Essays */}
        <div className="divide-y divide-[#DAD6CC] border-t border-b border-[#DAD6CC]">
          {restArticles.map((article, idx) => (
            <article
              key={article.slug}
              className="grid gap-5 py-7 md:grid-cols-12 md:items-start md:gap-8"
            >
              <div className="flex flex-wrap items-baseline gap-2 font-mono text-xs md:col-span-3">
                <span className="text-[#A82E12]">
                  0{idx + 2} · {article.date}
                </span>
                <span aria-hidden="true" className="text-[#595751]">·</span>
                <span className="text-[#595751]">{article.readTime}</span>
              </div>

              <div className="space-y-3 md:col-span-9">
                <Link href={`/journal/${article.slug}`} className="group block">
                  <h3 className="font-serif text-2xl leading-[1.15] text-[#141413] transition-colors group-hover:text-[#A82E12] sm:text-3xl">
                    <VariableText>{article.title}</VariableText>
                  </h3>
                </Link>
                <p className="text-[15px] leading-[1.68] text-[#5E5C57]">
                  {article.summary}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {article.tags.map((t) => (
                      <span
                        key={t}
                        className="border border-[#DAD6CC] bg-[#FAF8F4] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#5E5C57]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
                    {article.relatedProjectSlug &&
                      article.relatedProjectName && (
                        <TextHoverLink
                          href={`/projects/${article.relatedProjectSlug}`}
                          className="text-[#5E5C57] hover:text-[#141413]"
                        >
                          <span>{article.relatedProjectName}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </TextHoverLink>
                      )}
                    <TextHoverLink
                      href={`/journal/${article.slug}`}
                      className="text-[#A82E12]"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <VariableText>Read Article</VariableText>
                    </TextHoverLink>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Planned / Upcoming Topics */}
      <SectionReveal>
        <section aria-labelledby="planned-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DAD6CC] pb-3">
          <h2
            id="planned-heading"
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5E5C57]"
          >
            Upcoming Topics — Drafting / Planned ({planned.length})
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#595751]">
            Not yet published
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {planned.map((article) => (
            <div
              key={article.slug}
              className="border border-dashed border-[#A8A49B] bg-[#EFECE3] p-5 sm:p-6"
            >
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5E5C57]">
                <Clock className="h-3.5 w-3.5 text-[#A82E12]" />
                <span>Planned Topic</span>
              </div>
              <h3 className="mt-2.5 font-serif text-xl leading-snug text-[#141413]">
                {article.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5E5C57]">
                {article.summary}
              </p>
            </div>
          ))}
        </div>
      </section>
      </SectionReveal>
    </div>
  );
}
