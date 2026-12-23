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
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-[#DAD6CC] pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#A82E12]">
            <TextScramble
              text="002 / PROJECT EXPLORER · 11 VERIFIED BUILDS"
              trigger="mount"
              durationMs={340}
            />
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5E5C57]">
            05 FLAGSHIP · 06 ARCHIVE
          </p>
        </div>

        <KineticHeadline
          as="h1"
          ariaLabel="Flagship Systems & Engineering Archive"
          trigger="mount"
          wordStaggerMs={40}
          charStaggerMs={18}
          className="mt-3 font-sans text-4xl font-bold tracking-tight text-[#141413] sm:text-5xl"
          segments={[
            { text: "Flagship", by: "word" },
            {
              text: "Systems",
              by: "char",
              className: "font-serif font-normal italic text-[#141413]",
            },
            { text: "& Engineering Archive", by: "word" },
          ]}
        />

        <MaskedTextReveal trigger="mount" delayMs={90} yPx={8}>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#5E5C57] sm:text-base">
            Curated exhibition of five flagship engineering systems and a hairline
            ledger of six archival builds. Filter by tier, deployment status,
            stack, or keyword—every build opens into an interactive SVG
            architecture breakdown, engineering decisions, trade-offs, and honest
            limitations.
          </p>
        </MaskedTextReveal>
      </header>

      <ProjectShowcase />
    </div>
  );
}
