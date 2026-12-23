import { Activity, ExternalLink } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { EngineeringControlCentre } from "@/components/dashboard/EngineeringControlCentre";
import {
  DeferredSystemsComparisonAndGraph,
  SystemsWorkbench,
} from "@/components/playgrounds/SystemsWorkbench";
import { engineeringActivity } from "@/data/activity";
import {
  KineticHeadline,
  MaskedTextReveal,
  TextScramble,
} from "@/components/motion/TypographyPrimitives";

export const metadata = buildMetadata({
  title: "Engineering Control Centre & Interactive Architectures",
  description:
    "Source-verified architecture inspector across all 5 flagship systems (Giggle Gallery, ContextOS, KISH, Civora, AgentShield), five interactive browser labs, scope matrix, and dependency constellation.",
  path: "/systems",
});

export default function SystemsPage() {
  return (
    <div className="space-y-14 pb-20 pt-10 sm:pt-14">
      <header className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-b border-[#141413] pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#A82E12]">
              <TextScramble
                text="003 / SACHIN.OS · INTERACTIVE SYSTEMS LABORATORY"
                trigger="mount"
                durationMs={340}
              />
            </p>
            <p className="rounded-sm border border-[#141413] bg-[#141413] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C8F135]">
              Source-Verified Graphs &amp; Client-Side Labs
            </p>
          </div>
          <KineticHeadline
            as="h1"
            ariaLabel="Engineering Control Centre & Five Interactive Labs"
            trigger="mount"
            wordStaggerMs={38}
            charStaggerMs={18}
            className="mt-3 font-sans text-4xl font-bold tracking-tight text-[#141413] sm:text-5xl"
            segments={[
              { text: "Engineering Control Centre & Five", by: "word" },
              {
                text: "Interactive Labs",
                by: "char",
                className: "font-serif font-normal italic",
              },
            ]}
          />
          <MaskedTextReveal trigger="mount" delayMs={90} yPx={8}>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#5E5C57] sm:text-base">
              Inspect source-verified architecture schematics with inbound/outbound
              edge tracing and step-through data flows, run five client-side
              engineering labs, and compare exact persistence engines and trust
              boundaries across all 11 documented builds.
            </p>
          </MaskedTextReveal>
        </div>
      </header>

      <EngineeringControlCentre />

      <SystemsWorkbench />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <DeferredSystemsComparisonAndGraph />
      </div>

      <section
        aria-labelledby="activity-heading"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-6 sm:p-8">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A82E12]">
            <Activity className="h-4 w-4" />
            <span>DOCUMENTED ENGINEERING LOG</span>
          </div>
          <h2
            id="activity-heading"
            className="mt-1.5 font-sans text-2xl font-bold text-[#141413] sm:text-3xl"
          >
            Engineering Activity{" "}
            <span className="font-serif font-normal italic">Timeline</span>
          </h2>
          <p className="mt-1 text-xs text-[#5E5C57]">
            Verified project releases, builds, internship completion, and
            credentials—zero synthetic commit graphs or fake uptime metrics.
          </p>

          <ol className="mt-6 space-y-5 border-l border-[#141413] pl-6">
            {engineeringActivity.map((entry) => (
              <li key={`${entry.date}-${entry.title}`} className="relative">
                <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 border border-[#141413] bg-[#E84A27]" />
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="font-semibold text-[#A82E12]">{entry.date}</span>
                  <span className="rounded-sm border border-[#DAD6CC] bg-[#EFECE3] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#141413]">
                    {entry.type}
                  </span>
                </div>
                <h3 className="mt-1 font-sans text-sm font-bold text-[#141413]">
                  {entry.title}
                </h3>
                <p className="mt-0.5 max-w-3xl text-xs leading-relaxed text-[#5E5C57]">
                  {entry.detail}
                </p>
                {entry.link && (
                  <a
                    href={entry.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#A82E12] hover:underline"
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
