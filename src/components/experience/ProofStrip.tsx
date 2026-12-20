import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { internshipExperience } from "@/data/experience";
import { credentials, publishedPatent } from "@/data/credentials";
import { ScrollReveal } from "@/components/motion/MotionPrimitives";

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
    capability: "Backend & Workflow Engineering",
    projectName: "KISH",
    slug: "kish",
    proof: "Sequential procurement state machine with bilingual EN / தமிழ் UI",
  },
  {
    capability: "Android Development",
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
    <section
      aria-labelledby="proof-strip-heading"
      className="mx-auto max-w-6xl px-4 sm:px-6"
    >
      <ScrollReveal>
        <div className="pb-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
            04 · VERIFIED BACKGROUND &amp; EVIDENCE
          </p>
          <h2
            id="proof-strip-heading"
            className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
          >
            Experience, Credentials &amp; Project-Backed Capabilities
          </h2>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="grid gap-10 border-t border-[#1F2D42] pt-8 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <div className="divide-y divide-[#1F2D42] border-b border-[#1F2D42]">
              <div className="pb-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                    {internshipExperience.company} — {internshipExperience.role}
                  </h3>
                  <span className="font-mono text-[11px] text-[#67E8F9]">
                    26 Dec 2025 – 25 Jan 2026
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                  Hands-on lab exposure with Zabbix NOC monitoring and Seceon SOC
                  log correlation alongside networking, NIST/MITRE, and VAPT
                  fundamentals.
                </p>
              </div>

              <div className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                    {profile.education.shortInstitution} · {profile.education.degree}
                  </h3>
                  <span className="font-mono text-[11px] text-[#67E8F9]">
                    {profile.education.cgpa}/{profile.education.scale} CGPA
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#9AA9BD]">
                  {profile.education.institution} ({profile.education.period}) ·{" "}
                  {profile.education.academicStatus}
                </p>
              </div>

              <div className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                    Indian Patent Application {publishedPatent.applicationNumber}
                  </h3>
                  <span className="rounded border border-[#A78BFA]/40 bg-[#A78BFA]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#EDE9FE]">
                    Published Application · Not Granted
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                  &ldquo;{publishedPatent.title}&rdquo; — Published{" "}
                  {publishedPatent.publicationDate} in Official Patent Journal;
                  publication is not a granted patent.
                </p>
              </div>

              <div className="py-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9AA9BD]">
                  Selected Verified Courses
                </p>
                <ul className="mt-2.5 space-y-2">
                  {selectedCourses.map((course) => (
                    <li
                      key={course.id}
                      className="flex flex-wrap items-baseline justify-between gap-2 text-xs"
                    >
                      <span className="font-medium text-[#F8FAFC]">
                        {course.name}
                      </span>
                      <span className="font-mono text-[11px] text-[#9AA9BD]">
                        {course.issuer} · {course.date}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 font-mono text-xs">
              <Link
                href="/experience"
                className="inline-flex items-center gap-1 text-[#67E8F9] hover:underline"
              >
                <span>Experience &amp; Internship</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/credentials"
                className="inline-flex items-center gap-1 text-[#67E8F9] hover:underline"
              >
                <span>All {credentials.length} Credentials</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center gap-1 text-[#67E8F9] hover:underline"
              >
                <span>Résumé Editions</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="flex items-baseline justify-between pb-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#A78BFA]">
                Project-Backed Capabilities
              </h3>
              <span className="font-mono text-[11px] text-[#9AA9BD]">
                Capability → Evidence
              </span>
            </div>

            <div className="divide-y divide-[#1F2D42] border-y border-[#1F2D42]">
              {CAPABILITY_EVIDENCE_MAP.map((row) => (
                <Link
                  key={row.slug}
                  href={`/projects/${row.slug}`}
                  data-cursor="CASE →"
                  className="group flex items-center justify-between gap-4 px-2 py-3.5 transition-colors hover:bg-[#0C1424]/75"
                >
                  <div className="min-w-0">
                    <div className="font-display text-sm font-bold text-[#F8FAFC] group-hover:text-[#67E8F9]">
                      {row.capability}
                    </div>
                    <div className="mt-0.5 truncate text-xs text-[#9AA9BD]">
                      {row.proof}
                    </div>
                  </div>

                  <div className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-[#67E8F9]">
                    <span>{row.projectName}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
