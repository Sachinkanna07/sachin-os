import { FileText, Shield } from "lucide-react";
import { internshipExperience } from "@/data/experience";

export function ExperienceSection() {
  return (
    <div className="rounded-2xl border border-[#253247] bg-[#111B2C]/80 p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#253247] pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
            <Shield className="h-4 w-4" />
            <span>INTERNSHIP TRAINING · {internshipExperience.period}</span>
          </div>
          <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F8FAFC]">
            {internshipExperience.role} — {internshipExperience.company}
          </h3>
          <p className="mt-1 font-mono text-xs text-[#94A3B8]">
            {internshipExperience.location} · Certificate Ref:{" "}
            {internshipExperience.certificateRef}
          </p>
        </div>

        <a
          href={internshipExperience.certificateFile}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#253247] bg-[#080D18] px-3.5 py-2 font-mono text-xs text-[#67E8F9] hover:border-[#67E8F9]/60"
        >
          <FileText className="h-3.5 w-3.5" />
          <span>View Completion Certificate</span>
        </a>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
        {internshipExperience.summary}
      </p>

      <div className="mt-4 rounded-lg border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-4 py-3 text-xs text-[#DDD6FE]">
        <strong className="font-mono uppercase">Accurate Scope: </strong>
        {internshipExperience.honestFraming}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {internshipExperience.domains.map((domain) => (
          <div
            key={domain.title}
            className="rounded-xl border border-[#253247] bg-[#080D18]/80 p-4"
          >
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
              {domain.title}
            </h4>
            <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#CBD5E1]">
              {domain.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#67E8F9]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <h4 className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
          Practical Tool Exposure
        </h4>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {internshipExperience.practicalTools.map((tool) => (
            <div
              key={tool.tool}
              className="rounded-lg border border-[#253247] bg-[#080D18]/70 p-3.5"
            >
              <div className="font-mono text-xs font-semibold text-[#F8FAFC]">
                {tool.tool}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                {tool.exposure}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
