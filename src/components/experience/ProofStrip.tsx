import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { credentials, publishedPatent } from "@/data/credentials";

const SELECTED_CREDENTIAL_IDS = [
  "mongodb-ai-powered-search",
  "meta-backend-dev",
  "samsung-sic-ai",
] as const;

const CAPABILITY_EVIDENCE_MAP = [
  {
    capability: "Applied AI & Retrieval",
    projectName: "ContextOS",
    slug: "contextos",
    proof: "BM25 + dense RRF, temporal slot keys, knapsack compiler",
  },
  {
    capability: "Full-Stack Engineering",
    projectName: "Giggle Gallery",
    slug: "giggle-gallery",
    proof: "Next.js, Drizzle/PostgreSQL, scoped Blob uploads, idempotent checkout",
  },
  {
    capability: "Backend & Workflow Systems",
    projectName: "KISH",
    slug: "kish",
    proof: "Sequential procurement state machine with bilingual EN / தமிழ் UI",
  },
  {
    capability: "Native Android Development",
    projectName: "Civora",
    slug: "civora",
    proof: "Kotlin, Jetpack Compose, 7 Firebase custom-claim workspaces",
  },
  {
    capability: "AI Security Architecture",
    projectName: "AgentShield",
    slug: "agentshield",
    proof: "7-stage deterministic policy gateway, 300s tokens, PII redaction",
  },
] as const;

export function ProofStrip() {
  const selectedCourses = SELECTED_CREDENTIAL_IDS.map((id) =>
    credentials.find((item) => item.id === id)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="grid gap-10 border-t border-[#DAD6CC] pt-10 lg:grid-cols-12 lg:gap-12">
      {/* Left: Verified Courses & Patent Disclosure */}
      <div className="min-w-0 space-y-6 lg:col-span-6">
        <div className="border border-[#DAD6CC] bg-[#FAF8F4] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C93818]">
              Indian Patent Application
            </span>
            <span className="border border-[#141413]/25 bg-[#EFECE3] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#141413]">
              Published application — not granted
            </span>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold text-[#141413]">
            Application No. {publishedPatent.applicationNumber}
          </h3>
          <p className="mt-1.5 font-serif text-base italic text-[#141413]">
            &ldquo;{publishedPatent.title}&rdquo;
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#5E5C57]">
            Published {publishedPatent.publicationDate} in{" "}
            {publishedPatent.journalRef}. {publishedPatent.disclaimer}
          </p>
        </div>

        <div className="border-t border-[#DAD6CC] pt-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E5C57]">
              Selected Verified Credentials
            </h3>
            <Link
              href="/credentials"
              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#C93818] hover:underline"
            >
              <span>View all {credentials.length}</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-3 divide-y divide-[#DAD6CC] border-y border-[#DAD6CC]">
            {selectedCourses.map((course) => (
              <li
                key={course.id}
                className="flex flex-wrap items-baseline justify-between gap-2 py-3 text-xs"
              >
                <span className="font-medium text-[#141413]">{course.name}</span>
                <span className="font-mono text-[11px] text-[#5E5C57]">
                  {course.issuer} · {course.date}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right: Project-Backed Capabilities Map */}
      <div className="min-w-0 lg:col-span-6">
        <div className="flex items-baseline justify-between pb-3">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C93818]">
            Project-Backed Capabilities
          </h3>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5E5C57]">
            Claim → Evidence
          </span>
        </div>

        <div className="divide-y divide-[#DAD6CC] border-y border-[#141413]">
          {CAPABILITY_EVIDENCE_MAP.map((row) => (
            <Link
              key={row.slug}
              href={`/projects/${row.slug}`}
              className="group flex items-center justify-between gap-4 px-2 py-3.5 transition-colors hover:bg-[#FAF8F4]"
            >
              <div className="min-w-0">
                <div className="font-display text-sm font-bold text-[#141413] transition-colors group-hover:text-[#C93818]">
                  {row.capability}
                </div>
                <div className="mt-0.5 truncate text-xs text-[#5E5C57]">
                  {row.proof}
                </div>
              </div>

              <div className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[#141413] transition-colors group-hover:text-[#C93818]">
                <span>{row.projectName}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-6 font-mono text-xs">
          <Link
            href="/experience"
            className="inline-flex items-center gap-1 font-semibold text-[#141413] underline decoration-[#DAD6CC] underline-offset-4 transition-colors hover:text-[#C93818] hover:decoration-[#C93818]"
          >
            <span>Experience &amp; VSecure Report</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/resume"
            className="inline-flex items-center gap-1 font-semibold text-[#141413] underline decoration-[#DAD6CC] underline-offset-4 transition-colors hover:text-[#C93818] hover:decoration-[#C93818]"
          >
            <span>3 Targeted Résumé Editions</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
