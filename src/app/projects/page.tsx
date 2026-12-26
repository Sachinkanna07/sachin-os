import { buildMetadata } from "@/lib/seo";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import {
  KineticHeadline,
  MaskedTextReveal,
  TextScramble,
} from "@/components/motion/TypographyPrimitives";

export const metadata = buildMetadata({
  title: "Project Explorer (All 11 Builds)",
  description:
    "Explore Sachin Kanna M's 5 flagship engineering systems (Giggle Gallery, ContextOS, KISH, Civora, AgentShield) and 6 Engineering Archive projects with technology filters and full case studies.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[1440px] space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-[#CBD2DF] pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0035C5]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#C8320F]"
            />
            <TextScramble
              text="002 // PROJECT EXPLORER · 11 VERIFIED BUILDS"
              trigger="mount"
              durationMs={340}
            />
          </p>
          <p className="rounded border border-[#CBD2DF] bg-[#E8ECF2] px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#0F141C]">
            05 FLAGSHIP · 06 ARCHIVE
          </p>
        </div>

        <KineticHeadline
          as="h1"
          ariaLabel="Flagship Systems & Engineering Archive"
          trigger="mount"
          wordStaggerMs={40}
          charStaggerMs={18}
          className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-[#0F141C] sm:text-5xl lg:text-6xl"
          segments={[
            { text: "Flagship", by: "word" },
            {
              text: "Systems",
              by: "char",
              className:
                "font-serif font-normal italic text-[#0035C5] swiss-italic-buffer",
            },
            { text: "& Engineering Archive", by: "word" },
          ]}
        />

        <MaskedTextReveal trigger="mount" delayMs={90} yPx={8}>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#46505E] sm:text-base">
            Curated exhibition of five flagship engineering systems and a hairline
            ledger of six archival builds. Filter by tier, deployment status,
            stack, or keyword—every build opens into an interactive blueprint
            architecture breakdown, engineering decisions, trade-offs, and honest
            limitations.
          </p>
        </MaskedTextReveal>
      </header>

      <ProjectShowcase />
    </div>
  );
}
