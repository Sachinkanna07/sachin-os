import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, GraduationCap, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { profile, SITE_URL } from "@/data/profile";
import { domainEvidence, skillInventory } from "@/data/skills";
import { SectionReveal } from "@/components/motion/MotionPrimitives";
import {
  KineticHeadline,
  MaskedTextReveal,
  SectionHeadingReveal,
  TextHoverLink,
  TextScramble,
  VariableText,
} from "@/components/motion/TypographyPrimitives";

export const metadata = buildMetadata({
  title: "About & Education",
  description:
    "Personal engineering monograph, KPRIET academic record, AI-assisted accountability statement, and project-backed skills ledger of Sachin Kanna M.",
  path: "/about",
});

export default function AboutPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: SITE_URL,
    contactPoint: {
      "@type": "ContactPoint",
      url: `${SITE_URL}/contact`,
      contactType: "inquiries",
    },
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
    <div className="mx-auto max-w-[1440px] space-y-16 px-4 py-12 md:px-6 lg:space-y-24 lg:px-8 lg:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* 01. Asymmetric Swiss Monograph Masthead & Framed Exhibition Portrait */}
      <header className="grid gap-10 border-b border-[#CBD2DF] pb-14 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CBD2DF] bg-[#FFFFFF] px-3 py-1 text-[#0F141C]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#C8320F]"
                aria-hidden="true"
              />
              <TextScramble
                text="03 // ABOUT & ENGINEERING PHILOSOPHY"
                trigger="mount"
                durationMs={260}
              />
            </span>
            <span className="text-[#46505E]">{profile.location}</span>
          </div>

          <KineticHeadline
            as="h1"
            ariaLabel={`${profile.name} — Software Engineer & Applied AI Product Developer`}
            trigger="mount"
            wordStaggerMs={32}
            className="font-display text-[clamp(2.375rem,4.4vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#0F141C]"
            segments={[
              { text: "Sachin Kanna M —", by: "word" },
              {
                text: "engineering",
                className: "font-serif font-normal italic text-[#0035C5]",
              },
              { text: "reliable systems.", by: "word" },
            ]}
          />

          <MaskedTextReveal trigger="mount" delayMs={60} yPx={8}>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0035C5]">
              {profile.headline}
            </p>
          </MaskedTextReveal>

          <div className="max-w-[68ch] space-y-4 pt-1 text-[16px] leading-[1.68] text-[#0F141C]">
            <p className="text-lg font-medium leading-[1.58] text-[#0F141C]">
              {profile.about.intro}
            </p>
            <p className="text-[#46505E]">{profile.about.philosophy}</p>
            <p className="text-[#46505E]">{profile.about.longTermGoal}</p>
          </div>

          {/* Career Direction Progression */}
          <div className="border-t border-[#CBD2DF] pt-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#46505E]">
              Long-Term Engineering Trajectory
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs font-semibold text-[#0F141C]">
              {profile.careerDirection.map((step, i) => (
                <span key={step} className="inline-flex items-center gap-3">
                  <span
                    className={
                      i === profile.careerDirection.length - 1
                        ? "rounded border border-[#0047FF] bg-[#FFFFFF] px-2.5 py-1 text-[#0035C5]"
                        : "rounded border border-[#CBD2DF] bg-[#E8ECF2] px-2.5 py-1 text-[#0F141C]"
                    }
                  >
                    {step}
                  </span>
                  {i < profile.careerDirection.length - 1 && (
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#0047FF]"
                      aria-hidden="true"
                    />
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Exhibition Framed Portrait Plate (#0F141C) */}
        <figure className="lg:col-span-5">
          <div className="rounded border border-[#0F141C] bg-[#0F141C] p-3.5 sm:p-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded border border-[#273142] bg-[#161D28]">
              <Image
                src={profile.portrait}
                alt={`Studio portrait of ${profile.name}, B.E. Computer Science and Engineering student at ${profile.education.shortInstitution}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="mt-3.5 flex items-end justify-between gap-4 border-t border-[#273142] pt-3">
              <div>
                <p className="font-serif text-xl italic leading-tight text-[#F3F5F8]">
                  {profile.shortName}
                </p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#B3BDCC]">
                  {profile.education.shortInstitution} · {profile.education.period}
                </p>
              </div>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-[#273142] bg-[#161D28] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F3F5F8]"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#C8320F]"
                  aria-hidden="true"
                />
                <span>SEM 6</span>
              </span>
            </figcaption>
          </div>
        </figure>
      </header>

      {/* 02. Academic Foundation Band (Verified DigiLocker Sem I-III vs Self-Reported Sem 6) */}
      <section
        aria-labelledby="education-heading"
        className="rounded border border-[#CBD2DF] bg-[#FFFFFF]"
      >
        <div className="grid divide-y divide-[#CBD2DF] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          <div className="space-y-5 p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0035C5]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Academic Foundation · {profile.education.period}</span>
            </div>

            <MaskedTextReveal trigger="inView" durationMs={360} yPx={8}>
              <h2
                id="education-heading"
                className="font-display text-[clamp(1.75rem,2.5vw,2.25rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0F141C]"
              >
                {profile.education.institution}
              </h2>
            </MaskedTextReveal>

            <p className="text-[15px] text-[#46505E]">
              {profile.education.degree} · {profile.education.shortInstitution} ·{" "}
              {profile.education.location}
            </p>

            {/* Dual Verified / Self-Reported CGPA Ledger */}
            <div className="grid gap-4 border-t border-[#CBD2DF] pt-6 sm:grid-cols-2">
              <div className="rounded border border-[#CBD2DF] bg-[#E8ECF2] p-4">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0035C5]">
                  <span>DigiLocker Verified (Sem I–III)</span>
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold tabular-nums leading-none text-[#0F141C]">
                    {profile.education.cgpaVerifiedSem3}
                  </span>
                  <span className="font-mono text-xs text-[#46505E]">
                    / {profile.education.scale} CGPA
                  </span>
                </div>
                <p className="mt-2 font-mono text-[11px] text-[#46505E]">
                  SGPA: 8.333 · 7.714 · 8.304
                </p>
              </div>

              <div className="rounded border border-[#CBD2DF] bg-[#F3F5F8] p-4">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#46505E]">
                  Self-Reported ({profile.education.academicStatus})
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold tabular-nums leading-none text-[#0F141C]">
                    {profile.education.cgpa}
                  </span>
                  <span className="font-mono text-xs text-[#46505E]">
                    / {profile.education.scale} CGPA
                  </span>
                </div>
                <p className="mt-2 font-mono text-[11px] text-[#46505E]">
                  Current cumulative standing
                </p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#46505E]">
              {profile.education.cgpaVerificationNote}
            </p>
          </div>

          <div className="flex flex-col justify-between bg-[#F3F5F8] p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#46505E]">
                Prior Schooling (CBSE)
              </p>
              <div className="mt-5 divide-y divide-[#CBD2DF] border-y border-[#CBD2DF]">
                {profile.education.schooling.map((s) => (
                  <div key={s.level} className="py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#0F141C]">
                        {s.level}
                      </span>
                      <span className="font-display text-xl font-bold tabular-nums text-[#0035C5]">
                        {s.result.split(" ")[0]}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#46505E]">
                      {s.institution}, {s.location}
                    </p>
                    {s.result.includes("(") && (
                      <p className="mt-1 font-mono text-[11px] text-[#46505E]">
                        Note: {s.result}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 font-mono text-[11px] leading-relaxed text-[#46505E]">
              Summary academic record only; roll numbers, register IDs, and
              institutional email addresses are intentionally excluded from
              public routes.
            </p>
          </div>
        </div>
      </section>

      {/* 03. AI-Assisted Accountability Statement & Engineering Focus */}
      <section className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-4 rounded border border-[#CBD2DF] border-l-[3px] border-l-[#0047FF] bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-7">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0035C5]">
            Honest Engineering Disclosure
          </p>
          <h2 className="font-display text-2xl font-bold leading-[1.15] tracking-[-0.02em] text-[#0F141C] sm:text-3xl">
            AI-Assisted Workflow &amp;{" "}
            <span className="font-serif font-normal italic text-[#0035C5]">
              Direct Accountability
            </span>
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#0F141C]">
            {profile.about.aiWorkflow}
          </p>
          <p className="border-t border-[#CBD2DF] pt-4 text-sm leading-relaxed text-[#46505E]">
            Every architecture diagram, module boundary, benchmark number, and
            test outcome documented across SACHIN.OS traces directly to project
            codebases and verified records—with explicit caveats wherever tests
            are synthetic or third-party integrations run in sandbox/test mode.
          </p>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <p className="border-b border-[#CBD2DF] pb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#46505E]">
            Core Engineering Interests
          </p>
          <ol className="divide-y divide-[#CBD2DF] border-b border-[#CBD2DF]">
            {profile.about.interests.map((item, idx) => (
              <li key={item} className="flex items-start gap-4 py-4">
                <span className="font-mono text-xs font-semibold text-[#0035C5]">
                  0{idx + 1}
                </span>
                <span className="text-[15px] leading-snug text-[#0F141C]">
                  {item}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 04. Project-Backed Skills Ledger (Zero Self-Rated Bars) */}
      <SectionReveal>
        <section id="skills" aria-labelledby="skills-heading" className="space-y-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#CBD2DF] pb-5 md:flex-row md:items-end">
            <SectionHeadingReveal
              eyebrow="Evidence Ledger · Zero Self-Rated Bars"
              headingId="skills-heading"
              showRule
              titleClassName="mt-2 font-display text-[clamp(1.75rem,2.5vw,2.25rem)] font-bold leading-tight tracking-[-0.02em] text-[#0F141C]"
              title={
                <>
                  Project-Backed Skills vs.{" "}
                  <span className="font-serif font-normal italic text-[#0035C5]">
                    Studied &amp; Lab Exposure
                  </span>
                </>
              }
            />
            <p className="max-w-sm text-xs leading-relaxed text-[#46505E]">
              Technologies applied directly inside shipped or prototyped
              repositories are separated strictly from coursework and lab tools.
            </p>
          </div>

          {/* Column Headings (desktop) */}
          <div className="hidden grid-cols-12 gap-6 border-b border-[#0F141C] pb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#46505E] md:grid">
            <div className="col-span-3">Discipline</div>
            <div className="col-span-5">Applied in Projects</div>
            <div className="col-span-4">Studied / Course &amp; Lab Exposure</div>
          </div>

          <div className="divide-y divide-[#CBD2DF] border-b border-[#CBD2DF]">
            {skillInventory.map((group) => (
              <div
                key={group.category}
                className="grid gap-4 py-5 md:grid-cols-12 md:items-start md:gap-6"
              >
                <h3 className="font-display text-lg font-semibold text-[#0F141C] md:col-span-3">
                  {group.category}
                </h3>

                <div className="md:col-span-5">
                  <span className="mb-2 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0035C5] md:hidden">
                    Applied in Projects
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {group.usedInProjects.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#0F141C] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F141C]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-4">
                  <span className="mb-2 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#46505E] md:hidden">
                    Studied / Course &amp; Lab Exposure
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {group.studiedOrExposure.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#CBD2DF] bg-[#E8ECF2] px-2.5 py-1 font-mono text-[11px] text-[#46505E]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Domain Evidence Cross-Reference */}
          <div className="rounded border border-[#CBD2DF] bg-[#FFFFFF] p-6 sm:p-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0035C5]">
              Domain Evidence Cross-Reference
            </p>
            <div className="mt-4 divide-y divide-[#CBD2DF]">
              {domainEvidence.map((d) => (
                <div
                  key={d.domain}
                  className="grid gap-2 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <div className="font-display text-base font-semibold text-[#0F141C] sm:col-span-4">
                    {d.domain}
                  </div>
                  <div className="text-sm text-[#46505E] sm:col-span-5">
                    {d.evidence.join(" · ")}
                  </div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#46505E] sm:col-span-3 sm:text-right">
                    {d.levelNote}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/projects"
              className="swiss-btn-primary inline-flex min-h-[44px] items-center gap-2 bg-[#0047FF] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFFFF]"
            >
              <span>Explore All 11 Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/experience"
              className="inline-flex min-h-[44px] items-center gap-2 rounded border border-[#0F141C] bg-[#FFFFFF] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0F141C] transition-colors hover:bg-[#E8ECF2]"
            >
              <span>VSecure Internship</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <TextHoverLink
              href="/resume"
              className="inline-flex min-h-[44px] items-center gap-2 rounded border border-[#CBD2DF] bg-[#E8ECF2] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0F141C]"
            >
              <VariableText>Résumé Studio</VariableText>
            </TextHoverLink>
          </div>
        </section>
      </SectionReveal>
    </div>
  );
}
