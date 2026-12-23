import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { profile, SITE_URL } from "@/data/profile";
import { domainEvidence, skillInventory } from "@/data/skills";
import { SectionReveal } from "@/components/motion/MotionPrimitives";
import {
  MaskedTextReveal,
  SectionHeadingReveal,
  SplitTextReveal,
  TextScramble,
} from "@/components/motion/TypographyPrimitives";

export const metadata = buildMetadata({
  title: "About & Education",
  description:
    "Personal essay, KPRIET academic background, AI-assisted engineering accountability statement, and project-backed skills ledger of Sachin Kanna M.",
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
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6 sm:py-16 lg:space-y-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />
      {/* Asymmetric Editorial Essay & Exhibition Portrait */}
      <header className="grid gap-10 border-b border-[#DAD6CC] pb-14 lg:grid-cols-12 lg:items-start lg:gap-14">
        <div className="space-y-6 lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A82E12]">
            <TextScramble
              text="003 / ABOUT & ENGINEERING PHILOSOPHY"
              trigger="mount"
              durationMs={320}
            />
          </p>
          <SplitTextReveal
            as="h1"
            text={profile.name}
            by="char"
            staggerMs={18}
            trigger="mount"
            className="font-serif text-5xl leading-[1.02] tracking-tight text-[#141413] sm:text-6xl lg:text-[68px]"
          />
          <MaskedTextReveal trigger="mount" delayMs={80} yPx={8}>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#595751]">
              {profile.headline}
            </p>
          </MaskedTextReveal>

          <div className="space-y-5 pt-2 text-[16px] leading-[1.78] text-[#2A2927]">
            <p className="font-serif text-2xl leading-[1.35] text-[#141413] sm:text-[26px]">
              {profile.about.intro}
            </p>
            <p>{profile.about.philosophy}</p>
            <p className="text-[#595751]">{profile.about.longTermGoal}</p>
          </div>

          {/* Direction Progression */}
          <div className="border-t border-[#DAD6CC] pt-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#595751]">
              Long-Term Engineering Trajectory
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-[#141413]">
              {profile.careerDirection.map((step, i) => (
                <span key={step} className="inline-flex items-center gap-3">
                  <span
                    className={
                      i === profile.careerDirection.length - 1
                        ? "border-b border-[#E84A27] pb-0.5 font-semibold"
                        : ""
                    }
                  >
                    {step}
                  </span>
                  {i < profile.careerDirection.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 text-[#E84A27]" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Exhibition Framed Portrait */}
        <figure className="lg:col-span-5">
          <div className="border border-[#141413] bg-[#141413] p-3.5 sm:p-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#242321]">
              <Image
                src={profile.portrait}
                alt={`Studio portrait of ${profile.name}, B.E. Computer Science and Engineering student at ${profile.education.shortInstitution}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="mt-3.5 flex items-end justify-between gap-4 border-t border-[#32312E] pt-3">
              <div>
                <p className="font-serif text-lg italic leading-tight text-[#FAF8F4]">
                  {profile.shortName}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#B8B4AC]">
                  {profile.location}
                </p>
              </div>
              <span className="inline-block h-2.5 w-2.5 shrink-0 bg-[#E84A27]" aria-hidden="true" />
            </figcaption>
          </div>
        </figure>
      </header>

      {/* Education Band — Paper Stone (NO semester-wise table) */}
      <section aria-labelledby="education-heading" className="border border-[#DAD6CC] bg-[#EFECE3]">
        <div className="grid divide-y divide-[#DAD6CC] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          <div className="space-y-4 p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <p
              id="education-heading"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A82E12]"
            >
              Academic Foundation · {profile.education.period}
            </p>
            <MaskedTextReveal trigger="inView" durationMs={380} yPx={8}>
              <h2 className="font-serif text-3xl leading-[1.1] text-[#141413] sm:text-4xl">
                {profile.education.institution}
              </h2>
            </MaskedTextReveal>
            <p className="text-[15px] text-[#2A2927]">
              {profile.education.degree} · {profile.education.shortInstitution} ·{" "}
              {profile.education.location}
            </p>
            <div className="flex flex-wrap items-baseline gap-x-8 gap-y-4 border-t border-[#DAD6CC] pt-6">
              <div>
                <span className="font-serif text-5xl leading-none tabular-nums text-[#141413]">
                  {profile.education.cgpa}
                </span>
                <span className="ml-2 font-mono text-xs text-[#5E5C57]">
                  / {profile.education.scale} CGPA
                </span>
              </div>
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#5E5C57]">
                {profile.education.academicStatus}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5E5C57]">
                Prior Schooling (CBSE)
              </p>
              <div className="mt-5 divide-y divide-[#DAD6CC] border-t border-b border-[#DAD6CC]">
                {profile.education.schooling.map((s) => (
                  <div key={s.level} className="py-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wide text-[#141413]">
                        {s.level}
                      </span>
                      <span className="font-serif text-2xl tabular-nums text-[#A82E12]">
                        {s.result}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#595751]">
                      {s.institution}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-5 font-mono text-[11px] text-[#595751]">
              Summary record only; internal university transcripts and IDs are
              intentionally kept off public routes.
            </p>
          </div>
        </div>
      </section>

      {/* AI-Assisted Accountability Statement & Engineering Focus */}
      <section className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-4 border-l-2 border-[#E84A27] bg-[#FAF8F4] p-6 sm:p-8 lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A82E12]">
            Honest Engineering Disclosure
          </p>
          <h2 className="font-serif text-3xl leading-[1.12] text-[#141413]">
            AI-Assisted Workflow &amp; <span className="italic">Direct Accountability</span>
          </h2>
          <p className="text-[15px] leading-[1.75] text-[#2A2927]">
            {profile.about.aiWorkflow}
          </p>
          <p className="border-t border-[#DAD6CC] pt-4 text-sm leading-relaxed text-[#595751]">
            Every architecture diagram, module boundary, benchmark number, and
            test outcome documented across SACHIN.OS traces directly to project
            codebases and verified records—with explicit caveats wherever tests
            are synthetic or third-party integrations run in sandbox/test mode.
          </p>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <p className="border-b border-[#DAD6CC] pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#595751]">
            Core Engineering Interests
          </p>
          <ol className="divide-y divide-[#DAD6CC] border-b border-[#DAD6CC]">
            {profile.about.interests.map((item, idx) => (
              <li key={item} className="flex items-start gap-4 py-4">
                <span className="font-mono text-xs text-[#A82E12]">
                  0{idx + 1}
                </span>
                <span className="text-[15px] leading-snug text-[#141413]">
                  {item}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Project-Backed Skills Ledger (ZERO percentage bars!) */}
      <SectionReveal>
        <section id="skills" aria-labelledby="skills-heading" className="space-y-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#DAD6CC] pb-5 md:flex-row md:items-end">
          <SectionHeadingReveal
            eyebrow="Evidence Ledger · Zero Self-Rated Bars"
            headingId="skills-heading"
            showRule
            titleClassName="mt-2 font-serif text-3xl leading-tight text-[#141413] sm:text-4xl"
            title={
              <>
                Project-Backed Skills vs.{" "}
                <span className="italic">Studied &amp; Lab Exposure</span>
              </>
            }
          />
          <p className="max-w-sm text-xs leading-relaxed text-[#595751]">
            Technologies applied directly inside shipped or prototyped
            repositories are separated strictly from coursework and lab tools.
          </p>
        </div>

        {/* Column Headings (desktop) */}
        <div className="hidden grid-cols-12 gap-6 border-b border-[#141413] pb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#595751] md:grid">
          <div className="col-span-3">Discipline</div>
          <div className="col-span-5">Applied in Projects</div>
          <div className="col-span-4">Studied / Course &amp; Lab Exposure</div>
        </div>

        <div className="divide-y divide-[#DAD6CC] border-b border-[#DAD6CC]">
          {skillInventory.map((group) => (
            <div
              key={group.category}
              className="grid gap-4 py-5 md:grid-cols-12 md:items-start md:gap-6"
            >
              <h3 className="font-serif text-xl text-[#141413] md:col-span-3">
                {group.category}
              </h3>

              <div className="md:col-span-5">
                <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A82E12] md:hidden">
                  Applied in Projects
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {group.usedInProjects.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#141413] bg-[#FAF8F4] px-2.5 py-1 font-mono text-[11px] text-[#141413]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-4">
                <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#595751] md:hidden">
                  Studied / Course &amp; Lab Exposure
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {group.studiedOrExposure.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#DAD6CC] bg-[#EFECE3] px-2.5 py-1 font-mono text-[11px] text-[#595751]"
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
        <div className="border border-[#DAD6CC] bg-[#FAF8F4] p-6 sm:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#595751]">
            Domain Evidence Cross-Reference
          </p>
          <div className="mt-4 divide-y divide-[#DAD6CC]">
            {domainEvidence.map((d) => (
              <div
                key={d.domain}
                className="grid gap-2 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
              >
                <div className="font-serif text-lg text-[#141413] sm:col-span-4">
                  {d.domain}
                </div>
                <div className="text-sm text-[#595751] sm:col-span-5">
                  {d.evidence.join(" · ")}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#595751] sm:col-span-3 sm:text-right">
                  {d.levelNote}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/projects"
            className="inline-flex min-h-[42px] items-center gap-2 border border-[#141413] bg-[#141413] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#FAF8F4] transition-colors duration-150 hover:border-[#E84A27] hover:bg-[#B83214]"
          >
            <span>Explore All 11 Projects</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/experience"
            className="inline-flex min-h-[42px] items-center gap-2 border border-[#141413] bg-transparent px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#141413] transition-colors duration-150 hover:bg-[#EFECE3]"
          >
            <span>VSecure Internship</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/resume"
            className="inline-flex min-h-[42px] items-center gap-2 border border-[#DAD6CC] bg-[#FAF8F4] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#141413] transition-colors hover:border-[#141413]"
          >
            <span>Résumé Studio</span>
          </Link>
        </div>
      </section>
      </SectionReveal>
    </div>
  );
}
