import { buildMetadata } from "@/lib/seo";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";

export const metadata = buildMetadata({
  title: "Experience & Engineering Journey",
  description:
    "Chronological engineering timeline at KPRIET alongside the VSecure Networks cybersecurity internship (Dec 2025 – Jan 2026).",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-[#263449] pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
          EXPERIENCE &amp; ENGINEERING JOURNEY
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
          Education, Internship Training &amp; Project Milestones
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#9AA9BD]">
          Accurate record of B.E. CSE coursework at KPRIET, cybersecurity
          internship training at VSecure Networks, verified credentials, and
          key project releases.
        </p>
      </header>

      <ExperienceTimeline compact={false} />

      <ExperienceSection />
    </div>
  );
}
