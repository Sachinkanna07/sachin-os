import { ArrowRight, FileText, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { publishedPatent } from "@/data/credentials";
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
    "Chronological engineering timeline at KPRIET alongside the VSecure Networks cybersecurity internship (Dec 2025 – Jan 2026) and published Indian patent application 202541107144 A.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6 sm:py-16 lg:space-y-20">
      {/* Masthead */}
      <header className="border-b border-[#DAD6CC] pb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A82E12]">
          <TextScramble
            text="002 / EXPERIENCE & CHRONOLOGY"
            trigger="mount"
            durationMs={320}
          />
        </p>
        <KineticHeadline
          as="h1"
          ariaLabel="Education, Internship Training & Engineering Milestones"
          trigger="mount"
          wordStaggerMs={28}
          className="mt-3 max-w-4xl font-serif text-4xl leading-[1.04] tracking-tight text-[#141413] sm:text-5xl lg:text-6xl"
          segments={[
            { text: "Education," },
            { text: "Internship Training", className: "italic" },
            { text: "& Engineering Milestones" },
          ]}
        />
        <MaskedTextReveal trigger="mount" delayMs={90} yPx={8}>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#5E5C57]">
            An accurate chronological record of B.E. Computer Science coursework at
            KPRIET, guided cybersecurity internship training at VSecure Networks,
            verified credentials, and published patent documentation.
          </p>
        </MaskedTextReveal>
      </header>

      {/* Detailed VSecure Networks Internship Monograph */}
      <section aria-labelledby="internship-heading" className="space-y-5">
        <MaskedTextReveal trigger="inView" durationMs={320} yPx={6}>
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DAD6CC] pb-3">
            <h2
              id="internship-heading"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5E5C57]"
            >
              Section 01 — Featured Internship Training
            </h2>
            <span className="font-mono text-[11px] text-[#595751]">
              26 Dec 2025 – 25 Jan 2026
            </span>
          </div>
        </MaskedTextReveal>
        <ExperienceSection />
      </section>

      {/* Published Patent Application Exhibition Strip */}
      <SectionReveal variant="clip">
        <section
          aria-labelledby="patent-heading"
          className="border border-[#141413] bg-[#141413] p-6 text-[#F6F3EC] sm:p-8 lg:p-10"
        >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 bg-[#C8F135] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#141413]">
                <ShieldCheck className="h-3 w-3" />
                Published — Not Granted
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#DAD6CC]">
                Indian Patent App. {publishedPatent.applicationNumber}
              </span>
            </div>
            <h2
              id="patent-heading"
              className="max-w-3xl font-serif text-3xl leading-[1.1] text-[#FAF8F4] sm:text-4xl"
            >
              {publishedPatent.title}
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-[#DAD6CC]">
              {publishedPatent.projectContext} {publishedPatent.disclaimer}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={publishedPatent.documentFile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 bg-[#B83214] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#FAF8F4] transition-colors hover:bg-[#A82E12]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>IPO Journal PDF</span>
            </a>
            <TextHoverLink
              href="/credentials"
              className="min-h-[42px] border border-[#5E5C57] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#FAF8F4] hover:border-[#FAF8F4]"
            >
              <VariableText>Full Record</VariableText>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </TextHoverLink>
          </div>
        </div>

        <div className="mt-6 grid gap-4 border-t border-[#32312E] pt-5 font-mono text-xs sm:grid-cols-3">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.16em] text-[#9E9B94]">
              Filing / Publication
            </span>
            <span className="mt-1 block text-[#FAF8F4]">
              Filed {publishedPatent.filingDate} · Published{" "}
              {publishedPatent.publicationDate}
            </span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-[0.16em] text-[#9E9B94]">
              Official Journal
            </span>
            <span className="mt-1 block text-[#FAF8F4]">
              {publishedPatent.journalRef}
            </span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-[0.16em] text-[#9E9B94]">
              Examination Status
            </span>
            <span className="mt-1 block text-[#C8F135]">
              Awaiting Request for Examination
            </span>
          </div>
        </div>
      </section>
      </SectionReveal>

      {/* Full Career Chronicle Timeline */}
      <section aria-labelledby="timeline-heading" className="space-y-6">
        <MaskedTextReveal trigger="inView" durationMs={320} yPx={6}>
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DAD6CC] pb-3">
            <h2
              id="timeline-heading"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5E5C57]"
            >
              Section 02 — Complete Engineering Chronicle
            </h2>
            <span className="font-mono text-[11px] text-[#595751]">
              2024 – 2028
            </span>
          </div>
        </MaskedTextReveal>

        <ExperienceTimeline compact={false} />
      </section>
    </div>
  );
}
