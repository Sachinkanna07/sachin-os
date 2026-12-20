"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, GraduationCap, Shield } from "lucide-react";
import { profile } from "@/data/profile";
import { internshipExperience } from "@/data/experience";

let scrollTriggerReady = false;

const TIMELINE_EVENTS = [
  {
    date: "Oct 2026",
    kind: "Project Release",
    title: "ContextOS v1.0.0-rc4 Prerelease & Benchmark Validation",
    detail:
      "Added native OpenAI, Anthropic, and Gemini opt-in adapters, `contextos models providers`, and documented 813 passing tests on the RC4 prerelease.",
    href: "/projects/contextos",
  },
  {
    date: "2026",
    kind: "Product Builds",
    title: "Giggle Gallery, AgentShield, Civora & KISH",
    detail:
      "Shipped Next.js + Neon PostgreSQL marketplace MVP (test-mode Razorpay), 7-stage AI security gateway prototype, Kotlin/Compose campus app, and bilingual Tamil/English procurement demo.",
    href: "/projects",
  },
  {
    date: "26 Dec 2025 – 25 Jan 2026",
    kind: "Internship Training",
    title: `${internshipExperience.role} — ${internshipExperience.company}`,
    detail:
      "One-month guided cybersecurity training in Coimbatore (Cert: VSN/HRD/CERT/JAN/2026) covering networking, NIST/ISO/MITRE frameworks, Zabbix NOC alerting, Seceon SOC log correlation, and Kali Linux labs.",
    href: "/experience",
  },
  {
    date: "28 Nov 2025",
    kind: "Patent Application",
    title: "Indian Patent Application 202541107144 A",
    detail:
      "Published application — not granted. Listed co-inventor alongside faculty mentor and student team in IPO Journal No. 48/2025 (awaiting examination).",
    href: "/credentials",
  },
  {
    date: "2025 – 2026",
    kind: "Credentials",
    title: "NPTEL, Samsung Innovation Campus AI, Udacity & MongoDB",
    detail:
      "Completed 3 NPTEL courses (two Elite), Samsung AI training, Udacity AWS AI Challenge, Meta Back-End, Forage simulations, and MongoDB Vector Search badges.",
    href: "/credentials",
  },
  {
    date: "2024 – 2028",
    kind: "Education",
    title: `${profile.education.degree} — ${profile.education.institution}`,
    detail: `Currently ${profile.education.academicStatus} with an overall CGPA of ${profile.education.cgpa}/${profile.education.scale}.`,
    href: "/about",
  },
] as const;

export function ExperienceTimeline({ compact = false }: { compact?: boolean }) {
  const items = compact ? TIMELINE_EVENTS.slice(0, 4) : TIMELINE_EVENTS;
  const listRef = useRef<HTMLOListElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const listEl = listRef.current;
    const spineEl = spineRef.current;
    if (!listEl || !spineEl || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (!scrollTriggerReady) {
      gsap.registerPlugin(ScrollTrigger);
      scrollTriggerReady = true;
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
            start: "top 82%",
            end: "bottom 72%",
            scrub: 0.45,
          },
        }
      );

      gsap.fromTo(
        listEl.querySelectorAll("[data-timeline-item]"),
        { y: 14, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: listEl,
            start: "top 84%",
            once: true,
          },
        }
      );
    }, listEl);

    return () => ctx.revert();
  }, []);

  return (
    <div className="space-y-8">
      {/* Education & Internship Dual Editorial Plates */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="border border-[#141413] bg-[#FAF8F4] p-6">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C93818]">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>Education · {profile.education.period}</span>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold text-[#141413]">
            {profile.education.institution}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#5E5C57]">
            {profile.education.degree} ·{" "}
            <strong className="font-semibold text-[#141413]">
              CGPA {profile.education.cgpa}/{profile.education.scale}
            </strong>{" "}
            ({profile.education.academicStatus})
          </p>
        </div>

        <div className="border border-[#141413] bg-[#FAF8F4] p-6">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C93818]">
            <Shield className="h-4 w-4" aria-hidden="true" />
            <span>Internship · {internshipExperience.period}</span>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold text-[#141413]">
            {internshipExperience.role} — {internshipExperience.company}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#5E5C57]">
            Guided cybersecurity training with practical{" "}
            <strong className="font-medium text-[#141413]">Zabbix</strong> NOC
            monitoring and{" "}
            <strong className="font-medium text-[#141413]">Seceon</strong> SOC
            log workflow exposure ({internshipExperience.location}).
          </p>
        </div>
      </div>

      {/* Scrubbed Vertical Progression Timeline */}
      <ol
        ref={listRef}
        className="relative space-y-5 border-l border-[#DAD6CC] pl-7 sm:pl-9"
      >
        {/* Scrubbed Vermilion Spine */}
        <div
          ref={spineRef}
          aria-hidden="true"
          className="absolute bottom-0 left-[-1.5px] top-0 w-[3px] origin-top bg-[#E84A27]"
        />

        {items.map((ev) => (
          <li
            key={`${ev.date}-${ev.title}`}
            data-timeline-item=""
            className="relative border border-[#DAD6CC] bg-[#FAF8F4] p-5 transition-colors hover:border-[#141413]"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[35px] top-6 h-3 w-3 rounded-full border-2 border-[#F6F3EC] bg-[#E84A27] sm:-left-[43px]"
            />

            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
              <span className="font-semibold text-[#C93818]">{ev.date}</span>
              <span className="border border-[#DAD6CC] bg-[#EFECE3] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#141413]">
                {ev.kind}
              </span>
            </div>

            <h4 className="mt-2 font-display text-lg font-bold text-[#141413]">
              {ev.title}
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-[#5E5C57]">
              {ev.detail}
            </p>
            <Link
              href={ev.href}
              className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#141413] underline decoration-[#DAD6CC] underline-offset-4 transition-colors hover:text-[#C93818] hover:decoration-[#C93818]"
            >
              <span>Inspect Record</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
