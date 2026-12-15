import { Download, ExternalLink, FileCheck2 } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { resumeTracks } from "@/data/resumes";

export const metadata = buildMetadata({
  title: "Resume Centre",
  description:
    "Download role-targeted, one-page ATS-compatible resumes for Software Engineering, Applied AI Engineering, and Cybersecurity.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-[#253247] pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
          RESUME CENTRE · ROLE-TARGETED EDITIONS
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
          Targeted One-Page ATS Resumes
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#94A3B8]">
          While SACHIN.OS presents interactive systems and diagrams, these three
          downloadable PDFs follow a clean single-column ATS layout with
          clickable links, updated 11-project highlights, and direct phone
          contact included for recruiters.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        {resumeTracks.map((track) => (
          <article
            key={track.id}
            className="flex flex-col justify-between rounded-2xl border border-[#253247] bg-[#111B2C]/85 p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span className="text-[#67E8F9]">{track.index}</span>
                <span className="rounded border border-[#253247] bg-[#080D18] px-2 py-0.5 text-[10px] text-[#C4B5FD]">
                  {track.badge}
                </span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-bold text-[#F8FAFC]">
                {track.title}
              </h2>
              <p className="mt-1 text-xs text-[#94A3B8]">{track.subtitle}</p>

              <div className="mt-5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#67E8F9]">
                  Target Roles
                </p>
                <ul className="mt-1.5 space-y-1 text-xs text-[#CBD5E1]">
                  {track.targetRoles.map((r) => (
                    <li key={r}>• {r}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#67E8F9]">
                  Featured on This Version
                </p>
                <ul className="mt-1.5 space-y-1 text-xs text-[#CBD5E1]">
                  {track.highlightedProjects.map((p) => (
                    <li key={p}>• {p}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-xl border border-[#253247] bg-[#080D18]/80 p-3.5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-[#94A3B8]">
                  <FileCheck2 className="h-3.5 w-3.5 text-[#67E8F9]" />
                  <span>ATS Checklist</span>
                </div>
                <ul className="mt-2 space-y-1 text-[11px] text-[#94A3B8]">
                  {track.keyFocus.map((k) => (
                    <li key={k}>— {k}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#253247] pt-4">
              <a
                href={track.fileUrl}
                download={track.filename}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#67E8F9] px-4 py-2.5 text-xs font-semibold text-[#080D18] hover:bg-[#a5f3fc]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </a>
              <a
                href={track.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#253247] bg-[#080D18] px-3.5 py-2.5 text-xs font-medium text-[#F8FAFC] hover:border-[#67E8F9]/60"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Preview</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
