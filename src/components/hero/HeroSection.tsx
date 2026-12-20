"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, FileText, Mail } from "lucide-react";
import { profile } from "@/data/profile";

const EDITORIAL_METRICS = [
  { value: profile.education.cgpa, label: "CGPA", detail: `Scale / ${profile.education.scale}` },
  { value: "11", label: "Projects", detail: "5 Flagship · 6 Archive" },
  { value: "01", label: "VSecure Internship", detail: "Cyber Security · Dec 2025–Jan 2026" },
] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pt-14 lg:pb-14 lg:pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left editorial intro */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36 }}
          className="min-w-0 lg:col-span-7"
        >
          <div className="inline-flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#67E8F9]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4ADE80]" aria-hidden="true" />
            <span>
              {profile.name} · B.E. CSE ({profile.education.period}) · {profile.education.shortInstitution}
            </span>
          </div>

          <h1 className="mt-4 break-words font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
            Building intelligent systems. Engineering meaningful products.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-[17px]">
            Computer Science and Engineering undergraduate at{" "}
            <span className="text-[#F8FAFC]">{profile.education.institution}</span>{" "}
            shipping local-first AI memory runtimes, transactional full-stack web
            products, deterministic agent security gateways, and native Android
            software.
          </p>

          {/* Primary & secondary CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#flagship-showcases"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#67E8F9] px-5 py-2.5 text-sm font-semibold text-[#080D18] transition-colors hover:bg-[#a5f3fc]"
            >
              <span>Explore Work</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link
              href="/projects"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#263449] bg-[#121D2E] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#67E8F9]/60 hover:text-[#67E8F9]"
            >
              <span>All Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/resume"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#263449] bg-[#0E1625] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#67E8F9]/60 hover:text-[#67E8F9]"
            >
              <FileText className="h-4 w-4 text-[#67E8F9]" aria-hidden="true" />
              <span>Resume</span>
            </Link>

            <div className="flex items-center gap-2 pl-0.5">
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
              <Link
                href="/contact"
                aria-label="Contact Sachin Kanna M"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#0E1625] px-3.5 py-2.5 text-sm font-medium text-[#CBD5E1] transition-colors hover:border-[#67E8F9]/50 hover:text-[#F8FAFC]"
              >
                <Mail className="h-4 w-4 text-[#67E8F9]" aria-hidden="true" />
                <span>Contact</span>
              </Link>
            </div>
          </div>

          {/* Crisp editorial hairline metrics */}
          <dl className="mt-9 grid grid-cols-3 divide-x divide-[#263449] border-y border-[#263449] py-4">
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
                <dd className="mt-0.5 text-[11px] leading-snug text-[#9AA9BD]">{metric.detail}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* Right: Clean Studio Portrait */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.36, delay: 0.05 }}
          className="min-w-0 lg:col-span-5"
        >
          <div className="overflow-hidden rounded-2xl border border-[#263449] bg-[#0E1625] p-3">
            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-[#263449]/80 bg-[#080D18]">
              <Image
                src={profile.portrait}
                alt="Studio portrait of Sachin Kanna M, Computer Science and Engineering student"
                fill
                priority
                sizes="(max-width: 768px) 92vw, 420px"
                className="object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080D18]/80 via-[#080D18]/20 to-transparent" />
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[#263449] pt-2.5 font-mono text-[11px] text-[#9AA9BD]">
              <span className="text-[#F8FAFC]">{profile.name}</span>
              <span>{profile.location}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
