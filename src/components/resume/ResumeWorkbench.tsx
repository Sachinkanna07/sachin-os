"use client";

import { useState, useSyncExternalStore } from "react";
import { Download, ExternalLink, Printer } from "lucide-react";
import { profile } from "@/data/profile";
import { internshipExperience } from "@/data/experience";
import { resumeTracks, type ResumeTrack } from "@/data/resumes";

const EMAIL_CHAR_PARTS = [
  [115, 97, 99, 104, 105, 110, 107, 97, 110, 110, 97, 115, 97, 110, 107, 97, 114],
  [103, 109, 97, 105, 108, 46, 99, 111, 109],
] as const;

const emptySubscribe = () => () => {};
function useClientResumeEmail(): string | null {
  return useSyncExternalStore(
    emptySubscribe,
    () => assembleResumeEmail(),
    () => null
  );
}

interface TrackContent {
  headline: string;
  summary: string;
  skills: { label: string; value: string }[];
  projects: { title: string; stack: string; bullets: string[] }[];
  credentials: string[];
}

const TRACK_DETAILS: Record<ResumeTrack["id"], TrackContent> = {
  software: {
    headline: profile.headline,
    summary:
      "Computer Science and Engineering undergraduate (8.20 CGPA) building full-stack web applications, backend systems, and local-first AI runtimes. Experienced in Next.js, TypeScript, Python, PostgreSQL, SQLite, and Kotlin, with hands-on cybersecurity internship training in NOC/SOC monitoring.",
    skills: [
      { label: "Languages", value: "Python, TypeScript, JavaScript, Java, Kotlin" },
      { label: "Frontend & Mobile", value: "React, Next.js (App Router), Tailwind CSS, HTML5, CSS3, Jetpack Compose" },
      { label: "Backend & Databases", value: "Node.js, Express.js, FastAPI, Flask, PostgreSQL (Drizzle/Prisma), SQLite, MySQL, Firebase" },
      { label: "AI & Tooling", value: "Hybrid Retrieval (BM25 + Vector), MCP, Gemini API, Git, GitHub, Vercel, Zabbix, Seceon" },
    ],
    projects: [
      {
        title: "ContextOS — Local-First AI Memory Runtime (v1.0.0-rc4)",
        stack: "Python, SQLite, FastAPI, MCP",
        bullets: [
          "Engineered a local-first memory daemon with temporal lifecycle resolution, pre-persistence secret scanning, BM25 + dense RRF retrieval, and a token-aware context compiler.",
          "Exposed CLI, REST loopback API, and optional STDIO MCP interfaces; documented 813 passing tests for the v1.0.0-rc4 prerelease.",
        ],
      },
      {
        title: "Giggle Gallery — Full-Stack Art Marketplace (Live Demo)",
        stack: "Next.js, TypeScript, PostgreSQL, Drizzle",
        bullets: [
          "Implemented buyer, seller, and admin workflows with Auth.js, published-only catalog boundaries, and seller-scoped Vercel Blob upload intents.",
          "Built authoritative server-side checkout and an idempotent Razorpay test-mode payment finalizer with row-locked stock decrements and webhook signature verification.",
        ],
      },
      {
        title: "AgentShield — AI Agent Security Gateway Prototype",
        stack: "React, Express, PostgreSQL, Prisma",
        bullets: [
          "Designed a 7-stage server-side evaluation proxy (Allow, Approval Required, Block) with deterministic policy rules, a single-use approval window, and pattern-based audit redaction using simulated tools.",
        ],
      },
      {
        title: "Civora & KISH",
        stack: "Kotlin, Jetpack Compose, Firebase | React, TypeScript",
        bullets: [
          "Built Civora (Android campus app with role-based timetables, events, QR tickets, food orders, and transport) and KISH (bilingual Tamil/English agricultural procurement demo).",
        ],
      },
    ],
    credentials: [
      "NPTEL Digital Transformation (Elite, 70%, 2026); NPTEL Industry 4.0 & IIoT (Elite, 62%, 2025); Meta Back-End Development (Coursera, 2024); CodeTantra Java (2025); Samsung Innovation Campus AI (2026).",
      "Co-inventor on published Indian Patent Application 202541107144 A (Nov 2025, awaiting examination; publication is not a grant).",
    ],
  },
  ai: {
    headline:
      "Applied AI Engineering | Retrieval Systems, Context Runtimes & Agent Tooling",
    summary:
      "Computer Science and Engineering undergraduate (8.20 CGPA) focused on practical AI infrastructure, local-first memory runtimes, hybrid retrieval pipelines, Model Context Protocol (MCP) integrations, and deterministic AI safety gateways.",
    skills: [
      { label: "AI Systems & Retrieval", value: "Hybrid Retrieval (BM25 + Dense + RRF), Temporal Memory Modeling, Token-Aware Context Compilation, RAG Evaluation" },
      { label: "AI Infrastructure & APIs", value: "Model Context Protocol (MCP), Gemini API, Ollama, OpenAI-Compatible Routing, MongoDB Vector Search (Badge)" },
      { label: "Languages & Backends", value: "Python, TypeScript, JavaScript, FastAPI, Express.js, Next.js, Flask, Streamlit" },
      { label: "Databases & Testing", value: "SQLite (WAL, Indexes), PostgreSQL (Drizzle/Prisma), Pytest, Vitest, Git/GitHub" },
    ],
    projects: [
      {
        title: "ContextOS — Local-First AI Memory Runtime (v1.0.0-rc4)",
        stack: "Python, SQLite, FastAPI, BM25 + Dense, MCP",
        bullets: [
          "Built a model-independent memory daemon combining PatternSecretScanner, slot-key temporal state resolution, BM25 + dense vector RRF fusion, and a knapsack Context Compiler.",
          "Implemented contextos inspect explainability traces, multi-provider routing (Ollama, OpenAI, Anthropic, Gemini adapters), and optional STDIO MCP server.",
          "Documented 813 passing tests for RC4; synthetic 100/1,000-record local benchmarks achieved 0.800 MRR and 69.6%–77.5% compiled body token reduction (answer quality not claimed).",
        ],
      },
      {
        title: "AgentShield — AI Agent Security Control Plane",
        stack: "React, Express, PostgreSQL, Gemini Advisory",
        bullets: [
          "Engineered a 7-stage server-side proxy governing agent tool calls where deterministic policy rules strictly overrule advisory Gemini Flash prompt-injection checks.",
          "Added single-use approval window tokens, pattern-based PII/secret redaction (with known limits against unstructured or encoded secrets), and safe simulated backend tools.",
        ],
      },
      {
        title: "Sachin AI Chat & Giggle Gallery",
        stack: "Python, Streamlit, Gemini | Next.js, PostgreSQL",
        bullets: [
          "Built a Gemini-powered Q&A assistant in Python/Streamlit and shipped a full-stack Next.js/PostgreSQL art marketplace with multi-facet search and test-mode Razorpay checkout.",
        ],
      },
    ],
    credentials: [
      "Samsung Innovation Campus — Artificial Intelligence (Jan–Mar 2026); Udacity — AWS AI Practitioner Challenge (Apr 2026); DataCamp — Introduction to Python (2025).",
      "MongoDB Learning Badges: Vector Search Fundamentals; Building AI-Powered Search with MongoDB Vector Search (Credly); Deploying & Evaluating GenAI Apps with MongoDB (Oct 2025).",
    ],
  },
  cybersecurity: {
    headline:
      "Cybersecurity Trainee | NOC/SOC Monitoring, Network Security & AI Guardrails",
    summary:
      "Computer Science and Engineering undergraduate (8.20 CGPA) with structured cybersecurity internship training at VSecure Networks (Zabbix NOC alerting and Seceon SOC workflows), foundational security simulations, and software engineering experience building policy enforcement and privacy-filtering prototypes.",
    skills: [
      { label: "Monitoring & Operations (Exposure)", value: "Zabbix (host items, triggers, alerts), Seceon (SIEM log collection & correlation), NOC/SOC workflows" },
      { label: "Networking & Frameworks", value: "IP/MAC, TCP/UDP, OSI & TCP/IP models, Firewalls, IDS/IPS, VPNs, NIST CSF, ISO 27001, MITRE ATT&CK" },
      { label: "Labs & OSINT Exposure", value: "Kali Linux, VMware Workstation, Shodan, Maltego, Google Dorking, VAPT & Incident Response concepts" },
      { label: "Engineering & AppSec", value: "Python, TypeScript, Express.js, Next.js, PostgreSQL, SQLite, Git, HMAC/Webhook verification" },
    ],
    projects: [
      {
        title: "AgentShield — AI Agent Security Control Plane",
        stack: "React, Express, PostgreSQL, Prisma",
        bullets: [
          "Built a default-deny security gateway prototype evaluating AI tool calls across identity, schema validation, deterministic policy rules, risk scoring, and human approval queues.",
          "Implemented single-use anti-replay approval tokens and pre-persistence pattern-based redaction ([REDACTED_SECRET], [REDACTED_PII]) for audit logs.",
        ],
      },
      {
        title: "ContextOS & Giggle Gallery",
        stack: "Python, SQLite | Next.js, PostgreSQL",
        bullets: [
          "Implemented PatternSecretScanner and terminal escape-sequence sanitization in ContextOS to prevent accidental credential persistence and ANSI injection.",
          "Enforced server-owned authorization, scoped upload intents, CSP headers, and HMAC raw-body Razorpay webhook verification in Giggle Gallery.",
        ],
      },
    ],
    credentials: [
      "Tata — Cybersecurity Analyst Job Simulation (Forage, Aug 2025); AWS — Solutions Architecture Job Simulation (Forage, Jul 2025).",
      "NPTEL — Privacy and Security in Online Social Media (Oct 2025); NPTEL — Industry 4.0 & IIoT (Elite, 62%); Meta — Intro to Back-End Development (2024).",
    ],
  },
};

