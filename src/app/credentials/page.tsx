import Image from "next/image";
import { Award, ExternalLink, FileText, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import {
  CREDENTIAL_CATEGORIES,
  credentials,
  publishedPatent,
  type CredentialItem,
} from "@/data/credentials";

export const metadata = buildMetadata({
  title: "Credentials & Patent Record",
  description:
    "Verified credentials organized across University, NPTEL, AI & ML, Backend & Full-Stack, Cloud & DevOps, Cybersecurity, Developer Tools, plus published Indian patent application 202541107144 A.",
  path: "/credentials",
});

function CredentialCard({ item }: { item: CredentialItem }) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-[#263449] bg-[#121D2E]/85 p-5">
      <div>
        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
          <span className="text-[#67E8F9]">{item.type}</span>
          <span className="text-[#9AA9BD]">{item.date}</span>
        </div>

        <h3 className="mt-2 font-display text-lg font-bold text-[#F8FAFC]">
          {item.name}
        </h3>
        <p className="mt-1 text-xs text-[#9AA9BD]">Issuer: {item.issuer}</p>

        {item.result && (
          <p className="mt-2 inline-block rounded border border-[#263449] bg-[#080D18] px-2.5 py-1 font-mono text-[11px] text-[#F8FAFC]">
            {item.result}
          </p>
        )}

        {item.credentialId && (
          <p className="mt-2 font-mono text-[11px] text-[#9AA9BD]">
            ID: {item.credentialId}
          </p>
        )}

        {item.certificateImage && (
          <div className="relative mt-3 h-36 w-full overflow-hidden rounded-lg border border-[#263449] bg-[#080D18]">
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

      {(item.certificateFile || item.credentialUrl) && (
        <div className="mt-4 flex flex-wrap gap-3 border-t border-[#263449] pt-3 font-mono text-xs">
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
              className="inline-flex items-center gap-1.5 text-[#EDE9FE] hover:underline"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#A78BFA]" />
              <span>Verify Online</span>
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default function CredentialsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-[#263449] pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
          CREDENTIALS &amp; INTELLECTUAL PROPERTY
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
          Academic Courses, Badges, Simulations &amp; Patent Publication
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#9AA9BD]">
          Organized across seven categories using verified records. Private
          documents containing internal university identifiers are excluded from
          public hosting.
        </p>
      </header>

      {/* Published Patent Application */}
      <section className="rounded-2xl border border-[#A78BFA]/45 bg-[#121D2E]/90 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#263449] pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#EDE9FE]">
              <ShieldCheck className="h-4 w-4 text-[#A78BFA]" />
              <span>
                INDIAN PATENT PUBLICATION · APPLICATION NO.{" "}
                {publishedPatent.applicationNumber}
              </span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]">
              {publishedPatent.title}
            </h2>
          </div>

          <a
            href={publishedPatent.documentFile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#67E8F9] px-4 py-2 text-xs font-semibold text-[#080D18] hover:bg-[#a5f3fc]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Open Official IPO Journal PDF</span>
          </a>
        </div>

        <div className="mt-4 grid gap-4 font-mono text-xs sm:grid-cols-3">
          <div className="rounded-lg border border-[#263449] bg-[#080D18]/85 p-3">
            <span className="block text-[#9AA9BD]">FILING / PUBLICATION</span>
            <span className="mt-1 block text-[#F8FAFC]">
              Filed {publishedPatent.filingDate} · Published{" "}
              {publishedPatent.publicationDate}
            </span>
          </div>
          <div className="rounded-lg border border-[#263449] bg-[#080D18]/85 p-3">
            <span className="block text-[#9AA9BD]">STATUS</span>
            <span className="mt-1 block text-[#EDE9FE]">
              {publishedPatent.status}
            </span>
          </div>
          <div className="rounded-lg border border-[#263449] bg-[#080D18]/85 p-3">
            <span className="block text-[#9AA9BD]">JOURNAL</span>
            <span className="mt-1 block text-[#F8FAFC]">
              {publishedPatent.journalRef}
            </span>
          </div>
        </div>

        <div className="mt-4 text-xs leading-relaxed text-[#CBD5E1]">
          <strong className="text-[#F8FAFC]">Co-Inventors: </strong>
          {publishedPatent.coInventors.join(" · ")}
        </div>
        <p className="mt-2 text-xs text-[#9AA9BD]">
          {publishedPatent.projectContext} {publishedPatent.disclaimer}
        </p>
      </section>

      {/* 7 Credential Categories */}
      {CREDENTIAL_CATEGORIES.map((category) => {
        const items = credentials.filter((c) => c.category === category);
        if (items.length === 0) return null;
        return (
          <section key={category} className="space-y-4">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-[#67E8F9]" />
              <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
                {category} ({items.length})
              </h2>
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
