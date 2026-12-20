"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, FileText, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { KineticLines, Magnetic } from "@/components/motion/MotionPrimitives";

const EDITORIAL_METRICS = [
  { value: profile.education.cgpa, label: "CGPA", detail: `Scale / ${profile.education.scale}` },
  { value: "11", label: "Projects", detail: "5 Flagship · 6 Archive" },
  { value: "01", label: "VSecure Internship", detail: "Cyber Security · Dec 2025–Jan 2026" },
] as const;

const SPATIAL_SYSTEM_NODES = [
  {
    id: "giggle-gallery",
    index: "01",
    label: "Giggle Gallery",
    domain: "LIVE WEB PRODUCT",
    status: "LIVE",
    dotClass: "bg-emerald-400",
    anchor: "#showcase-giggle-gallery",
    detail: "Next.js + Neon PostgreSQL + Idempotent Checkout",
    posClass: "lg:-left-4 lg:top-6",
  },
  {
    id: "contextos",
    index: "02",
    label: "ContextOS",
    domain: "LOCAL AI MEMORY",
    status: "LOCAL",
    dotClass: "bg-[#67E8F9]",
    anchor: "#showcase-contextos",
    detail: "Python + SQLite WAL + Hybrid BM25/RRF + MCP",
    posClass: "lg:-right-4 lg:top-14",
  },
  {
    id: "kish",
    index: "03",
    label: "KISH",
    domain: "BILINGUAL WORKFLOW",
    status: "LIVE",
    dotClass: "bg-emerald-400",
    anchor: "#showcase-kish",
    detail: "EN / தமிழ் Agricultural Procurement State Machine",
    posClass: "lg:-left-4 lg:bottom-28",
  },
  {
    id: "agentshield",
    index: "05",
    label: "AgentShield",
    domain: "POLICY GATEWAY",
    status: "PROTOTYPE",
    dotClass: "bg-amber-400",
    anchor: "#showcase-agentshield",
    detail: "Deterministic Tool Boundary · ALLOW / HOLD / BLOCK",
    posClass: "lg:-right-4 lg:bottom-28",
  },
] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeNodeId, setActiveNodeId] = useState<string>(SPATIAL_SYSTEM_NODES[0].id);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const activeNode =
    SPATIAL_SYSTEM_NODES.find((n) => n.id === activeNodeId) ??
    SPATIAL_SYSTEM_NODES[0];

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 5).toFixed(2)),
      ry: Number((nx * 6).toFixed(2)),
    });
  };

  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12 lg:pb-16 lg:pt-14">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Kinetic Workspace Identity & Intro */}
        <div className="min-w-0 lg:col-span-7">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#1F2D42] bg-[#0C1424]/85 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#67E8F9]"
          >
            <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
              <span className="beacon-ring absolute inset-0 rounded-full bg-[#4ADE80]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
            </span>
            <span>
              {profile.name} · B.E. CSE ({profile.education.period}) ·{" "}
              {profile.education.shortInstitution}
            </span>
          </motion.div>

          <h1 className="mt-5 font-display text-[2.2rem] font-bold leading-[1.05] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.55rem]">
            <KineticLines
              lines={[
                "Building intelligent",
                "systems. Engineering",
                "meaningful products.",
              ]}
            />
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-[17px]"
          >
            Computer Science and Engineering undergraduate at{" "}
            <span className="font-medium text-[#F8FAFC]">
              {profile.education.institution}
            </span>{" "}
            building local-first AI memory runtimes, transactional full-stack
            web products, deterministic agent security gateways, and native
            Android applications.
          </motion.p>

          {/* Magnetic CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a
                href="#flagship-showcases"
                data-cursor="EXPLORE ↓"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#67E8F9] px-5 py-2.5 text-sm font-semibold text-[#060A13] shadow-lg shadow-[#67E8F9]/15 transition-colors hover:bg-[#a5f3fc]"
              >
                <span>Explore Work</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </Magnetic>

            <Magnetic strength={0.18}>
              <Link
                href="/projects"
                data-cursor="11 BUILDS"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#263449] bg-[#101B2E] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#67E8F9]/60 hover:text-[#67E8F9]"
              >
                <span>All Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Magnetic>

            <Link
              href="/resume"
              data-cursor="RÉSUMÉ"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#1F2D42] bg-[#0C1424] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#67E8F9]/60 hover:text-[#67E8F9]"
            >
              <FileText className="h-4 w-4 text-[#67E8F9]" aria-hidden="true" />
              <span>Resume</span>
            </Link>

            <div className="flex items-center gap-2 pl-0.5">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="GITHUB"
                aria-label="GitHub profile (opens in new tab)"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#1F2D42] bg-[#0C1424] p-2.5 text-[#9AA9BD] transition-colors hover:border-[#67E8F9]/50 hover:text-[#F8FAFC]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="LINKEDIN"
                aria-label="LinkedIn profile (opens in new tab)"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#1F2D42] bg-[#0C1424] p-2.5 text-[#9AA9BD] transition-colors hover:border-[#67E8F9]/50 hover:text-[#F8FAFC]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <Link
                href="/contact"
                data-cursor="PING"
                aria-label="Contact Sachin Kanna M"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#1F2D42] bg-[#0C1424] px-3.5 py-2.5 text-sm font-medium text-[#CBD5E1] transition-colors hover:border-[#67E8F9]/50 hover:text-[#F8FAFC]"
              >
                <Mail className="h-4 w-4 text-[#67E8F9]" aria-hidden="true" />
                <span>Contact</span>
              </Link>
            </div>
          </motion.div>

          {/* Crisp editorial hairline metrics */}
          <dl className="mt-9 grid grid-cols-3 divide-x divide-[#1F2D42] border-y border-[#1F2D42] py-4">
            {EDITORIAL_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={idx === 0 ? "min-w-0 pr-3 sm:pr-4" : idx === 1 ? "min-w-0 px-3 sm:px-6" : "min-w-0 pl-3 sm:pl-6"}
              >
                <dt className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-[#67E8F9]">
                  {metric.label}
                </dt>
                <dd className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                  {metric.value}
                </dd>
                <dd className="mt-0.5 text-[11px] leading-snug text-[#9AA9BD]">
                  {metric.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: Pointer-Responsive Spatial Portrait & Interconnected System Stage */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 lg:col-span-5"
        >
          <div
            onMouseMove={handleStageMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            className="relative mx-auto max-w-[440px] lg:max-w-none"
          >
            {/* Animated SVG Interconnected Topology behind Portrait */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 420"
              className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] opacity-75"
            >
              <circle
                cx="210"
                cy="205"
                r="176"
                fill="none"
                stroke="#1F2D42"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <path
                d="M 48 64 Q 140 120 210 190 M 374 88 Q 290 140 210 190 M 44 316 Q 130 250 210 210 M 368 336 Q 295 270 210 210"
                fill="none"
                stroke="#67E8F9"
                strokeOpacity="0.35"
                strokeWidth="1.2"
                className="svg-flow-line"
              />
            </svg>

            {/* Portrait Core Stage */}
            <motion.div
              animate={{
                rotateX: tilt.rx,
                rotateY: tilt.ry,
              }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              style={{ transformPerspective: 900 }}
              className="relative overflow-hidden rounded-3xl border border-[#263449] bg-[#0C1424] p-3 shadow-2xl shadow-black/50 will-change-transform"
            >
              <div className="relative aspect-[4/4.1] w-full overflow-hidden rounded-2xl bg-[#060A13]">
                <Image
                  src={profile.portrait}
                  alt="Studio portrait of Sachin Kanna M, Computer Science and Engineering student"
                  fill
                  priority
                  sizes="(max-width: 768px) 92vw, 420px"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060A13]/85 via-[#060A13]/25 to-transparent" />
              </div>

              {/* Clean Active Node Telemetry Footer (Zero overlap with portrait or floating pills) */}
              <div className="mt-2.5 rounded-xl border border-[#1F2D42] bg-[#060A13]/95 px-3.5 py-2.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                  <span className="flex min-w-0 items-center gap-1.5 text-[#67E8F9]">
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${activeNode.dotClass}`} />
                    <span className="truncate">
                      SYSTEM {activeNode.index} · {activeNode.domain}
                    </span>
                  </span>
                  <a
                    href={activeNode.anchor}
                    data-cursor="JUMP ↓"
                    className="shrink-0 text-[#F8FAFC] hover:text-[#67E8F9]"
                  >
                    Inspect ↓
                  </a>
                </div>
                <p className="mt-1 truncate text-xs font-medium text-[#CBD5E1]">
                  <span className="font-display font-semibold text-[#F8FAFC]">
                    {activeNode.label}:
                  </span>{" "}
                  {activeNode.detail}
                </p>
              </div>
            </motion.div>

            {/* Desktop Orbiting Interactive Nodes (hover/click) */}
            {SPATIAL_SYSTEM_NODES.map((node) => {
              const selected = node.id === activeNode.id;
              return (
                <a
                  key={node.id}
                  href={node.anchor}
                  onMouseEnter={() => setActiveNodeId(node.id)}
                  onFocus={() => setActiveNodeId(node.id)}
                  data-cursor="SYSTEM"
                  className={`hidden items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] shadow-lg backdrop-blur-md transition-all lg:absolute lg:inline-flex ${node.posClass} ${
                    selected
                      ? "z-20 scale-105 border-[#67E8F9]/75 bg-[#0C1424]/95 text-[#F8FAFC]"
                      : "z-10 border-[#263449] bg-[#060A13]/90 text-[#9AA9BD] hover:border-[#67E8F9]/50 hover:text-[#F8FAFC]"
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${node.dotClass}`} />
                  <span>{node.label}</span>
                  <span className="text-[#67E8F9]/80">{node.status}</span>
                </a>
              );
            })}

            {/* Mobile / Tablet Interactive Signal Selector */}
            <div className="mt-3 grid grid-cols-2 gap-2 lg:hidden">
              {SPATIAL_SYSTEM_NODES.map((node) => {
                const selected = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNodeId(node.id)}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left font-mono text-[10px] transition-colors ${
                      selected
                        ? "border-[#67E8F9]/60 bg-[#101B2E] text-[#F8FAFC]"
                        : "border-[#1F2D42] bg-[#0C1424] text-[#9AA9BD]"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-1.5 truncate">
                      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${node.dotClass}`} />
                      <span className="truncate">{node.label}</span>
                    </span>
                    <span className="shrink-0 text-[#67E8F9]">{node.status}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
