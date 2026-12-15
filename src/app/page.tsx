import Link from "next/link";
import { ArrowUpRight, Award, BookOpen, Compass, Cpu, FileCheck2 } from "lucide-react";
import { HeroSection } from "@/components/hero/HeroSection";
import { EngineeringControlCentre } from "@/components/dashboard/EngineeringControlCentre";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { ContactPanel } from "@/components/contact/ContactPanel";
import { profile, SITE_URL } from "@/data/profile";
import { domainEvidence } from "@/data/skills";
import { credentials, publishedPatent } from "@/data/credentials";
import { journalArticles } from "@/data/journal";

export default function HomePage() {
  const featuredCredentials = credentials.slice(0, 6);
  const publishedArticles = journalArticles.filter((a) => a.status === "published");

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
    <div className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      {/* Section B — Hero */}
      <HeroSection />

      {/* Section C — Engineering Control Centre */}
      <EngineeringControlCentre />

      {/* Section D — About Me */}
      <section
        aria-labelledby="about-heading"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
      >
        <div className="rounded-2xl border border-[#253247] bg-[#111B2C]/75 p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#253247] pb-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
                SECTION 02 · ABOUT &amp; DIRECTION
              </p>
              <h2
                id="about-heading"
                className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
              >
                Engineering Identity &amp; Philosophy
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
            >
              <span>Full Academic &amp; Profile Details</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <p className="mt-5 text-base leading-relaxed text-[#CBD5E1]">
            {profile.about.intro}
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[#253247] bg-[#080D18]/80 p-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase text-[#67E8F9]">
                <Compass className="h-3.5 w-3.5" />
                <span>Academic Base</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-[#F8FAFC]">
                {profile.education.institution}
              </p>
              <p className="mt-1 text-xs text-[#94A3B8]">
                {profile.education.degree} ({profile.education.period}) · CGPA{" "}
                {profile.education.cgpa} / {profile.education.scale}
              </p>
            </div>

            <div className="rounded-xl border border-[#253247] bg-[#080D18]/80 p-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase text-[#67E8F9]">
                <Cpu className="h-3.5 w-3.5" />
                <span>Engineering Focus</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                {profile.about.philosophy}
              </p>
            </div>

            <div className="rounded-xl border border-[#253247] bg-[#080D18]/80 p-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase text-[#8B5CF6]">
                <FileCheck2 className="h-3.5 w-3.5" />
                <span>AI-Assisted Workflow</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                {profile.about.aiWorkflow}
              </p>
            </div>

            <div className="rounded-xl border border-[#253247] bg-[#080D18]/80 p-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase text-[#67E8F9]">
                <ArrowUpRight className="h-3.5 w-3.5" />
                <span>Career Trajectory</span>
              </div>
              <p className="mt-2 font-mono text-xs font-semibold text-[#F8FAFC]">
                {profile.careerDirection.join(" → ")}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                {profile.about.longTermGoal}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section E — Featured Projects (Level 1 + Level 2) */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <ProjectShowcase showArchive={false} />
      </section>

      {/* Section F — Technical Expertise (Evidence-Backed) */}
      <section
        aria-labelledby="expertise-heading"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
              SECTION 04 · EVIDENCE-BACKED CAPABILITIES
            </p>
            <h2
              id="expertise-heading"
              className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
            >
              Technical Expertise
            </h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Developing practical engineering experience anchored in shipped
              repositories and internship training—no arbitrary skill percentages.
            </p>
          </div>
          <Link
            href="/about#skills"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
          >
            <span>Full Used vs Studied Inventory</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#253247] bg-[#111B2C]/80">
          <div className="grid divide-y divide-[#253247] md:grid-cols-5 md:divide-x md:divide-y-0">
            {domainEvidence.map((item) => (
              <div key={item.domain} className="p-5">
                <div className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
                  {item.domain}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                  {item.focus}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.evidence.map((ev) => (
                    <span
                      key={ev}
                      className="rounded border border-[#253247] bg-[#080D18] px-2 py-0.5 font-mono text-[11px] text-[#F8FAFC]"
                    >
                      {ev}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section G — Experience */}
      <section
        aria-labelledby="experience-heading"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
      >
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
              SECTION 05 · INDUSTRY TRAINING
            </p>
            <h2
              id="experience-heading"
              className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
            >
              Internship Experience
            </h2>
          </div>
          <Link
            href="/experience"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
          >
            <span>Open Dedicated /experience Page</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <ExperienceSection />
      </section>

      {/* Section H — Credentials & Patent Preview */}
      <section
        aria-labelledby="credentials-heading"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
              SECTION 06 · VERIFIED CREDENTIALS &amp; IP
            </p>
            <h2
              id="credentials-heading"
              className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
            >
              Courses, Badges, Simulations &amp; Patent Publication
            </h2>
          </div>
          <Link
            href="/credentials"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
          >
            <span>Browse All {credentials.length} Credentials</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mb-5 rounded-xl border border-[#8B5CF6]/40 bg-[#111B2C]/85 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#C4B5FD]">
              PUBLISHED PATENT APPLICATION · NO. {publishedPatent.applicationNumber}
            </span>
            <a
              href={publishedPatent.documentFile}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-[#67E8F9] hover:underline"
            >
              View Official IPO Journal PDF ↗
            </a>
          </div>
          <h3 className="mt-2 font-display text-lg font-bold text-[#F8FAFC]">
            {publishedPatent.title}
          </h3>
          <p className="mt-1 text-xs text-[#94A3B8]">
            Filed {publishedPatent.filingDate} · Published {publishedPatent.publicationDate} ({publishedPatent.journalRef}) · {publishedPatent.status}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCredentials.map((cred) => (
            <div
              key={cred.id}
              className="flex flex-col justify-between rounded-xl border border-[#253247] bg-[#111B2C]/70 p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase">
                  <span className="text-[#67E8F9]">{cred.type}</span>
                  <span className="text-[#94A3B8]">{cred.date}</span>
                </div>
                <h3 className="mt-1.5 text-sm font-semibold text-[#F8FAFC]">
                  {cred.name}
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  {cred.issuer}
                  {cred.result ? ` · ${cred.result}` : ""}
                </p>
              </div>
              {cred.certificateFile && (
                <a
                  href={cred.certificateFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-[#67E8F9] hover:underline"
                >
                  <Award className="h-3.5 w-3.5" />
                  <span>Open Document</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Section I — Engineering Journal */}
      <section
        aria-labelledby="journal-heading"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
              SECTION 07 · ENGINEERING JOURNAL
            </p>
            <h2
              id="journal-heading"
              className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
            >
              Architecture Notes &amp; Technical Logs
            </h2>
          </div>
          <Link
            href="/journal"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
          >
            <span>Open Engineering Journal</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {publishedArticles.map((post) => (
            <Link
              key={post.slug}
              href={`/journal/${post.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-[#253247] bg-[#111B2C]/75 p-5 transition-colors hover:border-[#67E8F9]/60"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-[#94A3B8]">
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
                <span>Read Engineering Note</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Section J — Contact */}
      <section
        aria-labelledby="contact-heading"
        className="mx-auto max-w-6xl px-4 pt-12 sm:px-6"
      >
        <div className="mb-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
            SECTION 08 · CONTACT
          </p>
          <h2
            id="contact-heading"
            className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
          >
            Get in Touch
          </h2>
        </div>
        <ContactPanel />
      </section>
    </div>
  );
}
