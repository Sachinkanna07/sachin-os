"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, GraduationCap, Shield } from "lucide-react";
import { profile } from "@/data/profile";
import { internshipExperience } from "@/data/experience";

let registered = false;

const TIMELINE_EVENTS = [
  {
    date: "Oct 2026",
    kind: "Project Release",
    title: "ContextOS v1.0.0-rc4 Prerelease & Benchmark Validation",
    detail:
      "Added native OpenAI, Anthropic, and Gemini text adapters, `contextos models providers`, and documented 813 passing tests.",
    href: "/projects/contextos",
  },
  {
    date: "2026",
    kind: "Product Builds",
    title: "Giggle Gallery, AgentShield, Civora & KISH Prototypes",
    detail:
      "Shipped Next.js/PostgreSQL art marketplace MVP (test-mode Razorpay), 7-stage AI security gateway prototype, Kotlin/Compose campus app, and bilingual Tamil/English procurement demo.",
    href: "/projects",
  },
  {
    date: "Dec 2025 – Jan 2026",
    kind: "Internship Training",
    title: `${internshipExperience.role} — ${internshipExperience.company}`,
    detail:
      "One-month guided training in Coimbatore (`VSN/HRD/CERT/JAN/2026`) covering networking, NIST/ISO/MITRE frameworks, Zabbix NOC alerting, Seceon SOC log correlation, and Kali Linux labs.",
    href: "/experience",
  },
  {
    date: "Nov 2025",
    kind: "Patent Publication",
    title: "Published Indian Patent Application 202541107144 A",
    detail:
      "Listed co-inventor alongside faculty mentor and student team in IPO Journal No. 48/2025 (awaiting examination; publication is not a grant).",
    href: "/credentials",
  },
  {
    date: "2025 – 2026",
    kind: "Credentials",
    title: "NPTEL, Samsung Innovation Campus AI, Udacity & MongoDB Badges",
    detail:
      "Completed 3 NPTEL courses (two Elite), Samsung AI training, Udacity AWS AI Challenge, Forage simulations, and MongoDB Vector Search badges.",
    href: "/credentials",
  },
  {
    date: "2024 – 2028",
    kind: "Education",
    title: `${profile.education.degree} — ${profile.education.institution}`,
    detail: `Currently in Third Year (Semester 6) with an overall CGPA of ${profile.education.cgpa}/${profile.education.scale}.`,
    href: "/about",
  },
];

export function ExperienceTimeline({ compact = false }: { compact?: boolean }) {
  const items = compact ? TIMELINE_EVENTS.slice(0, 4) : TIMELINE_EVENTS;
  const listRef = useRef<HTMLOListElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const listEl = listRef.current;
    const spineEl = spineRef.current;
    if (!listEl || !spineEl || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (!registered) {
      gsap.registerPlugin(ScrollTrigger);
      registered = true;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spineEl,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: listEl,
            start: "top 80%",
            end: "bottom 75%",
            scrub: 0.4,
          },
        }
      );

      gsap.fromTo(
        listEl.querySelectorAll("[data-timeline-item]"),
        { x: -12, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: listEl,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, listEl);

    return () => ctx.revert();
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[#263449] bg-[#101B2E]/85 p-5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase text-[#67E8F9]">
            <GraduationCap className="h-4 w-4" />
            <span>Education · {profile.education.period}</span>
          </div>
          <h3 className="mt-2 font-display text-xl font-bold text-[#F8FAFC]">
            {profile.education.institution}
          </h3>
          <p className="mt-1 text-xs text-[#CBD5E1]">
            {profile.education.degree} · CGPA {profile.education.cgpa}/
            {profile.education.scale} ({profile.education.academicStatus})
          </p>
        </div>

        <div className="rounded-xl border border-[#263449] bg-[#101B2E]/85 p-5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase text-[#A78BFA]">
            <Shield className="h-4 w-4" />
            <span>Internship Training · {internshipExperience.period}</span>
          </div>
          <h3 className="mt-2 font-display text-xl font-bold text-[#F8FAFC]">
            {internshipExperience.role} — {internshipExperience.company}
          </h3>
          <p className="mt-1 text-xs text-[#CBD5E1]">
            Guided cybersecurity training with practical Zabbix NOC monitoring
            and Seceon SOC workflow exposure ({internshipExperience.location}).
          </p>
        </div>
      </div>

      <ol ref={listRef} className="relative space-y-5 border-l border-[#1F2D42] pl-6">
        <div
          ref={spineRef}
          aria-hidden="true"
          className="absolute bottom-0 left-[-1px] top-0 w-[2px] origin-top bg-gradient-to-b from-[#67E8F9] via-[#A78BFA] to-[#4ADE80]"
        />
        {items.map((ev) => (
          <li
            key={`${ev.date}-${ev.title}`}
            data-timeline-item=""
            className="relative rounded-xl border border-[#1F2D42]/80 bg-[#0C1424]/70 p-4 transition-colors hover:border-[#2B3D59]"
          >
            <span className="absolute -left-[29px] top-5 h-2.5 w-2.5 rounded-full border-2 border-[#060A13] bg-[#67E8F9]" />
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="text-[#67E8F9]">{ev.date}</span>
              <span className="rounded border border-[#263449] bg-[#060A13] px-2 py-0.5 text-[10px] uppercase text-[#EDE9FE]">
                {ev.kind}
              </span>
            </div>
            <h4 className="mt-1 font-display text-base font-bold text-[#F8FAFC]">
              {ev.title}
            </h4>
            <p className="mt-0.5 text-xs leading-relaxed text-[#9AA9BD]">
              {ev.detail}
            </p>
            <Link
              href={ev.href}
              className="mt-1.5 inline-flex items-center gap-1 font-mono text-[11px] text-[#67E8F9] hover:underline"
            >
              <span>Inspect Details</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
