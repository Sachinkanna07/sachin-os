import { buildMetadata } from "@/lib/seo";
import { ResumeWorkbench } from "@/components/resume/ResumeWorkbench";

export const metadata = buildMetadata({
  title: "Résumé Centre",
  description:
    "Interactive HTML and downloadable 1-page ATS PDF résumés for Software Engineering, Applied AI Engineering, and Cybersecurity.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-[#263449] pb-6 print:hidden">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
          RÉSUMÉ CENTRE · HTML PREVIEW &amp; ATS PDFs
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
          Targeted One-Page Engineering Résumés
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#9AA9BD]">
          Switch between Software Engineering, AI Engineering, and Cybersecurity
          editions below to inspect, print directly, or download the verified
          1-page single-column ATS PDFs.
        </p>
      </header>

      <ResumeWorkbench />
    </div>
  );
}
