"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowRight, Download, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { flagshipProjects } from "@/data/projects";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:pb-16 lg:pt-18">
      <div className="grid items-start gap-10 lg:grid-cols-12">
        {/* Left editorial intro */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38 }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#263449] bg-[#0E1625] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#67E8F9]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
            <span>
              {profile.name} · B.E. CSE ({profile.education.period})
            </span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.07]">
            Building intelligent systems. Engineering meaningful products.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            I am a Computer Science and Engineering undergraduate at{" "}
            <span className="text-[#F8FAFC]">
              {profile.education.institution}
            </span>{" "}
            ({profile.education.cgpa}/{profile.education.scale} CGPA) building
            local-first AI memory runtimes, transactional full-stack web
            products, security policy gateways, and native Android software.
          </p>

          {/* Engineering Interests strip */}
          <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px]">
            {[
              "Local-First AI & Hybrid Retrieval",
              "Full-Stack TypeScript / PostgreSQL",
              "Agent Guardrails & AppSec",
              "Backend & Workflow Systems",
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[#263449] bg-[#0E1625] px-2.5 py-1 text-[#9AA9BD]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#67E8F9] px-5 py-2.5 text-sm font-semibold text-[#080D18] transition-colors hover:bg-[#a5f3fc]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/resume"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#263449] bg-[#121D2E] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#67E8F9]/60 hover:text-[#67E8F9]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#263449] bg-[#0E1625] px-4 py-2.5 text-sm font-medium text-[#CBD5E1] transition-colors hover:border-[#67E8F9]/60 hover:text-[#F8FAFC]"
            >
              <Mail className="h-4 w-4 text-[#67E8F9]" />
              <span>Contact</span>
            </Link>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in new tab)"
                className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-lg border border-[#263449] bg-[#0E1625] p-2.5 text-[#9AA9BD] transition-colors hover:border-[#67E8F9]/50 hover:text-[#F8FAFC]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in new tab)"
                className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-lg border border-[#263449] bg-[#0E1625] p-2.5 text-[#9AA9BD] transition-colors hover:border-[#67E8F9]/50 hover:text-[#F8FAFC]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 sm:max-w-lg">
            {profile.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-[#263449] bg-[#121D2E]/85 px-4 py-3"
              >
                <div className="font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                  {metric.value}
                </div>
                <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#67E8F9]">
                  {metric.label}
                </div>
                <div className="mt-0.5 text-[11px] text-[#9AA9BD]">
                  {metric.detail}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Studio Portrait + Compact Selected Systems Anchor Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.38, delay: 0.06 }}
          className="space-y-4 lg:col-span-5"
        >
          <div className="relative overflow-hidden rounded-2xl border border-[#263449] bg-[#121D2E] p-3">
            <div className="mb-2.5 flex items-center justify-between border-b border-[#263449] pb-2 font-mono text-[11px] text-[#9AA9BD]">
              <span className="text-[#F8FAFC]">{profile.name.toUpperCase()}</span>
              <span>{profile.location}</span>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#263449]/80 bg-[#080D18]">
              <Image
                src={profile.portrait}
                alt="Studio portrait of Sachin Kanna M, Computer Science and Engineering student"
                fill
                priority
                sizes="(max-width: 768px) 92vw, 420px"
                className="object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#080D18]/80 via-[#080D18]/20 to-transparent" />
            </div>

            {/* Compact Flagship Quick-Jump */}
            <div className="mt-3 border-t border-[#263449] pt-2.5">
              <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#9AA9BD]">
                <span>Selected Flagship Builds</span>
                <a href="#flagship-index" className="text-[#67E8F9] hover:underline">
                  Jump to Index ↓
                </a>
              </div>
              <div className="divide-y divide-[#263449]/70">
                {flagshipProjects.slice(0, 3).map((p) => (
                  <Link
                    key={p.slug}
                    href={`/projects/${p.slug}`}
                    className="flex items-center justify-between py-1.5 font-mono text-xs text-[#CBD5E1] transition-colors hover:text-[#67E8F9]"
                  >
                    <span>
                      <span className="text-[#67E8F9]">{p.index}</span> · {p.name}
                    </span>
                    <ArrowDownRight className="h-3.5 w-3.5 text-[#9AA9BD]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
