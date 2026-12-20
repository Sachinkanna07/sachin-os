"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowRight, FileText, Mail } from "lucide-react";
import { profile } from "@/data/profile";

const HERO_METRICS = [
  { value: profile.education.cgpa, label: "CGPA", detail: `B.E. CSE · ${profile.education.shortInstitution}` },
  { value: "11", label: "PROJECTS", detail: "5 Flagship · 6 Archive" },
  { value: "01", label: "INTERNSHIP", detail: "VSecure Networks · Cyber Sec" },
] as const;

const DIAGRAM_NODES = [
  { id: "ai", label: "AI MEMORY", x: 54, y: 66, accent: true },
  { id: "sec", label: "POLICY GATE", x: 406, y: 92, accent: false },
  { id: "web", label: "FULL-STACK", x: 46, y: 392, accent: false },
  { id: "app", label: "ANDROID", x: 408, y: 424, accent: true },
] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const diagramLayerRef = useRef<SVGSVGElement>(null);
  const frameLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let running = false;

    const animate = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;

      if (diagramLayerRef.current) {
        diagramLayerRef.current.style.transform = `translate3d(${(currentX * 14).toFixed(2)}px, ${(currentY * 14).toFixed(2)}px, 0)`;
      }
      if (frameLayerRef.current) {
        frameLayerRef.current.style.transform = `perspective(1000px) rotateX(${(-currentY * 2.4).toFixed(2)}deg) rotateY(${(currentX * 2.8).toFixed(2)}deg)`;
      }

      if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        running = false;
      }
    };

    const startLoop = () => {
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      targetX = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
      targetY = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
      startLoop();
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      startLoop();
    };

    stage.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("pointerleave", onLeave, { passive: true });

    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const entrance = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      aria-label="Introduction"
      className="relative overflow-x-clip bg-[#F6F3EC] text-[#141413]"
    >
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pt-14 lg:pb-20 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Editorial Split Copy */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              {...entrance(0)}
              className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C93818]"
            >
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-7 bg-[#E84A27]"
              />
              <span>001 / PRODUCT ENGINEER · COIMBATORE</span>
            </motion.div>

            <motion.h1
              {...entrance(0.08)}
              className="mt-6 font-display text-[clamp(2.55rem,5.7vw,4.95rem)] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#141413]"
            >
              <span className="block">I turn</span>
              <span className="block font-serif font-normal italic tracking-[-0.01em] text-[#141413]">
                complex ideas
              </span>
              <span className="block">into</span>
              <span className="relative inline-block font-serif font-normal italic tracking-[-0.01em] text-[#141413]">
                working products.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 18"
                  preserveAspectRatio="none"
                  className="pointer-events-none mt-1 block h-3 w-full text-[#E84A27]"
                >
                  <path
                    d="M2 11 C74 4, 148 15, 224 8 C278 3, 326 11, 358 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              {...entrance(0.18)}
              className="mt-6 max-w-xl font-sans text-base leading-relaxed text-[#5E5C57] sm:text-[17px]"
            >
              B.E. Computer Science &amp; Engineering undergraduate at{" "}
              <strong className="font-medium text-[#141413]">
                {profile.education.institution}
              </strong>{" "}
              ({profile.education.cgpa} CGPA, {profile.education.period}). Building
              reliable AI memory systems, security gateways, Android applications,
              and full-stack web products.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              {...entrance(0.26)}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#flagship-showcases"
                className="group inline-flex min-h-[46px] items-center gap-2 border border-[#141413] bg-[#141413] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] transition-colors hover:border-[#E84A27] hover:bg-[#E84A27]"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
              </a>

              <Link
                href="/resume"
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#141413]/30 bg-[#FAF8F4] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#EFECE3]"
              >
                <FileText className="h-3.5 w-3.5 text-[#C93818]" aria-hidden="true" />
                <span>View Resume</span>
              </Link>

              <Link
                href="/contact"
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#C93818]/40 bg-transparent px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#C93818] transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-[#FAF8F4]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Let&apos;s Connect</span>
              </Link>
            </motion.div>

            {/* Social Links */}
            <motion.div
              {...entrance(0.32)}
              className="mt-5 flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5E5C57]"
            >
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C93818]"
              >
                <span>GitHub</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <span className="h-3 w-px bg-[#DAD6CC]" aria-hidden="true" />
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C93818]"
              >
                <span>LinkedIn</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <span className="h-3 w-px bg-[#DAD6CC]" aria-hidden="true" />
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C93818]"
              >
                <span>Full Archive (11)</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </motion.div>

            {/* Hairline Editorial Metrics */}
            <motion.dl
              {...entrance(0.38)}
              className="mt-10 grid grid-cols-3 divide-x divide-[#DAD6CC] border-y border-[#DAD6CC] py-4"
            >
              {HERO_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={
                    idx === 0
                      ? "min-w-0 pr-3 sm:pr-5"
                      : idx === 1
                        ? "min-w-0 px-3 sm:px-6"
                        : "min-w-0 pl-3 sm:pl-6"
                  }
                >
                  <dt className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C93818]">
                    {metric.label}
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
                    {metric.value}
                  </dd>
                  <dd className="mt-0.5 text-[11px] leading-snug text-[#5E5C57]">
                    {metric.detail}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Right Column — Asymmetrical Editorial Portrait & Hand-Drawn Engineering Diagram */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-5"
          >
            <div
              ref={stageRef}
              className="relative mx-auto max-w-[460px] py-6 sm:px-5 lg:max-w-none"
            >
              {/* Hand-drawn SVG interconnected engineering diagram */}
              <svg
                ref={diagramLayerRef}
                aria-hidden="true"
                viewBox="0 0 460 500"
                className="pointer-events-none absolute -inset-2 h-[calc(100%+1rem)] w-[calc(100%+1rem)] transition-transform duration-150 ease-out will-change-transform"
              >
                {/* Drafting border frame offset */}
                <rect
                  x="26"
                  y="34"
                  width="396"
                  height="422"
                  fill="none"
                  stroke="#DAD6CC"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                />

                {/* Bezier hand-drawn hairlines linking engineering domains */}
                <path
                  d="M 54 66 C 122 52, 134 118, 178 130"
                  fill="none"
                  stroke="#141413"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <path
                  d="M 406 92 C 350 76, 338 148, 294 156"
                  fill="none"
                  stroke="#E84A27"
                  strokeOpacity="0.72"
                  strokeWidth="1.3"
                  strokeDasharray="4 4"
                />
                <path
                  d="M 46 392 C 110 404, 130 342, 162 328"
                  fill="none"
                  stroke="#141413"
                  strokeOpacity="0.4"
                  strokeWidth="1.2"
                />
                <path
                  d="M 408 424 C 344 432, 326 362, 296 346"
                  fill="none"
                  stroke="#E84A27"
                  strokeOpacity="0.75"
                  strokeWidth="1.2"
                />

                {/* Subtle outer arc */}
                <path
                  d="M 24 220 C 4 290, 26 446, 128 476"
                  fill="none"
                  stroke="#DAD6CC"
                  strokeWidth="1.1"
                />

                {/* Corner crop crosshairs */}
                <g stroke="#141413" strokeWidth="1.1" strokeOpacity="0.55">
                  <path d="M14 20 H28 M21 13 V27" />
                  <path d="M432 20 H446 M439 13 V27" />
                  <path d="M14 472 H28 M21 465 V479" />
                  <path d="M432 472 H446 M439 465 V479" />
                </g>

                {/* Diagram Nodes */}
                {DIAGRAM_NODES.map((node) => (
                  <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                    {node.accent && (
                      <circle
                        r="11"
                        fill="#E84A27"
                        fillOpacity="0.16"
                        className="beacon-ring"
                      />
                    )}
                    <circle
                      r="4.5"
                      fill={node.accent ? "#E84A27" : "#141413"}
                      stroke="#F6F3EC"
                      strokeWidth="1.5"
                    />
                    <text
                      x={node.x < 200 ? 11 : -11}
                      y="3"
                      textAnchor={node.x < 200 ? "start" : "end"}
                      fill="#5E5C57"
                      fontSize="9"
                      fontWeight="600"
                      fontFamily="monospace"
                      letterSpacing="0.1em"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>

              {/* Asymmetrical Editorial Portrait Plate (NOT circular) */}
              <div
                ref={frameLayerRef}
                className="relative mx-auto w-[86%] sm:w-[82%] transition-transform duration-150 ease-out will-change-transform"
              >
                {/* Offset Paper Stone shadow sheet */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -right-3 inset-x-3 top-3 border border-[#141413]/20 bg-[#EFECE3]"
                />
                {/* Vermilion corner registration tab */}
                <div
                  aria-hidden="true"
                  className="absolute -left-2 -top-2 z-20 h-4 w-4 border-l-2 border-t-2 border-[#E84A27]"
                />

                <figure className="relative z-10 border border-[#141413] bg-[#FAF8F4] p-2.5 shadow-[0_24px_60px_-28px_rgba(20,20,19,0.32)] sm:p-3">
                  <div
                    className="relative aspect-[4/4.7] w-full overflow-hidden bg-[#141413]"
                    style={{
                      clipPath:
                        "polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%)",
                    }}
                  >
                    <Image
                      src={profile.portrait}
                      alt="Studio portrait of Sachin Kanna M, Computer Science and Engineering student"
                      fill
                      priority
                      sizes="(max-width: 768px) 84vw, 390px"
                      className="object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141413]/75 via-[#141413]/20 to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-[#141413]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FAF8F4]">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#C8F135]"
                        aria-hidden="true"
                      />
                      KPRIET · 2024–2028
                    </span>
                  </div>

                  <figcaption className="mt-3 flex items-baseline justify-between gap-3 border-t border-[#DAD6CC] pt-2.5">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#141413]">
                      FIG. 01 — {profile.name}
                    </span>
                    <span className="font-serif text-sm italic text-[#5E5C57]">
                      Coimbatore, IN
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hand-drawn SVG jagged/sketch transition divider */}
      <div className="w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 36"
          preserveAspectRatio="none"
          className="block h-7 w-full sm:h-9"
        >
          <path
            d="M0 24 L42 18 L94 26 L152 16 L218 25 L286 14 L350 22 L422 15 L498 25 L566 13 L634 22 L702 12 L774 24 L848 15 L916 23 L984 14 L1056 26 L1128 16 L1196 24 L1268 15 L1338 22 L1396 14 L1440 20 L1440 36 L0 36 Z"
            fill="#EFECE3"
          />
          <path
            d="M0 24 L42 18 L94 26 L152 16 L218 25 L286 14 L350 22 L422 15 L498 25 L566 13 L634 22 L702 12 L774 24 L848 15 L916 23 L984 14 L1056 26 L1128 16 L1196 24 L1268 15 L1338 22 L1396 14 L1440 20"
            fill="none"
            stroke="#141413"
            strokeOpacity="0.24"
            strokeWidth="1.2"
          />
        </svg>
      </div>
    </section>
  );
}
