import Image from "next/image";
import { Award, ExternalLink, FileText, Flag, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import {
  credentials,
  HACKATHON_AND_EVENTS,
  publishedPatent,
  type CredentialItem,
} from "@/data/credentials";
import {
  KineticHeadline,
  MaskedTextReveal,
  TextScramble,
  VariableText,
} from "@/components/motion/TypographyPrimitives";

export const metadata = buildMetadata({
  title: "Credentials & Patent Record",
  description:
    "Curated exhibition of verified NPTEL, AI & ML, Software Development, Forage simulations, participation-only hackathon records, GATE 2027 preparation note, and published Indian patent application 202541107144 A.",
  path: "/credentials",
});

interface GallerySection {
  id: string;
  index: string;
  title: string;
  description: string;
  items: CredentialItem[];
  participationOnly?: boolean;
}

function buildGallerySections(): GallerySection[] {
  const nptel = credentials.filter((c) => c.category === "NPTEL");
  const aiMl = credentials.filter((c) => c.category === "AI & Machine Learning");
  const softwareDev = credentials.filter(
    (c) => c.category === "Backend & Full-Stack"
  );
  const forage = credentials.filter((c) => c.type === "Job Simulation");
  const otherLearning = credentials.filter(
    (c) =>
      c.type !== "Job Simulation" &&
      c.category !== "NPTEL" &&
      c.category !== "AI & Machine Learning" &&
      c.category !== "Backend & Full-Stack" &&
      c.category !== "Hackathons & Events"
  );

  return [
    {
      id: "nptel",
      index: "01",
      title: "NPTEL Certifications",
      description:
        "Twelve-week proctored SWAYAM / NPTEL examinations covering digital transformation, industrial IoT, and online privacy & security.",
      items: nptel,
    },
    {
      id: "ai-ml",
      index: "02",
      title: "AI & Machine Learning",
      description:
        "Applied AI coursework and vector-search assessment badges from Samsung Innovation Campus, Udacity, and MongoDB.",
      items: aiMl,
    },
    {
      id: "software-development",
      index: "03",
      title: "Software Development",
      description:
        "Core backend, web foundations, Java, and Python coursework supporting full-stack product engineering.",
      items: softwareDev,
    },
    {
      id: "other-learning",
      index: "04",
      title: "Academic, Cloud & Security Training",
      description:
        "University curriculum record, cloud foundations, VSecure cybersecurity internship training, MATLAB Onramp, and analytics tooling.",
      items: otherLearning,
    },
    {
      id: "forage-simulations",
      index: "05",
      title: "Forage Job Simulations",
      description:
        "Self-paced virtual industry job simulations completed for exposure to cloud architecture and cybersecurity analyst workflows.",
      items: forage,
    },
    {
      id: "hackathons-events",
      index: "06",
      title: "Hackathons & Events (Participation Only)",
      description:
        "Verified participation-only hackathon, symposium, and competition entries alongside sustainability coursework. No competition awards or placements are claimed.",
      items: HACKATHON_AND_EVENTS,
      participationOnly: true,
    },
  ];
}

function FeaturedVisualPlate({ item }: { item: CredentialItem }) {
  return (
    <article className="grid overflow-hidden rounded border border-[#CBD2DF] bg-[#FFFFFF] md:grid-cols-12">
      <div className="relative flex min-h-[210px] items-center justify-center border-b border-[#CBD2DF] bg-[#F3F5F8] p-6 md:col-span-5 md:border-r md:border-b-0">
        {item.certificateImage && (
          <div className="relative h-44 w-full">
            <Image
              src={item.certificateImage}
              alt={`${item.name} verified visual`}
              fill
              loading="eager"
              sizes="(max-width: 768px) 100vw, 380px"
              className="object-contain"
            />
          </div>
        )}
      </div>

      <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
            <span className="text-[#0035C5]">{item.type}</span>
            <span className="text-[#46505E]">{item.date}</span>
          </div>
          <h3 className="mt-2 font-display text-xl font-bold leading-tight text-[#0F141C]">
            {item.name}
          </h3>
          <p className="mt-1.5 text-sm text-[#46505E]">Issued by {item.issuer}</p>

          {item.result && (
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded border border-[#CBD2DF] bg-[#F3F5F8] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F141C]">
                {item.result}
              </span>
            </div>
          )}
        </div>

        {(item.certificateFile || item.credentialUrl) && (
          <div className="mt-6 flex flex-wrap gap-5 border-t border-[#CBD2DF] pt-4 font-mono text-xs font-semibold">
            {item.certificateFile && (
              <a
                href={item.certificateFile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#0035C5] hover:underline"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Certificate PDF</span>
              </a>
            )}
            {item.credentialUrl && (
              <a
                href={item.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="swiss-underline-link inline-flex items-center gap-1.5 text-[#0035C5]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Verify Public Link</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function CatalogLedgerRow({
  item,
  participationOnly = false,
}: {
  item: CredentialItem;
  participationOnly?: boolean;
}) {
  return (
    <article className="grid gap-4 py-5 md:grid-cols-12 md:items-baseline md:gap-6">
      <div className="font-mono text-xs text-[#46505E] md:col-span-2">
        <span className="block font-semibold text-[#0F141C]">{item.date}</span>
        <span
          className={`mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.12em] ${
            participationOnly ? "text-[#C8320F]" : "text-[#46505E]"
          }`}
        >
          {item.type}
        </span>
      </div>

      <div className="space-y-1 md:col-span-5">
        <h3 className="font-display text-lg font-semibold leading-snug text-[#0F141C]">
          {item.name}
        </h3>
        <p className="text-xs text-[#46505E]">{item.issuer}</p>
      </div>

      <div className="md:col-span-3">
        {item.result && (
          <span
            className={`inline-block rounded border px-2.5 py-1 font-mono text-[11px] ${
              participationOnly && item.type === "Participation"
                ? "border-[#CBD2DF] bg-[#E8ECF2] font-semibold text-[#0F141C]"
                : "border-[#CBD2DF] bg-[#FFFFFF] text-[#0F141C]"
            }`}
          >
            {item.result}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-4 font-mono text-xs md:col-span-2 md:justify-end">
        {item.certificateFile && (
          <a
            href={item.certificateFile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#0035C5] hover:underline"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>PDF</span>
          </a>
        )}
        {item.credentialUrl && (
          <a
            href={item.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="swiss-underline-link inline-flex items-center gap-1 font-semibold text-[#0035C5]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <VariableText>Verify</VariableText>
          </a>
        )}
        {!item.certificateFile && !item.credentialUrl && (
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#46505E]">
            {item.type === "Participation"
              ? "Participation Record"
              : "Verified Record"}
          </span>
        )}
      </div>
    </article>
  );
}

export default function CredentialsPage() {
  const sections = buildGallerySections();

  return (
    <div className="mx-auto max-w-[1440px] space-y-16 px-4 py-12 md:px-6 lg:space-y-20 lg:px-8 lg:py-16">
      {/* Masthead */}
      <header className="border-b border-[#CBD2DF] pb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD2DF] bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F141C]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#C8320F]"
            aria-hidden="true"
          />
          <TextScramble
            text="05 // CREDENTIALS EXHIBITION & IP RECORD"
            trigger="mount"
            durationMs={260}
          />
        </div>

        <KineticHeadline
          as="h1"
          ariaLabel="Verified Courses, Badges, Participation & Patent Filing"
          trigger="mount"
          wordStaggerMs={28}
          className="mt-4 max-w-4xl font-display text-[clamp(2.25rem,4.2vw,4rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#0F141C]"
          segments={[
            { text: "Verified Courses," },
            {
              text: "Badges, Events",
              className: "font-serif font-normal italic text-[#0035C5]",
            },
            { text: "& Patent Filing" },
          ]}
        />

        <MaskedTextReveal trigger="mount" delayMs={70} yPx={8}>
          <p className="mt-5 max-w-2xl text-[15px] leading-[1.68] text-[#46505E]">
            Curated exhibition catalog of {credentials.length} verified records,
            published Indian patent application{" "}
            <span className="font-mono text-[13px] font-semibold text-[#0F141C]">
              {publishedPatent.applicationNumber}
            </span>
            , participation-only hackathon records, and ongoing GATE 2027
            preparation. Raw credential IDs and unredacted personal PDFs are
            strictly excluded from public hosting.
          </p>
        </MaskedTextReveal>

        {/* Jump Index */}
        <nav
          aria-label="Credentials section index"
          className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#CBD2DF] pt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em]"
        >
          <a
            href="#patent-record"
            className="inline-flex min-h-[36px] items-center rounded border border-[#0F141C] bg-[#0F141C] px-3 py-1 text-[#7AA2FF] transition-colors hover:border-[#0047FF] hover:bg-[#0047FF] hover:text-[#FFFFFF]"
          >
            Patent Filing · 202541107144 A
          </a>
          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-[#CBD2DF] sm:inline-block"
          />
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-[#46505E] transition-colors hover:text-[#0035C5]"
            >
              {s.index}. {s.title.replace(" (Participation Only)", "")}
            </a>
          ))}
          <a
            href="#gate-prep"
            className="text-[#46505E] transition-colors hover:text-[#0035C5]"
          >
            07. GATE 2027 Prep
          </a>
        </nav>
      </header>

      {/* Featured Patent Exhibition Plate (#0F141C) */}
      <section
        id="patent-record"
        aria-labelledby="patent-exhibition-title"
        className="scroll-mt-24 rounded border border-[#0F141C] bg-[#0F141C] p-6 text-[#F3F5F8] sm:p-8 lg:p-10"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-[#273142] pb-6 lg:flex-row lg:items-start">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#273142] bg-[#161D28] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF7A59]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Published — Not Granted
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B3BDCC]">
                Application No. {publishedPatent.applicationNumber}
              </span>
            </div>
            <MaskedTextReveal trigger="inView" durationMs={360} yPx={8}>
              <h2
                id="patent-exhibition-title"
                className="max-w-3xl font-display text-[clamp(1.625rem,2.5vw,2.25rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F3F5F8]"
              >
                {publishedPatent.title}
              </h2>
            </MaskedTextReveal>
          </div>

          <a
            href={publishedPatent.documentFile}
            target="_blank"
            rel="noopener noreferrer"
            className="swiss-btn-primary inline-flex min-h-[44px] shrink-0 items-center gap-2 bg-[#0047FF] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFFFF]"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Official IPO Journal PDF</span>
          </a>
        </div>

        <div className="grid gap-6 py-6 font-mono text-xs sm:grid-cols-3">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.16em] text-[#B3BDCC]">
              Filing / Publication
            </span>
            <span className="mt-1.5 block text-[#F3F5F8]">
              Filed {publishedPatent.filingDate}
              <br />
              Published {publishedPatent.publicationDate}
            </span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-[0.16em] text-[#B3BDCC]">
              Official Status
            </span>
            <span className="mt-1.5 block text-[#7AA2FF]">
              {publishedPatent.status}
            </span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-[0.16em] text-[#B3BDCC]">
              Publication Reference
            </span>
            <span className="mt-1.5 block text-[#F3F5F8]">
              {publishedPatent.journalRef}
            </span>
          </div>
        </div>

        <div className="space-y-3 border-t border-[#273142] pt-5 text-sm leading-relaxed text-[#B3BDCC]">
          <p>
            <strong className="font-mono text-[11px] uppercase tracking-wider text-[#F3F5F8]">
              Co-Inventors:{" "}
            </strong>
            {publishedPatent.coInventors.join(" · ")}
          </p>
          <p className="text-xs leading-relaxed text-[#B3BDCC]">
            {publishedPatent.projectContext}
          </p>
          <p className="font-mono text-[11px] text-[#FF7A59]">
            {publishedPatent.disclaimer}
          </p>
        </div>
      </section>

      {/* Curated Exhibition Rooms */}
      {sections.map((section) => {
        const visualItems = section.items.filter((i) => i.certificateImage);
        const ledgerItems = section.items.filter((i) => !i.certificateImage);

        return (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-24 space-y-6"
          >
            <div className="flex flex-col justify-between gap-3 border-b border-[#0F141C] pb-4 md:flex-row md:items-end">
              <div>
                <div
                  className={`flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${
                    section.participationOnly
                      ? "text-[#C8320F]"
                      : "text-[#0035C5]"
                  }`}
                >
                  {section.participationOnly ? (
                    <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    Gallery {section.index}
                    {section.participationOnly ? " · Participation Only" : ""}
                  </span>
                </div>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] text-[#0F141C] sm:text-3xl">
                  {section.title}
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[#46505E] md:text-right">
                {section.description}
              </p>
            </div>

            {visualItems.length > 0 && (
              <div className="space-y-5">
                {visualItems.map((item) => (
                  <FeaturedVisualPlate key={item.id} item={item} />
                ))}
              </div>
            )}

            {ledgerItems.length > 0 && (
              <div className="divide-y divide-[#CBD2DF] rounded border border-[#CBD2DF] bg-[#FFFFFF] px-5 sm:px-6">
                {ledgerItems.map((item) => (
                  <CatalogLedgerRow
                    key={item.id}
                    item={item}
                    participationOnly={section.participationOnly}
                  />
                ))}
              </div>
            )}
          </section>
        );
      })}

      {/* GATE 2027 Preparation Plaque */}
      <section
        id="gate-prep"
        className="scroll-mt-24 rounded border border-dashed border-[#0F141C]/40 bg-[#E8ECF2] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#46505E]">
            Gallery 07 · Ongoing Academic Preparation
          </p>
          <span className="rounded border border-[#CBD2DF] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F141C]">
            In Progress · Target 2027
          </span>
        </div>
        <h2 className="mt-3 font-display text-2xl font-bold text-[#0F141C] sm:text-3xl">
          GATE 2027{" "}
          <span className="font-serif font-normal italic text-[#0035C5]">
            (Computer Science &amp; IT)
          </span>{" "}
          Preparation
        </h2>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#46505E]">
          Currently strengthening core CS fundamentals—algorithms, operating
          systems, databases, computer networks, and theory of computation—as
          part of ongoing GATE 2027 preparation alongside B.E. CSE coursework at
          KPRIET. This is an active study track; no exam appearance or score is
          claimed.
        </p>
      </section>
    </div>
  );
}
