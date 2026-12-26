import { ArrowUpRight, FileText, Shield, Terminal, Users } from "lucide-react";
import { internshipExperience } from "@/data/experience";

export function ExperienceSection() {
  return (
    <article className="rounded border border-[#CBD2DF] bg-[#FFFFFF]">
      {/* Header Band */}
      <div className="border-t-[3px] border-t-[#0047FF] border-b border-b-[#CBD2DF] bg-[#FFFFFF] p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD2DF] bg-[#E8ECF2] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0035C5]">
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Internship Training · {internshipExperience.period}</span>
            </div>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#0F141C]">
              {internshipExperience.role},{" "}
              <span className="font-serif font-normal italic text-[#0035C5]">
                {internshipExperience.company}
              </span>
            </h2>
            <p className="font-mono text-xs text-[#46505E]">
              {internshipExperience.location} · {internshipExperience.fullPeriod}
            </p>
          </div>

          {internshipExperience.certificateFile ? (
            <a
              href={internshipExperience.certificateFile}
              target="_blank"
              rel="noopener noreferrer"
              className="swiss-btn-primary inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 bg-[#0047FF] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFFFF]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Completion Certificate PDF</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <div className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded border border-[#CBD2DF] bg-[#E8ECF2] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#46505E]">
              <Shield className="h-3.5 w-3.5 text-[#0035C5]" aria-hidden="true" />
              <span>Verified Record · Private PDF Redacted</span>
            </div>
          )}
        </div>

        <p className="mt-6 max-w-3xl text-[15px] leading-[1.7] text-[#0F141C]">
          {internshipExperience.summary}
        </p>

        {/* Supervision & Trainers Ledger */}
        <div className="mt-6 grid gap-4 rounded border border-[#CBD2DF] bg-[#F3F5F8] p-4 sm:grid-cols-2 sm:p-5">
          <div>
            <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0035C5]">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Supervisor</span>
            </div>
            <p className="mt-1.5 text-sm font-medium text-[#0F141C]">
              {internshipExperience.supervisor}
            </p>
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0035C5]">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Lab Trainers</span>
            </div>
            <ul className="mt-1.5 space-y-1 text-sm text-[#0F141C]">
              {internshipExperience.trainers.map((trainer) => (
                <li key={trainer}>{trainer}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Honest Scope Callout */}
        <div className="mt-5 rounded border border-[#CBD2DF] border-l-[3px] border-l-[#C8320F] bg-[#E8ECF2] px-5 py-4">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C8320F]">
            Accurate Scope &amp; Honest Framing
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#0F141C]">
            {internshipExperience.honestFraming}
          </p>
        </div>
      </div>

      {/* Documented Lab Projects Completed */}
      <div className="border-b border-[#CBD2DF] bg-[#F3F5F8] p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0035C5]">
            Documented Training Projects
          </h3>
          <span className="font-mono text-[11px] text-[#46505E]">
            02 Guided Lab Builds
          </span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {internshipExperience.projectsCompleted.map((proj) => (
            <div
              key={proj.title}
              className="rounded border border-[#CBD2DF] bg-[#FFFFFF] p-5"
            >
              <h4 className="font-display text-lg font-semibold text-[#0F141C]">
                {proj.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#46505E]">
                {proj.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Training Domains — Editorial Ledger */}
      <div className="grid divide-y divide-[#CBD2DF] md:grid-cols-2 md:divide-x md:divide-y-0">
        {internshipExperience.domains.map((domain, idx) => (
          <div
            key={domain.title}
            className={`p-6 sm:p-8 ${idx >= 2 ? "md:border-t md:border-[#CBD2DF]" : ""}`}
          >
            <div className="flex items-baseline justify-between gap-3 border-b border-[#CBD2DF] pb-3">
              <h3 className="font-display text-xl font-semibold text-[#0F141C]">
                {domain.title}
              </h3>
              <span className="font-mono text-[11px] font-semibold text-[#0035C5]">
                0{idx + 1}
              </span>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#0F141C]">
              {domain.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0047FF]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Practical Tool Exposure */}
      <div className="border-t border-[#CBD2DF] bg-[#E8ECF2] p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#46505E]">
            Practical Tool &amp; Lab Exposure
          </h3>
          <span className="font-mono text-[11px] text-[#46505E]">
            Guided training exercises (26 Dec 2025 – 25 Jan 2026)
          </span>
        </div>

        <div className="grid gap-px overflow-hidden rounded border border-[#CBD2DF] bg-[#CBD2DF] sm:grid-cols-2">
          {internshipExperience.practicalTools.map((tool) => (
            <div key={tool.tool} className="bg-[#FFFFFF] p-5">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0F141C]">
                {tool.tool}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#46505E]">
                {tool.exposure}
              </p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
