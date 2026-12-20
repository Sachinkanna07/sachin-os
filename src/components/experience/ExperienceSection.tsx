import { ArrowUpRight, FileText, Shield } from "lucide-react";
import { internshipExperience } from "@/data/experience";

export function ExperienceSection() {
  return (
    <article className="border border-[#DAD6CC] bg-[#FAF8F4]">
      {/* Header Band */}
      <div className="border-t-[3px] border-t-[#E84A27] border-b border-b-[#DAD6CC] bg-[#FAF8F4] p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C93818]">
              <Shield className="h-3.5 w-3.5" />
              <span>Internship Training · {internshipExperience.period}</span>
            </div>
            <h2 className="font-serif text-3xl leading-[1.08] tracking-tight text-[#141413] sm:text-4xl lg:text-[42px]">
              {internshipExperience.role}{" "}
              <span className="italic text-[#5E5C57]">— {internshipExperience.company}</span>
            </h2>
            <p className="font-mono text-xs text-[#5E5C57]">
              {internshipExperience.location} · Certificate Ref:{" "}
              <span className="text-[#141413]">{internshipExperience.certificateRef}</span>
            </p>
          </div>

          <a
            href={internshipExperience.certificateFile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 border border-[#141413] bg-[#141413] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#FAF8F4] transition-colors hover:border-[#E84A27] hover:bg-[#E84A27]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Completion Certificate PDF</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-[#2A2927]">
          {internshipExperience.summary}
        </p>

        {/* Honest Scope Callout */}
        <div className="mt-6 border-l-2 border-[#E84A27] bg-[#EFECE3] px-5 py-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C93818]">
            Accurate Scope &amp; Honest Framing
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#2A2927]">
            {internshipExperience.honestFraming}
          </p>
        </div>
      </div>

      {/* Training Domains — Editorial Ledger */}
      <div className="grid divide-y divide-[#DAD6CC] md:grid-cols-2 md:divide-x md:divide-y-0">
        {internshipExperience.domains.map((domain, idx) => (
          <div
            key={domain.title}
            className={`p-6 sm:p-8 ${idx >= 2 ? "md:border-t md:border-[#DAD6CC]" : ""}`}
          >
            <div className="flex items-baseline justify-between gap-3 border-b border-[#DAD6CC] pb-3">
              <h3 className="font-serif text-xl text-[#141413]">{domain.title}</h3>
              <span className="font-mono text-[11px] text-[#77756F]">
                0{idx + 1}
              </span>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#2A2927]">
              {domain.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E84A27]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Practical Tool Exposure */}
      <div className="border-t border-[#DAD6CC] bg-[#EFECE3] p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5E5C57]">
            Practical Tool &amp; Lab Exposure
          </h3>
          <span className="font-mono text-[11px] text-[#77756F]">
            Guided training exercises (Dec 2025 – Jan 2026)
          </span>
        </div>

        <div className="grid gap-px border border-[#DAD6CC] bg-[#DAD6CC] sm:grid-cols-2">
          {internshipExperience.practicalTools.map((tool) => (
            <div key={tool.tool} className="bg-[#FAF8F4] p-5">
              <div className="font-mono text-xs font-semibold uppercase tracking-wide text-[#141413]">
                {tool.tool}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#5E5C57]">
                {tool.exposure}
              </p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
