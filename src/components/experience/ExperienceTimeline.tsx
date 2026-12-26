"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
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
    title: internshipExperience.displayTitle,
    detail:
      "Guided cybersecurity training in Coimbatore supervised by Mr. Sivaguru Narai (Team Lead), covering Zabbix NOC alerting (Mr. Gowtham), Seceon SOC threat correlation (Mr. Mounish), networking, and Kali Linux labs (academic report: 26/12/2025 – 26/01/2026).",
    href: "/experience",
  },
  {
    date: "28 Nov 2025",
    kind: "Patent Application",
    title: "Indian Patent Application 202541107144 A",
    detail:
      "Published application — awaiting request for examination (not granted). Filed 05 Nov 2025, published 28 Nov 2025 in IPO Journal No. 48/2025.",
    href: "/credentials#patent-record",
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
    detail: `${profile.education.academicStatus} · ${profile.education.cgpaVerifiedSem3} CGPA verified through Sem III (DigiLocker); ${profile.education.cgpa}/${profile.education.scale} self-reported as of Sem 6.`,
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

    let cancelled = false;
    let revertCtx: (() => void) | null = null;

    const initTimeline = async () => {
      try {
        const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (cancelled || !listRef.current || !spineRef.current) return;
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
            { y: 12 },
            {
              y: 0,
              duration: 0.4,
              stagger: 0.06,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: listEl,
                start: "top 86%",
                once: true,
              },
            }
          );
        }, listEl);
        revertCtx = () => ctx.revert();
      } catch {
        // Ignore dynamic import cleanup on route change
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      void initTimeline();
      return () => {
        cancelled = true;
        revertCtx?.();
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void initTimeline();
        }
      },
      { rootMargin: "180px 0px", threshold: 0.01 }
    );
    observer.observe(listEl);

    return () => {
      cancelled = true;
      observer.disconnect();
      revertCtx?.();
    };
  }, []);

  return (
    <div className="space-y-8">
      {/* Education & Internship Dual Editorial Plates */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded border border-[#CBD2DF] bg-[#FFFFFF] p-6">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0035C5]">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>Education · {profile.education.period}</span>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold text-[#0F141C]">
            {profile.education.institution}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#46505E]">
            {profile.education.degree} ·{" "}
            <strong className="font-semibold text-[#0F141C]">
              {profile.education.cgpaVerifiedSem3} CGPA verified (Sem I–III)
            </strong>{" "}
            · {profile.education.cgpa}/{profile.education.scale} self-reported (
            {profile.education.academicStatus})
          </p>
        </div>

        <div className="rounded border border-[#CBD2DF] bg-[#FFFFFF] p-6">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0035C5]">
            <Shield className="h-4 w-4" aria-hidden="true" />
            <span>Internship Training · {internshipExperience.period}</span>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold text-[#0F141C]">
            {internshipExperience.role}, {internshipExperience.company}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#46505E]">
            Supervised by{" "}
            <strong className="font-medium text-[#0F141C]">
              Mr. Sivaguru Narai
            </strong>{" "}
            with practical{" "}
            <strong className="font-medium text-[#0F141C]">Zabbix</strong> NOC
            (Mr. Gowtham) and{" "}
            <strong className="font-medium text-[#0F141C]">Seceon</strong> SOC
            (Mr. Mounish) training ({internshipExperience.fullPeriod}).
          </p>
        </div>
      </div>

      {/* Scrubbed Vertical Progression Timeline */}
      <ol
        ref={listRef}
        className="relative space-y-5 border-l border-[#CBD2DF] pl-7 sm:pl-9"
      >
        {/* Scrubbed Blueprint Cobalt Spine */}
        <div
          ref={spineRef}
          aria-hidden="true"
          className="absolute bottom-0 left-[-1.5px] top-0 w-[3px] origin-top bg-[#0047FF]"
        />

        {items.map((ev) => (
          <li
            key={`${ev.date}-${ev.title}`}
            data-timeline-item=""
            className="swiss-hover-lift relative rounded border border-[#CBD2DF] bg-[#FFFFFF] p-5 hover:border-[#0F141C]"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[35px] top-6 h-3 w-3 rounded-full border-2 border-[#F3F5F8] bg-[#C8320F] sm:-left-[43px]"
            />

            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
              <span className="font-semibold text-[#0035C5]">{ev.date}</span>
              <span className="rounded border border-[#CBD2DF] bg-[#E8ECF2] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0F141C]">
                {ev.kind}
              </span>
            </div>

            <h4 className="mt-2 font-display text-lg font-bold text-[#0F141C]">
              {ev.title}
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-[#46505E]">
              {ev.detail}
            </p>
            <Link
              href={ev.href}
              className="swiss-underline-link mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0035C5]"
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
