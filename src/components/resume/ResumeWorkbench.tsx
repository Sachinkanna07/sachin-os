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
    headline:
      "Software Engineering & Full-Stack Product Development | Applied AI Systems",
    summary:
      "Computer Science and Engineering undergraduate (8.12 verified Sem I–III; 8.20 self-reported Sem 6) building full-stack web applications, backend systems, and local-first AI runtimes. Experienced in Next.js, TypeScript, Python, PostgreSQL, SQLite, and Kotlin, with guided cybersecurity internship training in NOC/SOC infrastructure monitoring.",
    skills: [
      {
        label: "Languages",
        value: "Python, TypeScript, JavaScript, Java, Kotlin",
      },
      {
        label: "Frontend & Mobile",
        value:
          "React, Next.js (App Router), Tailwind CSS, HTML5, CSS3, Jetpack Compose",
      },
      {
        label: "Backend & Databases",
        value:
          "Node.js, Express.js, FastAPI, Flask, PostgreSQL (Drizzle/Prisma), SQLite, MySQL, Firebase",
      },
      {
        label: "AI & Tooling",
        value:
          "Hybrid Retrieval (BM25 + Vector), MCP, Gemini API, Git, GitHub, Vercel, Zabbix, Seceon",
      },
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
        title: "Giggle Gallery — Full-Stack Art Marketplace (Live MVP)",
        stack: "Next.js, TypeScript, PostgreSQL, Drizzle",
        bullets: [
          "Implemented buyer, seller, and admin workflows with Auth.js, published-only catalog boundaries, and seller-scoped Vercel Blob upload intents.",
          "Built authoritative server-side checkout and an idempotent Razorpay test-mode payment finalizer with row-locked stock decrements and webhook signature verification.",
        ],
      },
      {
        title: "AgentShield — AI Agent Security Gateway (Prototype)",
        stack: "React, Express, PostgreSQL, Prisma",
        bullets: [
          "Designed a 7-stage server-side evaluation proxy (Allow, Approval Required, Block) with deterministic policy rules, a single-use approval window, and pattern-based redaction (with known limits on unstructured or split secrets) using simulated tools.",
        ],
      },
      {
        title: "Civora & KISH (DEMO)",
        stack: "Kotlin, Jetpack Compose, Firebase | React, TypeScript",
        bullets: [
          "Built Civora (Android campus app prototype with role-based timetables, events, QR tickets, food orders, and transport) and KISH (bilingual English/Tamil agricultural procurement demo).",
        ],
      },
    ],
    credentials: [
      "NPTEL Digital Transformation (Elite, 70%, 2026); NPTEL Industry 4.0 & IIoT (Elite, 62%, 2025); Meta Back-End Development (Coursera, 2024); CodeTantra Java (2025); Samsung Innovation Campus AI (2026).",
      "Hackathons & Patent: Participated in IIT Delhi RAKSHAM AI Cybersecurity Hackathon (Team Dot) & Adobe University Hackathon; co-inventor on published Indian Patent Application 202541107144 A (Nov 2025, awaiting examination; publication is not a grant).",
    ],
  },
  ai: {
    headline:
      "Applied AI Engineering | Retrieval Systems, Context Runtimes & Agent Tooling",
    summary:
      "Computer Science and Engineering undergraduate (8.12 verified Sem I–III; 8.20 self-reported Sem 6) focused on practical AI infrastructure, local-first memory runtimes, hybrid retrieval pipelines, Model Context Protocol (MCP) integrations, and deterministic AI safety gateways.",
    skills: [
      {
        label: "AI Systems & Retrieval",
        value:
          "Hybrid Retrieval (BM25 + Dense + RRF), Temporal Memory Modeling, Token-Aware Context Compilation, RAG Evaluation",
      },
      {
        label: "AI Infrastructure & APIs",
        value:
          "Model Context Protocol (MCP), Gemini API, Ollama, OpenAI-Compatible Routing, MongoDB Vector Search (Badge)",
      },
      {
        label: "Languages & Backends",
        value:
          "Python, TypeScript, JavaScript, FastAPI, Express.js, Next.js, Flask, Streamlit",
      },
      {
        label: "Databases & Testing",
        value:
          "SQLite (WAL, FTS/Indexes), PostgreSQL (Drizzle/Prisma), Pytest, Vitest, Git/GitHub",
      },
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
        title: "AgentShield — AI Agent Security Control Plane (Prototype)",
        stack: "React, Express, PostgreSQL, Gemini Advisory",
        bullets: [
          "Engineered a 7-stage server-side proxy governing agent tool calls where deterministic policy rules strictly overrule advisory Gemini Flash prompt-injection checks.",
          "Added a single-use approval window, pattern-based redaction (with known limits on unstructured or split secrets), and safe simulated backend tools.",
        ],
      },
      {
        title: "Sachin AI Chat & Giggle Gallery (Live MVP)",
        stack: "Python, Streamlit, Gemini | Next.js, PostgreSQL",
        bullets: [
          "Built a Gemini-powered Q&A assistant in Python/Streamlit and shipped a full-stack Next.js/PostgreSQL art marketplace with multi-facet search and test-mode Razorpay checkout.",
        ],
      },
    ],
    credentials: [
      "Samsung Innovation Campus — Artificial Intelligence (Jan–Mar 2026); Udacity — AWS AI Practitioner Challenge (Apr 2026); DataCamp — Introduction to Python (2025).",
      "MongoDB Learning Badges: Vector Search Fundamentals; Building AI-Powered Search with MongoDB Vector Search (Credly); Deploying & Evaluating GenAI Apps with MongoDB (Oct 2025).",
      "Training & Patent: Cybersecurity Internship (Training), VSecure Networks (Dec 2025 – Jan 2026); NPTEL Digital Transformation (Elite, 70%); Co-inventor on published Indian Patent Application 202541107144 A (Nov 2025, awaiting examination; publication is not a grant).",
    ],
  },
  cybersecurity: {
    headline:
      "Cybersecurity Trainee | NOC/SOC Monitoring, Network Security & AI Guardrails",
    summary:
      "Computer Science and Engineering undergraduate (8.12 verified Sem I–III; 8.20 self-reported Sem 6) with structured cybersecurity internship training at VSecure Networks (Zabbix NOC alerting and Seceon SOC workflows), foundational security simulations, and software engineering experience building policy enforcement and privacy-filtering prototypes.",
    skills: [
      {
        label: "Monitoring & Operations (Exposure)",
        value:
          "Zabbix (host items, triggers, alerts), Seceon (SIEM log collection & correlation), NOC/SOC workflows",
      },
      {
        label: "Networking & Frameworks",
        value:
          "IP/MAC, TCP/UDP, OSI & TCP/IP models, Firewalls, IDS/IPS, VPNs, NIST CSF, ISO 27001, MITRE ATT&CK",
      },
      {
        label: "Labs & OSINT Exposure",
        value:
          "Kali Linux, VMware Workstation, Shodan, Maltego, Google Dorking, VAPT & Incident Response concepts",
      },
      {
        label: "Engineering & AppSec",
        value:
          "Python, TypeScript, Express.js, Next.js, PostgreSQL, SQLite, Git, HMAC/Webhook verification",
      },
    ],
    projects: [
      {
        title: "AgentShield — AI Agent Security Control Plane (Prototype)",
        stack: "React, Express, PostgreSQL, Prisma",
        bullets: [
          "Built a default-deny security gateway prototype evaluating AI tool calls across identity, schema validation, deterministic policy rules, risk scoring, and human approval queues.",
          "Implemented a single-use approval window with anti-replay enforcement and pattern-based redaction (with known limits on unstructured or split secrets) before PostgreSQL audit logging.",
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
      "Tata — Cybersecurity Analyst Job Simulation (Forage, Aug 2025: IAM fundamentals); AWS — Solutions Architecture Simulation (Jul 2025); IIT Delhi RAKSHAM AI Cybersecurity Hackathon (Team Dot, participation).",
      "NPTEL — Privacy and Security in Online Social Media (Oct 2025); NPTEL — Industry 4.0 & IIoT (Elite, 62%); Meta — Intro to Back-End Development (2024); Patent Application 202541107144 A (published Nov 2025, awaiting examination; not granted).",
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
    <div className="space-y-8 print:space-y-0">
      {/* Document Studio Control Console (hidden when printing) */}
      <div className="rounded border border-[#CBD2DF] bg-[#FFFFFF] print:hidden">
        <div className="flex flex-col justify-between gap-4 border-b border-[#CBD2DF] p-4 sm:p-5 lg:flex-row lg:items-center">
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
                  className={`min-h-[44px] rounded border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                    active
                      ? "border-[#0F141C] bg-[#0F141C] text-[#F3F5F8]"
                      : "border-[#CBD2DF] bg-[#F3F5F8] text-[#46505E] hover:border-[#0F141C] hover:text-[#0F141C]"
                  }`}
                >
                  <span className={active ? "text-[#7AA2FF]" : "text-[#0035C5]"}>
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
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded border border-[#CBD2DF] bg-[#F3F5F8] px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#0F141C] transition-colors hover:border-[#0F141C] hover:bg-[#E8ECF2]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print A4 Sheet</span>
            </button>

            <a
              href={track.fileUrl}
              download={track.filename}
              className="swiss-btn-primary inline-flex min-h-[44px] items-center gap-1.5 bg-[#0047FF] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#FFFFFF]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <a
              href={track.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded border border-[#0F141C] bg-[#FFFFFF] px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#0F141C] transition-colors hover:bg-[#E8ECF2]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open PDF</span>
            </a>
          </div>
        </div>

        {/* Active Edition Brief */}
        <div className="grid gap-4 bg-[#E8ECF2] p-4 sm:grid-cols-12 sm:items-center sm:p-5">
          <div className="sm:col-span-7">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
              {track.badge} · {track.filename}
            </p>
            <p className="mt-1 text-sm text-[#0F141C]">{track.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-1.5 sm:col-span-5 sm:justify-end">
            {track.targetRoles.map((role) => (
              <span
                key={role}
                className="rounded border border-[#CBD2DF] bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#46505E]"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Studio Desk Backdrop + Single-Page A4 Printable ATS Sheet */}
      <div className="rounded border border-[#CBD2DF] bg-[#E8ECF2] p-4 sm:p-8 lg:p-10 print:border-0 print:bg-white print:p-0">
        <article className="resume-print-sheet mx-auto max-w-[794px] rounded border border-[#CBD2DF] bg-[#FFFFFF] p-6 text-[#0F141C] sm:p-10 print:max-w-none print:rounded-none print:border-0 print:p-0 print:text-[9.25px] print:leading-[1.24]">
          <header className="flex flex-col justify-between gap-4 border-b-2 border-[#0F141C] pb-4 sm:flex-row sm:items-end print:flex-row print:items-end print:gap-2 print:pb-1.5">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0F141C] sm:text-3xl print:text-[18px] print:leading-[1.05]">
                {profile.name.toUpperCase()}
              </h2>
              <p className="mt-1 text-xs font-semibold text-[#0F141C] sm:text-sm print:mt-0.5 print:text-[9.5px]">
                {content.headline}
              </p>
              <p className="mt-0.5 text-xs text-[#46505E] print:mt-0 print:text-[8.5px]">
                {profile.location}
              </p>
            </div>
            <div className="space-y-1 text-left font-mono text-[11px] text-[#0F141C] sm:text-right print:space-y-0 print:text-[8.5px]">
              <div>
                {clientEmail ? (
                  <a
                    href={`mailto:${clientEmail}`}
                    className="inline-flex min-h-[24px] items-center py-0.5 font-semibold text-[#0035C5] hover:underline print:inline print:min-h-0 print:py-0 print:text-[#0F141C]"
                  >
                    {clientEmail}
                  </a>
                ) : (
                  <span className="inline-flex min-h-[24px] items-center py-0.5 font-semibold text-[#0035C5] print:inline print:min-h-0 print:py-0">
                    sachin [at] contact via /contact
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 sm:justify-end print:gap-y-0">
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[24px] items-center py-0.5 text-[#0F141C] underline-offset-2 hover:text-[#0035C5] hover:underline print:inline print:min-h-0 print:py-0"
                >
                  github.com/Sachinkanna07
                </a>
                <span className="text-[#46505E]" aria-hidden="true">
                  ·
                </span>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[24px] items-center py-0.5 text-[#0F141C] underline-offset-2 hover:text-[#0035C5] hover:underline print:inline print:min-h-0 print:py-0"
                >
                  linkedin.com/in/sachinkanna12
                </a>
                <span className="text-[#46505E]" aria-hidden="true">
                  ·
                </span>
                <a
                  href={profile.contact.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[24px] items-center py-0.5 text-[#0F141C] underline-offset-2 hover:text-[#0035C5] hover:underline print:inline print:min-h-0 print:py-0"
                >
                  leetcode.com/u/sachinkanna12
                </a>
              </div>
            </div>
          </header>

          <div className="mt-5 space-y-5 text-xs leading-relaxed text-[#0F141C] print:mt-1.5 print:space-y-1.5 print:text-[9.25px] print:leading-[1.24]">
            <section>
              <h3 className="border-b border-[#CBD2DF] pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F141C] print:pb-0.5 print:text-[8.75px]">
                Profile Summary
              </h3>
              <p className="mt-2 text-[#46505E] print:mt-1 print:text-[#0F141C]">
                {content.summary}
              </p>
            </section>

            <section>
              <h3 className="border-b border-[#CBD2DF] pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F141C] print:pb-0.5 print:text-[8.75px]">
                Education
              </h3>
              <div className="mt-2 flex flex-wrap justify-between gap-2 font-semibold text-[#0F141C] print:mt-1">
                <span>
                  {profile.education.degree} — {profile.education.institution}
                </span>
                <span className="font-normal text-[#46505E]">
                  {profile.education.period} | Coimbatore, India
                </span>
              </div>
              <p className="text-[#46505E] print:text-[#0F141C]">
                CGPA: {profile.education.cgpaVerifiedSem3} /{" "}
                {profile.education.scale} (Sem I–III DigiLocker verified) ·{" "}
                {profile.education.cgpa} / {profile.education.scale}{" "}
                (self-reported, {profile.education.academicStatus})
              </p>
              <p className="text-[#46505E] print:text-[#0F141C]">
                Class XII (87%) &amp; Class X (82.8%; 82% in earlier résumé) —
                Vivekanandha Academy Senior Secondary School (CBSE)
              </p>
            </section>

            <section>
              <h3 className="border-b border-[#CBD2DF] pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F141C] print:pb-0.5 print:text-[8.75px]">
                Technical Skills
              </h3>
              <div className="mt-2 space-y-1 print:mt-1 print:space-y-0.5">
                {content.skills.map((s) => (
                  <div key={s.label}>
                    <strong className="text-[#0F141C]">{s.label}: </strong>
                    <span className="text-[#46505E] print:text-[#0F141C]">
                      {s.value}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="border-b border-[#CBD2DF] pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F141C] print:pb-0.5 print:text-[8.75px]">
                Selected Engineering Projects
              </h3>
              <div className="mt-2 space-y-3 print:mt-1 print:space-y-1">
                {content.projects.map((p) => (
                  <div key={p.title}>
                    <div className="flex flex-wrap justify-between gap-2 font-semibold text-[#0F141C]">
                      <span>{p.title}</span>
                      <span className="font-mono text-[11px] font-normal text-[#46505E] print:text-[8.5px]">
                        {p.stack}
                      </span>
                    </div>
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[#46505E] print:mt-0.5 print:space-y-0 print:text-[#0F141C]">
                      {p.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="border-b border-[#CBD2DF] pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F141C] print:pb-0.5 print:text-[8.75px]">
                Cybersecurity Internship (Training)
              </h3>
              <div className="mt-2 flex flex-wrap justify-between gap-2 font-semibold text-[#0F141C] print:mt-1">
                <span>
                  {internshipExperience.role} — {internshipExperience.company}
                </span>
                <span className="font-normal text-[#46505E]">
                  26 Dec 2025 – 25 Jan 2026 (Report: 26 Jan) | Coimbatore
                </span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[#46505E] print:mt-0.5 print:space-y-0 print:text-[#0F141C]">
                <li>
                  Completed guided training supervised by Mr. Sivaguru Narai
                  (Team Lead) covering networking (OSI/TCP-IP, firewalls,
                  IDS/IPS), NIST CSF, ISO 27001, and Incident Response
                  workflows.
                </li>
                <li>
                  Completed Zabbix NOC monitoring labs (trainer Mr. Gowtham) and
                  Seceon SOC threat correlation labs (trainer Mr. Mounish)
                  alongside Kali Linux VM exercises.
                </li>
              </ul>
            </section>

            <section>
              <h3 className="border-b border-[#CBD2DF] pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F141C] print:pb-0.5 print:text-[8.75px]">
                Credentials, Hackathons &amp; Patent Publication
              </h3>
              <ul className="mt-2 list-disc space-y-0.5 pl-4 text-[#46505E] print:mt-0.5 print:space-y-0 print:text-[#0F141C]">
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