function assembleResumeEmail(): string {
  const local = String.fromCharCode(...EMAIL_CHAR_PARTS[0]);
  const domain = String.fromCharCode(...EMAIL_CHAR_PARTS[1]);
  return `${local}@${domain}`;
}

export function ResumeWorkbench() {
  const [activeId, setActiveId] = useState<ResumeTrack["id"]>("software");
  const clientEmail = useClientResumeEmail();
  const track = resumeTracks.find((t) => t.id === activeId) ?? resumeTracks[0];
  const content = TRACK_DETAILS[track.id];

  return (
    <div className="space-y-8">
      {/* Document Studio Control Console (hidden when printing) */}
      <div className="border border-[#DAD6CC] bg-[#FAF8F4] print:hidden">
        <div className="flex flex-col justify-between gap-4 border-b border-[#DAD6CC] p-4 sm:p-5 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Select targeted resume edition"
            className="flex flex-wrap gap-2"
          >
            {resumeTracks.map((t) => {
              const active = t.id === track.id;
              return (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveId(t.id)}
                  className={`min-h-[42px] border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                    active
                      ? "border-[#141413] bg-[#141413] text-[#FAF8F4]"
                      : "border-[#DAD6CC] bg-[#F6F3EC] text-[#5E5C57] hover:border-[#141413] hover:text-[#141413]"
                  }`}
                >
                  <span className={active ? "text-[#C8F135]" : "text-[#A82E12]"}>
                    {t.index}
                  </span>{" "}
                  · {t.title.replace(" Resume", "")}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#DAD6CC] bg-[#F6F3EC] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[#141413] transition-colors hover:border-[#141413]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print Sheet</span>
            </button>

            <a
              href={track.fileUrl}
              download={track.filename}
              className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#B83214] bg-[#B83214] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#FAF8F4] transition-colors hover:border-[#A82E12] hover:bg-[#A82E12]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>

            <a
              href={track.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#141413] bg-transparent px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[#141413] transition-colors hover:bg-[#EFECE3]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Open PDF</span>
            </a>
          </div>
        </div>

        {/* Active Edition Brief */}
        <div className="grid gap-4 bg-[#EFECE3] p-4 sm:grid-cols-12 sm:items-center sm:p-5">
          <div className="sm:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A82E12]">
              {track.badge} · {track.filename}
            </p>
            <p className="mt-1 text-sm text-[#2A2927]">{track.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-1.5 sm:col-span-5 sm:justify-end">
            {track.targetRoles.map((role) => (
              <span
                key={role}
                className="border border-[#DAD6CC] bg-[#FAF8F4] px-2 py-0.5 font-mono text-[10px] text-[#5E5C57]"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Studio Desk Backdrop + Printable ATS-Compliant Single-Column Sheet */}
      <div className="border border-[#DAD6CC] bg-[#EFECE3] p-4 sm:p-8 lg:p-10 print:border-0 print:bg-white print:p-0">
        <article className="mx-auto max-w-4xl border border-[#DAD6CC] bg-white p-6 text-[#141413] sm:p-10 print:max-w-none print:border-0 print:p-0">
          <header className="flex flex-col justify-between gap-4 border-b-2 border-[#141413] pb-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-serif text-3xl font-normal tracking-tight text-[#141413] sm:text-4xl">
                {profile.name.toUpperCase()}
              </h2>
              <p className="mt-1 text-xs font-semibold text-[#2A2927] sm:text-sm">
                {content.headline}
              </p>
              <p className="mt-1 text-xs text-[#5E5C57]">{profile.location}</p>
            </div>
            <div className="space-y-0.5 text-left font-mono text-[11px] text-[#2A2927] sm:text-right">
              <div>
                {clientEmail ? (
                  <a
                    href={`mailto:${clientEmail}`}
                    className="text-[#A82E12] hover:underline"
                  >
                    {clientEmail}
                  </a>
                ) : (
                  <span className="text-[#A82E12]">sachin [at] contact via /contact</span>
                )}
              </div>
              <div className="flex flex-wrap gap-x-2 sm:justify-end">
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#141413] underline-offset-2 hover:text-[#A82E12] hover:underline"
                >
                  github.com/Sachinkanna07
                </a>
                <span className="text-[#595751]">·</span>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#141413] underline-offset-2 hover:text-[#A82E12] hover:underline"
                >
                  linkedin.com/in/sachinkanna12
                </a>
                <span className="text-[#595751]">·</span>
                <a
                  href={profile.contact.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#141413] underline-offset-2 hover:text-[#A82E12] hover:underline"
                >
                  leetcode.com/u/sachinkanna12
                </a>
              </div>
              <div className="text-[10px] text-[#5E5C57] print:hidden">
                Phone contact included on downloadable PDF version
              </div>
            </div>
          </header>

          <div className="mt-5 space-y-5 text-xs leading-relaxed text-[#2A2927]">
            <section>
              <h3 className="border-b border-[#DAD6CC] pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141413]">
                Profile Summary
              </h3>
              <p className="mt-2">{content.summary}</p>
            </section>

            <section>
              <h3 className="border-b border-[#DAD6CC] pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141413]">
                Education
              </h3>
              <div className="mt-2 flex flex-wrap justify-between gap-2 font-semibold text-[#141413]">
                <span>
                  {profile.education.degree} — {profile.education.institution}
                </span>
                <span className="font-normal text-[#5E5C57]">
                  {profile.education.period} | Coimbatore, India
                </span>
              </div>
              <p className="text-[#2A2927]">
                Overall CGPA: {profile.education.cgpa} / {profile.education.scale}{" "}
                ({profile.education.academicStatus}) · Class XII CBSE (87%) ·
                Class X CBSE (82.8%)
              </p>
            </section>

            <section>
              <h3 className="border-b border-[#DAD6CC] pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141413]">
                Technical Skills
              </h3>
              <div className="mt-2 space-y-1">
                {content.skills.map((s) => (
                  <div key={s.label}>
                    <strong className="text-[#141413]">{s.label}: </strong>
                    <span>{s.value}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="border-b border-[#DAD6CC] pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141413]">
                Selected Engineering Projects
              </h3>
              <div className="mt-2 space-y-3">
                {content.projects.map((p) => (
                  <div key={p.title}>
                    <div className="flex flex-wrap justify-between gap-2 font-semibold text-[#141413]">
                      <span>{p.title}</span>
                      <span className="font-mono text-[11px] font-normal text-[#5E5C57]">
                        {p.stack}
                      </span>
                    </div>
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[#2A2927]">
                      {p.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="border-b border-[#DAD6CC] pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141413]">
                Internship Experience
              </h3>
              <div className="mt-2 flex flex-wrap justify-between gap-2 font-semibold text-[#141413]">
                <span>
                  {internshipExperience.role}, {internshipExperience.company}
                </span>
                <span className="font-normal text-[#5E5C57]">
                  {internshipExperience.period} | Coimbatore
                </span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4">
                <li>
                  Completed guided cybersecurity training covering networking
                  fundamentals, OSI/TCP-IP, NIST CSF, ISO 27001, MITRE ATT&amp;CK,
                  and Incident Response workflows (training/monitoring exposure;
                  not production penetration testing or SOC employment).
                </li>
                <li>
                  Configured Zabbix hosts, items, triggers, and alerts for NOC
                  monitoring and observed Seceon SIEM log correlation and Kali
                  Linux lab exercises.
                </li>
              </ul>
            </section>

            <section>
              <h3 className="border-b border-[#DAD6CC] pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141413]">
                Credentials &amp; Patent Publication
              </h3>
              <ul className="mt-2 list-disc space-y-0.5 pl-4">
                {content.credentials.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
