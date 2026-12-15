import { buildMetadata } from "@/lib/seo";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";

export const metadata = buildMetadata({
  title: "Projects (11)",
  description:
    "All 11 engineering projects organized into flagship systems (ContextOS, Giggle Gallery, AgentShield), additional products (Civora, KISH), and project archive.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-[#253247] pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
          PROJECT DATABASE · 11 VERIFIED BUILDS
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
          Engineering Systems, Products &amp; Archive
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#94A3B8]">
          Organized by engineering depth: Level 1 flagship systems with full
          architecture case studies, Level 2 domain products, and Level 3
          academic and early-stage builds. All projects were built individually
          with AI coding tools used as a development aid.
        </p>
      </header>

      <ProjectShowcase showArchive={true} />
    </div>
  );
}
