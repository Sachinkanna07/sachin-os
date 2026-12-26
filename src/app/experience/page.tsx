import { ArrowRight, FileText, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { publishedPatent } from "@/data/credentials";
import { internshipExperience } from "@/data/experience";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { SectionReveal } from "@/components/motion/MotionPrimitives";
import {
  KineticHeadline,
  MaskedTextReveal,
  TextHoverLink,
  TextScramble,
  VariableText,
} from "@/components/motion/TypographyPrimitives";

export const metadata = buildMetadata({
  title: "Experience & Engineering Journey",
  description:
    "Chronological engineering timeline at KPRIET alongside the Cybersecurity Internship (Training) at VSecure Networks (Dec 2025 – Jan 2026) and published Indian patent application 202541107144 A.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-[1440px] space-y-16 px-4 py-12 md:px-6 lg:space-y-20 lg:px-8 lg:py-16">
      {/* Masthead */}
      <header className="border-b border-[#CBD2DF] pb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD2DF] bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F141C]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#C8320F]"
            aria-hidden="true"
          />
          <TextScramble
            text="04 // EXPERIENCE & CHRONOLOGY"
            trigger="mount"
            durationMs={260}
          />
        </div>

        <KineticHeadline
          as="h1"
          ariaLabel="Education, Internship Training & Engineering Milestones"
          trigger="mount"
          wordStaggerMs={28}
          className="mt-4 max-w-4xl font-display text-[clamp(2.25rem,4.2vw,4rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#0F141C]"
          segments={[
            { text: "Education," },
            {
              text: "Internship Training",
              className: "font-serif font-normal italic text-[#0035C5]",
            },
            { text: "& Engineering Milestones" },
          ]}
        />

        <MaskedTextReveal trigger="mount" delayMs={70} yPx={8}>
          <p className="mt-5 max-w-2xl text-[15px] leading-[1.68] text-[#46505E]">
            An accurate chronological record of B.E. Computer Science coursework
            at KPRIET, guided cybersecurity internship training at VSecure
            Networks, verified credentials, and published patent documentation.
          </p>
        </MaskedTextReveal>
      </header>

      {/* Section 01 — VSecure Networks Internship Monograph */}
      <section aria-labelledby="internship-heading" className="space-y-5">
        <MaskedTextReveal trigger="inView" durationMs={320} yPx={6}>
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#CBD2DF] pb-3">
            <h2
              id="internship-heading"
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]"
            >
              Section 01 — Featured Internship Training
            </h2>
            <span className="font-mono text-[11px] text-[#46505E]">
              {internshipExperience.fullPeriod}
            </span>
          </div>
        </MaskedTextReveal>
        <ExperienceSection />
      </section>

      {/* Section 02 — Published Patent Application Exhibition Plate (#0F141C) */}
      <SectionReveal variant="clip">
        <section
          aria-labelledby="patent-heading"
          className="rounded border border-[#0F141C] bg-[#0F141C] p-6 text-[#F3F5F8] sm:p-8 lg:p-10"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#273142] bg-[#161D28] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7AA2FF]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Published — Not Granted
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B3BDCC]">
                  Indian Patent App. {publishedPatent.applicationNumber}
                </span>
              </div>
              <h2
                id="patent-heading"
                className="max-w-3xl font-display text-[clamp(1.625rem,2.5vw,2.25rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#F3F5F8]"
              >
                {publishedPatent.title}
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-[#B3BDCC]">
                {publishedPatent.projectContext} {publishedPatent.disclaimer}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href={publishedPatent.documentFile}
                target="_blank"
                rel="noopener noreferrer"
                className="swiss-btn-primary inline-flex min-h-[44px] items-center gap-2 bg-[#0047FF] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFFFF]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>IPO Journal PDF</span>
              </a>
              <TextHoverLink
                href="/credentials#patent-record"
                className="min-h-[44px] rounded border border-[#273142] bg-[#161D28] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F3F5F8] hover:border-[#7AA2FF]"
              >
                <VariableText>Full Record</VariableText>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </TextHoverLink>
            </div>
          </div>

          <div className="mt-6 grid gap-4 border-t border-[#273142] pt-5 font-mono text-xs sm:grid-cols-3">
            <div>
              <span className="block text-[10px] uppercase tracking-[0.16em] text-[#B3BDCC]">
                Filing / Publication
              </span>
              <span className="mt-1 block text-[#F3F5F8]">
                Filed {publishedPatent.filingDate} · Published{" "}
                {publishedPatent.publicationDate}
              </span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-[0.16em] text-[#B3BDCC]">
                Official Journal
              </span>
              <span className="mt-1 block text-[#F3F5F8]">
                {publishedPatent.journalRef}
              </span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-[0.16em] text-[#B3BDCC]">
                Examination Status
              </span>
              <span className="mt-1 block text-[#7AA2FF]">
                Awaiting Request for Examination
              </span>
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* Section 03 — Full Career Chronicle Timeline */}
      <section aria-labelledby="timeline-heading" className="space-y-6">
        <MaskedTextReveal trigger="inView" durationMs={320} yPx={6}>
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#CBD2DF] pb-3">
            <h2
              id="timeline-heading"
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]"
            >
              Section 02 — Complete Engineering Chronicle
            </h2>
            <span className="font-mono text-[11px] text-[#46505E]">
              2024 – 2028
            </span>
          </div>
        </MaskedTextReveal>

        <ExperienceTimeline compact={false} />
      </section>
    </div>
  );
}
