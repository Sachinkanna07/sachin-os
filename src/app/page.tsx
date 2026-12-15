import Link from "next/link";
import { ArrowUpRight, Award, BookOpen, Download } from "lucide-react";
import { HeroSection } from "@/components/hero/HeroSection";
import { FlagshipShowcase } from "@/components/projects/FlagshipShowcase";
import { HomepagePlaygroundPreview } from "@/components/playgrounds/HomepagePlaygroundPreview";
import { EngineeringArchive } from "@/components/projects/EngineeringArchive";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { ContactPanel } from "@/components/contact/ContactPanel";
import { profile, SITE_URL } from "@/data/profile";
import { credentials, publishedPatent } from "@/data/credentials";
import { journalArticles } from "@/data/journal";
import { resumeTracks } from "@/data/resumes";

export default function HomePage() {
  const publishedArticles = journalArticles
    .filter((a) => a.status === "published")
    .slice(0, 3);

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: SITE_URL,
    email: `mailto:${profile.contact.email}`,
    jobTitle: profile.shortRole,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.education.institution,
    },
    sameAs: [
      profile.contact.github,
      profile.contact.linkedin,
      profile.contact.leetcode,
    ],
  };

  return (
    <div className="space-y-16 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* 1. Personal Hero & Portrait */}
      <HeroSection />

      {/* 2. Five-Flagship Systems Index & 3. Featured Project Showcase */}
      <FlagshipShowcase />

      {/* 4. Engineering Playground (5-Tab Compact Preview -> /systems) */}
      <HomepagePlaygroundPreview />

      {/* 5. Engineering Archive (Projects 06–11) */}
      <EngineeringArchive />

      {/* 6. Engineering Journey and Experience */}
      <section
        aria-labelledby="journey-heading"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
              ENGINEERING JOURNEY &amp; EXPERIENCE
            </p>
            <h2
              id="journey-heading"
              className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
            >
              Education, VSecure Internship &amp; Milestones
            </h2>
          </div>
          <Link
            href="/experience"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
          >
            <span>Open Full Timeline &amp; Internship Report</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <ExperienceTimeline compact={true} />
      </section>

      {/* 7. Technical Journal */}
      <section
        aria-labelledby="journal-heading"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
              ENGINEERING JOURNAL
            </p>
            <h2
              id="journal-heading"
              className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
            >
              Technical Articles &amp; Architectural Notes
            </h2>
          </div>
          <Link
            href="/journal"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
          >
            <span>Read All Articles</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {publishedArticles.map((post) => (
            <Link
              key={post.slug}
              href={`/journal/${post.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-[#263449] bg-[#121D2E]/85 p-5 transition-colors hover:border-[#67E8F9]/60"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-[#9AA9BD]">
                  <span className="text-[#67E8F9]">{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-[#F8FAFC] group-hover:text-[#67E8F9]">
                  {post.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                  {post.summary}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-[#67E8F9]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Read Note</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Credentials & Résumé Centre */}
      <section
        aria-labelledby="credentials-resume-heading"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Credentials & Patent Summary */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#263449] bg-[#121D2E]/85 p-6 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
                  CREDENTIALS &amp; PATENT RECORD
                </p>
                <Link
                  href="/credentials"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
                >
                  <span>Browse All {credentials.length}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <h2
                id="credentials-resume-heading"
                className="mt-1.5 font-display text-2xl font-bold text-[#F8FAFC]"
              >
                Verified Learning &amp; Patent Publication
              </h2>

              <div className="mt-4 rounded-xl border border-[#A78BFA]/40 bg-[#0E1625] p-4">
                <div className="font-mono text-[11px] uppercase text-[#EDE9FE]">
                  Published Patent Application · No.{" "}
                  {publishedPatent.applicationNumber}
                </div>
                <p className="mt-1 font-display text-base font-bold text-[#F8FAFC]">
                  {publishedPatent.title}
                </p>
                <p className="mt-1 text-xs text-[#9AA9BD]">
                  Published {publishedPatent.publicationDate} ·{" "}
                  {publishedPatent.status}
                </p>
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {credentials.slice(1, 5).map((c) => (
                  <div
                    key={c.id}
                    className="rounded-lg border border-[#263449] bg-[#080D18]/80 p-3 text-xs"
                  >
                    <div className="font-mono text-[10px] text-[#67E8F9]">
                      {c.category} · {c.date}
                    </div>
                    <div className="mt-1 font-semibold text-[#F8FAFC]">
                      {c.name}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#9AA9BD]">
                      {c.issuer}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-2">
              <Link
                href="/credentials"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#67E8F9] hover:underline"
              >
                <Award className="h-3.5 w-3.5" />
                <span>View 7 Organized Credential Categories</span>
              </Link>
            </div>
          </div>

          {/* 3-Track Résumé Centre Summary */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#263449] bg-[#0E1625] p-6 lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A78BFA]">
                RÉSUMÉ CENTRE
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F8FAFC]">
                Three Tailored ATS Editions
              </h3>
              <p className="mt-1 text-xs text-[#9AA9BD]">
                View printable HTML résumés or download verified 1-page PDFs
                tailored by engineering track.
              </p>

              <div className="mt-4 space-y-2.5">
                {resumeTracks.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#263449] bg-[#121D2E]/80 px-3.5 py-3"
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-[#67E8F9]">
                        {t.index} · {t.badge}
                      </div>
                      <div className="truncate font-display text-sm font-bold text-[#F8FAFC]">
                        {t.title}
                      </div>
                    </div>
                    <a
                      href={t.fileUrl}
                      download={t.filename}
                      aria-label={`Download ${t.title} PDF`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#67E8F9] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#080D18] hover:bg-[#a5f3fc]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>PDF</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <Link
                href="/resume"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#263449] bg-[#121D2E] px-4 py-2.5 font-mono text-xs font-semibold text-[#F8FAFC] hover:border-[#67E8F9]/60"
              >
                <span>Open Interactive HTML &amp; Print Résumé Viewer</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Contact */}
      <section
        aria-labelledby="contact-heading"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="mb-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
            CONTACT
          </p>
          <h2
            id="contact-heading"
            className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
          >
            Connect &amp; Collaborate
          </h2>
        </div>
        <ContactPanel />
      </section>
    </div>
  );
}
