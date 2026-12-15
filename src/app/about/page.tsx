import Link from "next/link";
import { GraduationCap, Layers, Terminal } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { profile } from "@/data/profile";
import { domainEvidence, skillInventory } from "@/data/skills";

export const metadata = buildMetadata({
  title: "About & Education",
  description:
    "Academic background, engineering philosophy, AI-assisted workflow, and project-backed skill inventory of Sachin Kanna M.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-[#253247] pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
          OPERATOR PROFILE · ABOUT &amp; EDUCATION
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
          {profile.name}
        </h1>
        <p className="mt-2 font-mono text-sm text-[#67E8F9]">
          {profile.headline}
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#CBD5E1]">
          {profile.about.intro}
        </p>
      </header>

      {/* Education */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
          <GraduationCap className="h-4 w-4" />
          <span>Academic Background</span>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-[#67E8F9]/40 bg-[#111B2C]/85 p-6 md:col-span-2">
            <div className="font-mono text-xs text-[#67E8F9]">
              {profile.education.period} · {profile.education.academicStatus}
            </div>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#F8FAFC]">
              {profile.education.institution}
            </h2>
            <p className="mt-1 text-sm text-[#CBD5E1]">
              {profile.education.degree} · {profile.education.location}
            </p>
            <div className="mt-4 inline-flex items-baseline gap-2 rounded-lg border border-[#253247] bg-[#080D18] px-4 py-2">
              <span className="font-display text-2xl font-bold text-[#67E8F9]">
                {profile.education.cgpa}
              </span>
              <span className="font-mono text-xs text-[#94A3B8]">
                / {profile.education.scale} Overall CGPA
              </span>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-[#253247] bg-[#111B2C]/75 p-6">
            <div className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
              School Education
            </div>
            {profile.education.schooling.map((s) => (
              <div
                key={s.level}
                className="rounded-lg border border-[#253247] bg-[#080D18]/80 p-3"
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#F8FAFC]">{s.level}</span>
                  <span className="font-bold text-[#67E8F9]">{s.result}</span>
                </div>
                <p className="mt-1 text-xs text-[#94A3B8]">{s.institution}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interests, Philosophy, AI Workflow */}
      <section className="grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-[#253247] bg-[#111B2C]/80 p-6">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
            <Terminal className="h-4 w-4" />
            <span>Engineering Interests</span>
          </div>
          <ul className="mt-3 space-y-2 text-sm text-[#CBD5E1]">
            {profile.about.interests.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#67E8F9]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#253247] bg-[#111B2C]/80 p-6">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
            Development Philosophy
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
            {profile.about.philosophy}
          </p>
          <div className="mt-4 rounded-lg border border-[#253247] bg-[#080D18]/80 p-3 font-mono text-xs text-[#94A3B8]">
            Career Direction:{" "}
            <span className="text-[#F8FAFC]">
              {profile.careerDirection.join(" → ")}
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#253247] bg-[#111B2C]/80 p-6">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#8B5CF6]">
            AI-Assisted Development Workflow
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
            {profile.about.aiWorkflow}
          </p>
          <p className="mt-3 text-xs text-[#94A3B8]">
            Every architecture diagram, module boundary, and test result on this
            site traces directly to project codebases and verified documents.
          </p>
        </div>
      </section>

      {/* Skills Inventory: Used in Projects vs Studied */}
      <section id="skills" className="space-y-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
            <Layers className="h-4 w-4" />
            <span>Master Technical Skill Inventory</span>
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#F8FAFC]">
            Project-Backed Evidence vs. Studied / Lab Exposure
          </h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Distinguishing technologies directly applied in repositories from
            tools studied in courses, simulations, or internship labs.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {skillInventory.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-[#253247] bg-[#111B2C]/80 p-5"
            >
              <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                {group.category}
              </h3>

              <div className="mt-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#67E8F9]">
                  Used in Projects
                </span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {group.usedInProjects.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#67E8F9]/35 bg-[#080D18] px-2.5 py-1 font-mono text-xs text-[#F8FAFC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                  Studied / Course &amp; Lab Exposure
                </span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {group.studiedOrExposure.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#253247] bg-[#080D18]/60 px-2.5 py-1 font-mono text-xs text-[#94A3B8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-[#253247] bg-[#080D18]/85 p-5">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
            Domain Evidence Mapping
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {domainEvidence.map((d) => (
              <div
                key={d.domain}
                className="rounded-lg border border-[#253247] bg-[#111B2C]/70 p-3.5"
              >
                <div className="font-semibold text-sm text-[#F8FAFC]">
                  {d.domain}
                </div>
                <div className="mt-1 text-xs text-[#94A3B8]">
                  Evidence: {d.evidence.join(", ")}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/projects"
            className="rounded-lg bg-[#67E8F9] px-4 py-2 text-xs font-semibold text-[#080D18] hover:bg-[#a5f3fc]"
          >
            Explore All 11 Projects
          </Link>
          <Link
            href="/experience"
            className="rounded-lg border border-[#253247] bg-[#111B2C] px-4 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#67E8F9]/60"
          >
            View VSecure Internship
          </Link>
        </div>
      </section>
    </div>
  );
}
