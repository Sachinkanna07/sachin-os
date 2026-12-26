import { buildMetadata } from "@/lib/seo";
import { ResumeWorkbench } from "@/components/resume/ResumeWorkbench";
import {
  KineticHeadline,
  MaskedTextReveal,
  TextScramble,
} from "@/components/motion/TypographyPrimitives";

export const metadata = buildMetadata({
  title: "Résumé Centre",
  description:
    "Interactive Swiss Document Studio and downloadable 1-page ATS PDF résumés for Software Engineering, Applied AI Engineering, and Cybersecurity.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-[1440px] space-y-10 px-4 py-12 md:px-6 lg:px-8 lg:py-16 print:max-w-none print:space-y-0 print:p-0">
      <header className="border-b border-[#CBD2DF] pb-8 print:hidden">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD2DF] bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F141C]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#C8320F]"
            aria-hidden="true"
          />
          <TextScramble
            text="07 // RÉSUMÉ DOCUMENT STUDIO"
            trigger="mount"
            durationMs={260}
          />
        </div>

        <KineticHeadline
          as="h1"
          ariaLabel="Targeted One-Page Engineering Résumés"
          trigger="mount"
          wordStaggerMs={28}
          className="mt-4 max-w-3xl font-display text-[clamp(2.25rem,4.2vw,4rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#0F141C]"
          segments={[
            { text: "Targeted One-Page" },
            {
              text: "Engineering Résumés",
              className: "font-serif font-normal italic text-[#0035C5]",
            },
          ]}
        />

        <MaskedTextReveal trigger="mount" delayMs={60} yPx={8}>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.68] text-[#46505E]">
            Switch between Software Engineering, AI Engineering, and
            Cybersecurity editions to inspect the single-page A4 sheet or
            download verified single-column ATS PDFs.
          </p>
        </MaskedTextReveal>
      </header>

      <ResumeWorkbench />
    </div>
  );
}
