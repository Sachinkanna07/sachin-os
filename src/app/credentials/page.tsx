import Image from "next/image";
import { Award, ExternalLink, FileText, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import {
  credentials,
  publishedPatent,
  type CredentialItem,
  type CredentialType,
} from "@/data/credentials";

export const metadata = buildMetadata({
  title: "Credentials & Achievements",
  description:
    "Verified course completions, MongoDB learning badges, Forage job simulations, and published Indian patent application 202541107144 A.",
  path: "/credentials",
});

const groups: { type: CredentialType; subtitle: string }[] = [
  {
    type: "Course Completion",
    subtitle:
      "Verified university, industry, and online course completions with exact roll numbers, dates, and scores.",
  },
  {
    type: "Learning Badge",
    subtitle:
      "Skill and assessment badges focused on vector search and generative AI evaluation.",
  },
  {
    type: "Job Simulation",
    subtitle:
      "Self-paced industry scenario simulations completed via Forage (distinct from employment).",
  },
];

function CredentialCard({ item }: { item: CredentialItem }) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-[#253247] bg-[#111B2C]/80 p-5">
      <div>
        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
          <span className="text-[#67E8F9]">{item.category}</span>
          <span className="text-[#94A3B8]">{item.date}</span>
        </div>

        <h3 className="mt-2 font-display text-lg font-bold text-[#F8FAFC]">
          {item.name}
        </h3>
        <p className="mt-1 text-xs text-[#94A3B8]">Issuer: {item.issuer}</p>

        {item.result && (
          <p className="mt-2 inline-block rounded border border-[#253247] bg-[#080D18] px-2.5 py-1 font-mono text-[11px] text-[#F8FAFC]">
            {item.result}
          </p>
        )}

        {item.credentialId && (
          <p className="mt-2 font-mono text-[11px] text-[#94A3B8]">
            ID: {item.credentialId}
          </p>
        )}

        {item.certificateImage && (
          <div className="relative mt-3 h-36 w-full overflow-hidden rounded-lg border border-[#253247] bg-[#080D18]">
            <Image
              src={item.certificateImage}
              alt={`${item.name} badge preview`}
              fill
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-contain p-2"
            />
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-3 border-t border-[#253247] pt-3 font-mono text-xs">
        {item.certificateFile && (
          <a
            href={item.certificateFile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#67E8F9] hover:underline"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Certificate PDF</span>
          </a>
        )}
        {item.credentialUrl && (
          <a
            href={item.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#C4B5FD] hover:underline"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Verify Online</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function CredentialsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-[#253247] pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
          CREDENTIALS &amp; INTELLECTUAL PROPERTY
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
          Verified Courses, Badges, Simulations &amp; Patent Record
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#94A3B8]">
          Each entry below is separated accurately into Course Completions,
          Learning Badges, and Job Simulations using verified certificate files.
        </p>
      </header>

      {/* Published Patent Application */}
      <section className="rounded-2xl border border-[#8B5CF6]/45 bg-[#111B2C]/85 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#253247] pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#C4B5FD]">
              <ShieldCheck className="h-4 w-4" />
              <span>INDIAN PATENT PUBLICATION · APPLICATION NO. {publishedPatent.applicationNumber}</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]">
              {publishedPatent.title}
            </h2>
          </div>

          <a
            href={publishedPatent.documentFile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#67E8F9] px-4 py-2 text-xs font-semibold text-[#080D18] hover:bg-[#a5f3fc]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Open Official IPO Journal PDF</span>
          </a>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3 font-mono text-xs">
          <div className="rounded-lg border border-[#253247] bg-[#080D18]/80 p-3">
            <span className="block text-[#94A3B8]">FILING / PUBLICATION</span>
            <span className="mt-1 block text-[#F8FAFC]">
              Filed {publishedPatent.filingDate} · Published {publishedPatent.publicationDate}
            </span>
          </div>
          <div className="rounded-lg border border-[#253247] bg-[#080D18]/80 p-3">
            <span className="block text-[#94A3B8]">STATUS</span>
            <span className="mt-1 block text-[#C4B5FD]">
              {publishedPatent.status}
            </span>
          </div>
          <div className="rounded-lg border border-[#253247] bg-[#080D18]/80 p-3">
            <span className="block text-[#94A3B8]">JOURNAL</span>
            <span className="mt-1 block text-[#F8FAFC]">
              {publishedPatent.journalRef}
            </span>
          </div>
        </div>

        <div className="mt-4 text-xs leading-relaxed text-[#CBD5E1]">
          <strong className="text-[#F8FAFC]">Co-Inventors: </strong>
          {publishedPatent.coInventors.join(" · ")}
        </div>
        <p className="mt-2 text-xs text-[#94A3B8]">
          {publishedPatent.projectContext} {publishedPatent.disclaimer}
        </p>
      </section>

      {/* Grouped Credential Sections */}
      {groups.map((group) => {
        const items = credentials.filter((c) => c.type === group.type);
        return (
          <section key={group.type} className="space-y-4">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-[#67E8F9]" />
              <div>
                <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
                  {group.type}s ({items.length})
                </h2>
                <p className="text-xs text-[#94A3B8]">{group.subtitle}</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <CredentialCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
