import { buildMetadata } from "@/lib/seo";
import { ResumeWorkbench } from "@/components/resume/ResumeWorkbench";

export const metadata = buildMetadata({
  title: "Résumé Centre",
  description:
    "Interactive warm-paper Document Studio and downloadable 1-page ATS PDF résumés for Software Engineering, Applied AI Engineering, and Cybersecurity.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 print:max-w-none print:space-y-0 print:p-0">
      <header className="border-b border-[#DAD6CC] pb-8 print:hidden">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C93818]">
          006 / Résumé Document Studio
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-[1.04] tracking-tight text-[#141413] sm:text-5xl lg:text-6xl">
          Targeted One-Page <span className="italic">Engineering Résumés</span>
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#5E5C57]">
          Switch between Software Engineering, AI Engineering, and Cybersecurity
          editions to inspect the printable ATS sheet or download verified
          single-column PDFs.
        </p>
      </header>

      <ResumeWorkbench />
    </div>
  );
}
