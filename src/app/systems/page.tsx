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
      <header className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#0F141C] pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0035C5]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#C8320F]"
              />
              <TextScramble
                text="003 // SACHIN.OS · INTERACTIVE SYSTEMS LABORATORY"
                trigger="mount"
                durationMs={340}
              />
            </p>
            <p className="rounded border border-[#273142] bg-[#0F141C] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7AA2FF]">
              Source-Verified Graphs &amp; Client-Side Labs
            </p>
          </div>
          <KineticHeadline
            as="h1"
            ariaLabel="Engineering Control Centre & Five Interactive Labs"
            trigger="mount"
            wordStaggerMs={38}
            charStaggerMs={18}
            className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-[#0F141C] sm:text-5xl lg:text-6xl"
            segments={[
              { text: "Engineering Control Centre & Five", by: "word" },
              {
                text: "Interactive Labs",
                by: "char",
                className:
                  "font-serif font-normal italic text-[#0035C5] swiss-italic-buffer",
              },
            ]}
          />
          <MaskedTextReveal trigger="mount" delayMs={90} yPx={8}>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#46505E] sm:text-base">
              Inspect source-verified blueprint schematics with inbound/outbound
              signal tracing and step-through data flows, run five client-side
              engineering labs, and compare exact persistence engines and trust
              boundaries across all 11 documented builds.
            </p>
          </MaskedTextReveal>
        </div>
      </header>

      <EngineeringControlCentre />

      <SystemsWorkbench />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <DeferredSystemsComparisonAndGraph />
      </div>

      <section
        aria-labelledby="activity-heading"
        className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8"
      >
        <div className="swiss-surface-paper p-6 sm:p-8">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0035C5]">
            <Activity className="h-4 w-4" aria-hidden="true" />
            <span>DOCUMENTED ENGINEERING LOG</span>
          </div>
          <h2
            id="activity-heading"
            className="mt-1.5 font-display text-2xl font-bold text-[#0F141C] sm:text-3xl"
          >
            Engineering Activity{" "}
            <span className="font-serif font-normal italic swiss-italic-buffer">
              Timeline
            </span>
          </h2>
          <p className="mt-1 text-xs text-[#46505E]">
            Verified project releases, builds, internship training completion,
            and credentials—zero synthetic commit graphs or fake uptime metrics.
          </p>

          <ol className="mt-6 space-y-5 border-l border-[#0F141C] pl-6">
            {engineeringActivity.map((entry) => (
              <li key={`${entry.date}-${entry.title}`} className="relative">
                <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#0F141C] bg-[#0047FF]" />
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="font-semibold text-[#0035C5]">
                    {entry.date}
                  </span>
                  <span className="rounded border border-[#CBD2DF] bg-[#E8ECF2] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#0F141C]">
                    {entry.type}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-sm font-bold text-[#0F141C]">
                  {entry.title}
                </h3>
                <p className="mt-0.5 max-w-3xl text-xs leading-relaxed text-[#46505E]">
                  {entry.detail}
                </p>
                {entry.link && (
                  <a
                    href={entry.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#0035C5] hover:underline"
                  >
                    <span>Release Notes</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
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
