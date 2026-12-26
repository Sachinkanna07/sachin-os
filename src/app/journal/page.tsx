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
    <div className="mx-auto max-w-[1440px] space-y-16 px-4 py-12 md:px-6 lg:space-y-20 lg:px-8 lg:py-16">
      {/* Editorial Masthead */}
      <header className="border-b-2 border-[#0F141C] pb-8">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#CBD2DF] bg-[#FFFFFF] px-3 py-1 text-[#0F141C]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#C8320F]"
              aria-hidden="true"
            />
            <TextScramble
              text="06 // THE ENGINEERING JOURNAL"
              trigger="mount"
              durationMs={260}
            />
          </span>
          <span className="text-[#46505E]">
            {published.length} Published · {planned.length} Planned
          </span>
        </div>

        <KineticHeadline
          as="h1"
          ariaLabel="Architecture Notes, Diagrams & Trade-Offs"
          trigger="mount"
          wordStaggerMs={28}
          className="mt-4 max-w-4xl font-display text-[clamp(2.25rem,4.2vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#0F141C]"
          segments={[
            { text: "Architecture Notes," },
            {
              text: "Diagrams",
              className: "font-serif font-normal italic text-[#0035C5]",
            },
            { text: "& Trade-Offs" },
          ]}
        />

        <MaskedTextReveal trigger="mount" delayMs={70} yPx={8}>
          <p className="mt-5 max-w-2xl text-[15px] leading-[1.68] text-[#46505E]">
            Grounded write-ups covering local-first AI memory, hybrid retrieval,
            policy gateways, marketplace checkout idempotency, Android custom
            claims, and cybersecurity monitoring—paired with flow diagrams and
            representative repository code.
          </p>
        </MaskedTextReveal>
      </header>

      {/* Published Articles */}
      <section aria-labelledby="published-heading" className="space-y-10">
        <div className="flex items-baseline justify-between border-b border-[#CBD2DF] pb-3">
          <h2
            id="published-heading"
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F141C]"
          >
            Published Essays ({published.length})
          </h2>
          <span className="font-mono text-[11px] text-[#46505E]">
            Reverse Chronological
          </span>
        </div>

        {/* Lead Essay Feature */}
        {leadArticle && (
          <article className="rounded border border-[#CBD2DF] border-t-[3px] border-t-[#0047FF] bg-[#FFFFFF] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em]">
              <span className="inline-flex items-center gap-2 text-[#0035C5]">
                <span className="rounded bg-[#0F141C] px-2.5 py-0.5 text-[10px] text-[#7AA2FF]">
                  Featured · 01
                </span>
                <span>{leadArticle.date}</span>
                <span aria-hidden="true" className="text-[#46505E]">
                  ·
                </span>
                <span className="text-[#46505E]">{leadArticle.readTime}</span>
              </span>
            </div>

            <Link href={`/journal/${leadArticle.slug}`} className="group block">
              <h3 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.625rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#0F141C] transition-colors group-hover:text-[#0035C5]">
                {leadArticle.title}
              </h3>
            </Link>
            <p className="mt-4 max-w-3xl text-[16px] leading-[1.7] text-[#46505E]">
              {leadArticle.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#CBD2DF] pt-5">
              <div className="flex flex-wrap gap-1.5">
                {leadArticle.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-[#CBD2DF] bg-[#E8ECF2] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0F141C]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-4 font-mono text-xs font-semibold">
                {leadArticle.relatedProjectSlug &&
                  leadArticle.relatedProjectName && (
                    <Link
                      href={`/projects/${leadArticle.relatedProjectSlug}`}
                      className="inline-flex items-center gap-1 text-[#46505E] transition-colors hover:text-[#0035C5]"
                    >
                      <span>{leadArticle.relatedProjectName}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                <Link
                  href={`/journal/${leadArticle.slug}`}
                  className="swiss-btn-primary inline-flex min-h-[44px] items-center gap-1.5 bg-[#0047FF] px-4 py-2 text-[11px] uppercase tracking-[0.12em] text-[#FFFFFF]"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Read Essay</span>
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* Broadsheet List for Remaining Published Essays */}
        <div className="divide-y divide-[#CBD2DF] rounded border border-[#CBD2DF] bg-[#FFFFFF] px-5 sm:px-8">
          {restArticles.map((article, idx) => (
            <article
              key={article.slug}
              className="grid gap-5 py-7 md:grid-cols-12 md:items-start md:gap-8"
            >
              <div className="flex flex-wrap items-baseline gap-2 font-mono text-xs font-semibold md:col-span-3">
                <span className="text-[#0035C5]">
                  0{idx + 2} · {article.date}
                </span>
                <span aria-hidden="true" className="text-[#46505E]">
                  ·
                </span>
                <span className="text-[#46505E]">{article.readTime}</span>
              </div>

              <div className="space-y-3 md:col-span-9">
                <Link href={`/journal/${article.slug}`} className="group block">
                  <h3 className="font-display text-2xl font-bold leading-[1.15] tracking-[-0.02em] text-[#0F141C] transition-colors group-hover:text-[#0035C5] sm:text-3xl">
                    <VariableText>{article.title}</VariableText>
                  </h3>
                </Link>
                <p className="max-w-[70ch] text-[15px] leading-[1.68] text-[#46505E]">
                  {article.summary}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {article.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-[#CBD2DF] bg-[#F3F5F8] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#46505E]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-5 font-mono text-xs font-semibold">
                    {article.relatedProjectSlug &&
                      article.relatedProjectName && (
                        <TextHoverLink
                          href={`/projects/${article.relatedProjectSlug}`}
                          className="text-[#46505E] hover:text-[#0F141C]"
                        >
                          <span>{article.relatedProjectName}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </TextHoverLink>
                      )}
                    <TextHoverLink
                      href={`/journal/${article.slug}`}
                      className="text-[#0035C5]"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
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
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#CBD2DF] pb-3">
            <h2
              id="planned-heading"
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#46505E]"
            >
              Upcoming Topics — Drafting / Planned ({planned.length})
            </h2>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#46505E]">
              Not yet published
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {planned.map((article) => (
              <div
                key={article.slug}
                className="rounded border border-dashed border-[#0F141C]/35 bg-[#E8ECF2] p-5 sm:p-6"
              >
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#46505E]">
                  <Clock className="h-3.5 w-3.5 text-[#C8320F]" aria-hidden="true" />
                  <span>Planned Topic</span>
                </div>
                <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-[#0F141C]">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#46505E]">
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
