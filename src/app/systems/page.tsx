import { Activity, ExternalLink } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { EngineeringControlCentre } from "@/components/dashboard/EngineeringControlCentre";
import { SystemsWorkbench } from "@/components/playgrounds/SystemsWorkbench";
import { SystemsComparisonAndGraph } from "@/components/playgrounds/SystemsComparisonAndGraph";
import { engineeringActivity } from "@/data/activity";

export const metadata = buildMetadata({
  title: "Engineering Playground & Systems",
  description:
    "Five interactive browser engineering labs (ContextOS, AgentShield, KISH bilingual Tamil/English, Giggle Gallery, Civora), architecture explorer, comparison matrix, and dependency graph.",
  path: "/systems",
});

export default function SystemsPage() {
  return (
    <div className="space-y-12 pb-16 pt-8">
      <header className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-b border-[#263449] pb-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
            SACHIN.OS // SYSTEMS &amp; ENGINEERING PLAYGROUND
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            Engineering Control Centre &amp; Five Interactive Labs
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-[#9AA9BD]">
            Explore interactive SVG project architectures, test all five
            browser-based demonstrations, compare flagship systems, and trace
            shared technologies across all 11 projects.
          </p>
        </div>
      </header>

      <EngineeringControlCentre />

      <SystemsWorkbench />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SystemsComparisonAndGraph />
      </div>

      <section
        aria-labelledby="activity-heading"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="rounded-2xl border border-[#263449] bg-[#121D2E]/85 p-6 sm:p-8">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
            <Activity className="h-4 w-4" />
            <span>DOCUMENTED ENGINEERING LOG</span>
          </div>
          <h2
            id="activity-heading"
            className="mt-1.5 font-display text-2xl font-bold text-[#F8FAFC]"
          >
            Engineering Activity Timeline
          </h2>
          <p className="mt-1 text-xs text-[#9AA9BD]">
            Verified project releases, builds, internship completion, and
            credentials—no synthetic commit graphs or fake uptime metrics.
          </p>

          <ol className="mt-6 space-y-4 border-l border-[#263449] pl-5">
            {engineeringActivity.map((entry) => (
              <li key={`${entry.date}-${entry.title}`} className="relative">
                <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#080D18] bg-[#67E8F9]" />
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="text-[#67E8F9]">{entry.date}</span>
                  <span className="rounded border border-[#263449] bg-[#080D18] px-2 py-0.5 text-[10px] uppercase text-[#EDE9FE]">
                    {entry.type}
                  </span>
                </div>
                <h3 className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                  {entry.title}
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#9AA9BD]">
                  {entry.detail}
                </p>
                {entry.link && (
                  <a
                    href={entry.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-[#67E8F9] hover:underline"
                  >
                    <span>Release Notes</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
