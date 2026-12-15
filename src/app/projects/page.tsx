import { buildMetadata } from "@/lib/seo";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";

export const metadata = buildMetadata({
  title: "Project Explorer (All 11 Builds)",
  description:
    "Explore Sachin Kanna M's 5 flagship engineering systems (ContextOS, Giggle Gallery, AgentShield, Civora, KISH) and 6 Engineering Archive projects with technology filters and full case studies.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-[#263449] pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
          PROJECT EXPLORER · 11 VERIFIED BUILDS
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
          Flagship Systems &amp; Engineering Archive
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#9AA9BD]">
          Organized into five flagship engineering systems and six archival
          builds. Filter by tier, technology, or keyword, and open any build for
          its interactive SVG architecture, trade-offs, and limitations.
        </p>
      </header>

      <ProjectShowcase />
    </div>
  );
}
