import { buildMetadata } from "@/lib/seo";
import { ExperienceSection } from "@/components/experience/ExperienceSection";

export const metadata = buildMetadata({
  title: "Experience",
  description:
    "Cybersecurity internship at VSecure Networks covering networking, NIST/ISO/MITRE frameworks, Zabbix NOC monitoring, and Seceon SOC log workflows.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-[#253247] pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
          EXPERIENCE · INTERNSHIP TRAINING
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
          Industry Internship &amp; Security Operations Exposure
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#94A3B8]">
          Verified internship report, completion certificate, networking concepts,
          and hands-on monitoring exercises at VSecure Networks, Coimbatore.
        </p>
      </header>

      <ExperienceSection />
    </div>
  );
}
