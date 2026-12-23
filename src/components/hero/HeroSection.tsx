"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Mail,
  X,
} from "lucide-react";
import { profile } from "@/data/profile";
import { flagshipProjects } from "@/data/projects";
import { CountUpMetric } from "@/components/motion/CountUpMetric";
import {
  KineticHeadline,
  SplitLineReveal,
  SplitTextReveal,
  TextHoverLink,
  TextScramble,
  VariableText,
} from "@/components/motion/TypographyPrimitives";

const HeroParticleCanvas = dynamic(
  () =>
    import("@/components/hero/HeroParticleCanvas").then(
      (m) => m.HeroParticleCanvas
    ),
  { ssr: false }
);

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

const AVAILABILITY_KEY = "sachin:availability-dismissed";
const AVAILABILITY_EVENT = "sachin:availability-change";

function subscribeAvailability(callback: () => void) {
  window.addEventListener(AVAILABILITY_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(AVAILABILITY_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getAvailabilityDismissed() {
  try {
    return window.sessionStorage.getItem(AVAILABILITY_KEY) === "1";
  } catch {
    return false;
  }
}

const HERO_METRICS = [
  {
    target: profile.education.cgpaNumeric,
    decimals: 2,
    padZero: 0,
    label: "CGPA",
    detail: `${profile.education.degree} · ${profile.education.shortInstitution}`,
  },
  {
    target: 11,
    decimals: 0,
    padZero: 0,
    label: "PROJECTS",
    detail: "5 Flagship · 6 Archive",
  },
  {
    target: 1,
    decimals: 0,
    padZero: 2,
    label: "INTERNSHIP",
    detail: "VSecure Networks · Cyber Sec",
  },
] as const;

const FLAGSHIP_META: Record<string, string> = {
  "giggle-gallery": "Art Marketplace",
  contextos: "AI Memory Engine",
  kish: "Agri Workflow UI",
  civora: "Campus Android",
  agentshield: "Policy Gateway",
};

const FLAGSHIP_CELL_BORDERS = [
  "",
  "border-l border-[#DAD6CC]",
  "border-t border-[#DAD6CC] sm:border-t-0 sm:border-l",
  "border-t border-l border-[#DAD6CC] sm:border-l-0 lg:border-t-0 lg:border-l",
  "col-span-2 border-t border-[#DAD6CC] sm:border-l lg:col-span-1 lg:border-t-0",
] as const;

const DIAGRAM_NODES = [
  { id: "ai", label: "AI MEMORY", x: 34, y: 16, accent: true },
  { id: "sec", label: "POLICY GATE", x: 426, y: 16, accent: false },
  { id: "web", label: "FULL-STACK", x: 34, y: 486, accent: false },
  { id: "app", label: "ANDROID", x: 426, y: 486, accent: true },
] as const;

export function HeroSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const diagramLayerRef = useRef<SVGSVGElement>(null);
  const frameLayerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const availabilityDismissed = useSyncExternalStore(
    subscribeAvailability,
    getAvailabilityDismissed,
    () => false
  );

  const dismissAvailability = () => {
    try {
      window.sessionStorage.setItem(AVAILABILITY_KEY, "1");
    } catch {
      // Ignore storage failures in restricted contexts.
    }
    window.dispatchEvent(new Event(AVAILABILITY_EVENT));
  };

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

  const handleJumpChapter = (slug: string) => {
    if (typeof window === "undefined") return;
    window.history.replaceState(null, "", `#showcase-${slug}`);
    window.dispatchEvent(new CustomEvent("sachin:jump-chapter", { detail: slug }));
  };

  const entrance = (delay: number, duration = 0.36) =>
    prefersReduced
      ? {
          initial: false as const,
          animate: { y: 0, opacity: 1 },
          transition: { duration: 0.1 },
        }
      : {
          initial: false as const,
          animate: { y: 0, opacity: 1 },
          transition: { duration, delay, ease: EASE_EXPO },
        };

  return (
    <section
      aria-label="Introduction"
      className="relative overflow-x-clip bg-[#F6F3EC] text-[#141413]"
    >
      {/* Subtle desktop-only particle & engineering node field (zero mobile cost) */}
      <HeroParticleCanvas />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-10 pt-10 sm:px-8 sm:pt-14 lg:pb-12 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Editorial Split Copy with Masked Cinematic Entrance */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
              <div className="flex items-center gap-3">
                <motion.span
                  aria-hidden="true"
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.4, delay: 0.02, ease: EASE_EXPO }}
                  className="inline-block h-[2px] w-7 origin-left bg-[#E84A27]"
                />
                <TextScramble
                  text="001 / PRODUCT ENGINEER · COIMBATORE"
                  trigger="mount"
                  durationMs={200}
                />
              </div>

              {!availabilityDismissed && (
                <div
                  role="status"
                  className="inline-flex items-center gap-2 border border-[#141413]/25 bg-[#FAF8F4] px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-[#141413]"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full border border-[#141413] bg-[#C8F135]"
                  />
                  <span>Available for internships and applied AI roles</span>
                  <button
                    type="button"
                    onClick={dismissAvailability}
                    aria-label="Dismiss availability notice"
                    className="-my-3 -mr-3 inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center text-[#595751] transition-colors duration-150 hover:text-[#141413]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            <KineticHeadline
              as="h1"
              ariaLabel="I turn complex ideas into working products."
              trigger="mount"
              wordStaggerMs={38}
              charStaggerMs={14}
              className="mt-6 font-display text-[clamp(2.55rem,5.7vw,4.95rem)] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#141413]"
              segments={[
                { text: "I turn", by: "word", lineBreak: true },
                {
                  text: "complex ideas",
                  by: "char",
                  lineBreak: true,
                  className: "font-serif font-normal italic tracking-[-0.01em] text-[#141413]",
                },
                { text: "into", by: "word", lineBreak: true },
                {
                  text: "working products.",
                  by: "char",
                  lineBreak: true,
                  className: "font-serif font-normal italic tracking-[-0.01em] text-[#141413] pb-[0.12em]",
                  afterSlot: (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 360 18"
                      preserveAspectRatio="none"
                      className="pointer-events-none mt-1 block h-3 w-full text-[#E84A27]"
                    >
                      <motion.path
                        d="M2 11 C74 4, 148 15, 224 8 C278 3, 326 11, 358 6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        initial={prefersReduced ? false : { pathLength: 0, opacity: 0.4 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.34, delay: 0.36, ease: EASE_EXPO }}
                      />
                    </svg>
                  ),
                },
              ]}
            />

            <SplitLineReveal
              trigger="mount"
              staggerMs={65}
              durationMs={360}
              delayMs={120}
              lines={[
                <p
                  key="headline-role"
                  className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#595751]"
                >
                  {profile.headline}
                </p>,
                <p
                  key="headline-edu"
                  className="mt-3 max-w-xl font-sans text-base leading-relaxed text-[#595751] sm:text-[17px]"
                >
                  <strong className="font-medium text-[#141413]">
                    {profile.education.degree} · {profile.education.shortInstitution}
                  </strong>{" "}
                  ({profile.education.cgpa} CGPA, {profile.education.period}). Building
                  reliable AI memory systems, security gateways, Android applications,
                  and full-stack web products.
                </p>,
              ]}
            />

            {/* Primary CTAs */}
            <motion.div
              {...entrance(0.46, 0.4)}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#flagship-showcases"
                className="group inline-flex min-h-[46px] items-center gap-2 border border-[#141413] bg-[#141413] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] transition-colors duration-150 hover:border-[#E84A27] hover:bg-[#B83214]"
              >
                <VariableText>Explore Projects</VariableText>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
              </a>

              <Link
                href="/resume"
                className="group inline-flex min-h-[46px] items-center gap-2 border border-[#141413]/30 bg-[#FAF8F4] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#141413] transition-colors duration-150 hover:border-[#141413] hover:bg-[#EFECE3]"
              >
                <FileText className="h-3.5 w-3.5 text-[#A82E12]" aria-hidden="true" />
                <VariableText>View Résumé</VariableText>
              </Link>

              <Link
                href="/contact"
                className="group inline-flex min-h-[46px] items-center gap-2 border border-[#A82E12]/45 bg-transparent px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#A82E12] transition-colors duration-150 hover:border-[#141413] hover:bg-[#141413] hover:text-[#FAF8F4]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <VariableText>Let&apos;s Connect</VariableText>
              </Link>
            </motion.div>

            {/* Social Links */}
            <motion.div
              {...entrance(0.54, 0.4)}
              className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#595751]"
            >
              <TextHoverLink
                href={profile.contact.github}
                external
                className="min-h-[44px] py-1 hover:text-[#A82E12]"
              >
                <VariableText>GitHub</VariableText>
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </TextHoverLink>
              <TextHoverLink
                href={profile.contact.linkedin}
                external
                className="min-h-[44px] py-1 hover:text-[#A82E12]"
              >
                <VariableText>LinkedIn</VariableText>
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </TextHoverLink>
              <TextHoverLink
                href="/projects"
                className="min-h-[44px] py-1 hover:text-[#A82E12]"
              >
                <VariableText>Full Archive (11)</VariableText>
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </TextHoverLink>
            </motion.div>

            {/* Hairline Editorial Metrics with Viewport Count-Up */}
            <motion.dl
              {...entrance(0.62, 0.4)}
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
                  <dt className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A82E12]">
                    {metric.label}
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
                    <CountUpMetric
                      target={metric.target}
                      decimals={metric.decimals}
                      padZero={metric.padZero}
                    />
                  </dd>
                  <dd className="mt-0.5 text-[11px] leading-snug text-[#595751]">
                    {metric.detail}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Right Column — Asymmetrical Editorial Portrait & Hand-Drawn Engineering Diagram */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="min-w-0 lg:col-span-5"
          >
            <div
              ref={stageRef}
              className="relative mx-auto max-w-[460px] py-10 sm:px-6 lg:max-w-none"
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

                {/* Bezier hand-drawn hairlines linking outer engineering nodes */}
                <path
                  d="M 34 16 C 34 46, 56 58, 76 68"
                  fill="none"
                  stroke="#141413"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <path
                  d="M 426 16 C 426 48, 404 60, 384 72"
                  fill="none"
                  stroke="#E84A27"
                  strokeOpacity="0.72"
                  strokeWidth="1.3"
                  strokeDasharray="4 4"
                />
                <path
                  d="M 34 486 C 34 458, 54 446, 76 436"
                  fill="none"
                  stroke="#141413"
                  strokeOpacity="0.4"
                  strokeWidth="1.2"
                />
                <path
                  d="M 426 486 C 426 456, 404 444, 384 432"
                  fill="none"
                  stroke="#E84A27"
                  strokeOpacity="0.75"
                  strokeWidth="1.2"
                />

                {/* Subtle outer arc */}
                <path
                  d="M 18 190 C 4 270, 14 380, 30 444"
                  fill="none"
                  stroke="#DAD6CC"
                  strokeWidth="1.1"
                />

                {/* Corner crop crosshairs */}
                <g stroke="#141413" strokeWidth="1.1" strokeOpacity="0.55">
                  <path d="M12 34 H26 M19 27 V41" />
                  <path d="M434 34 H448 M441 27 V41" />
                  <path d="M12 456 H26 M19 449 V463" />
                  <path d="M434 456 H448 M441 449 V463" />
                </g>

                {/* Diagram Nodes (positioned in dedicated outer margin clear of portrait plate) */}
                {DIAGRAM_NODES.map((node) => (
                  <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                    {node.accent && (
                      <circle
                        r="10"
                        fill="#E84A27"
                        fillOpacity="0.16"
                        className="beacon-ring"
                      />
                    )}
                    <circle
                      r="4"
                      fill={node.accent ? "#E84A27" : "#141413"}
                      stroke="#F6F3EC"
                      strokeWidth="1.5"
                    />
                    <text
                      x={node.x < 200 ? 10 : -10}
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
                className="relative mx-auto w-[84%] sm:w-[78%] transition-transform duration-150 ease-out will-change-transform"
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
                    <motion.div
                      initial={prefersReduced ? false : { scale: 1.04 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.12, ease: EASE_EXPO }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={profile.portrait}
                        alt={`Studio portrait of ${profile.name}, B.E. Computer Science and Engineering student at ${profile.education.shortInstitution}`}
                        fill
                        priority
                        sizes="(max-width: 768px) 84vw, 390px"
                        className="object-cover object-top"
                      />
                    </motion.div>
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
                      <SplitTextReveal
                        text={`FIG. 01 — ${profile.name}`}
                        by="char"
                        staggerMs={12}
                        durationMs={320}
                        trigger="mount"
                      />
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

        {/* Bottom Quick-Jump Flagship Preview Index (01..05) */}
        <motion.nav
          aria-label="Flagship projects quick jump"
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReduced
              ? { duration: 0.15 }
              : { duration: 0.4, delay: 0.65, ease: EASE_EXPO }
          }
          className="mt-10 border border-[#DAD6CC] bg-[#FAF8F4]/90 backdrop-blur-[2px] lg:mt-12"
        >
          <div className="flex items-center justify-between border-b border-[#DAD6CC] bg-[#EFECE3]/65 px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#595751]">
            <span className="inline-flex items-center gap-2 text-[#141413]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 bg-[#E84A27]"
              />
              FLAGSHIP INDEX · 01–05
            </span>
            <a
              href="#flagship-showcases"
              className="hidden items-center gap-1 text-[#A82E12] transition-colors duration-150 hover:text-[#141413] sm:inline-flex"
            >
              <span>Jump to Showcases</span>
              <ArrowDownRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {flagshipProjects.map((project, idx) => (
              <li
                key={project.slug}
                className={`group flex min-w-0 items-stretch justify-between transition-colors duration-150 hover:bg-[#EFECE3]/70 ${
                  FLAGSHIP_CELL_BORDERS[idx] ?? ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleJumpChapter(project.slug)}
                  className="flex min-h-[54px] min-w-0 flex-1 cursor-pointer flex-col items-stretch justify-center px-3.5 py-2.5 text-left focus-visible:z-10"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#A82E12]">
                      {project.index}
                    </span>
                    <span className="truncate font-mono text-[9px] uppercase tracking-[0.12em] text-[#595751]">
                      {project.statusKind}
                    </span>
                  </div>
                  <span className="mt-0.5 truncate font-display text-[13px] font-bold tracking-tight text-[#141413] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#A82E12]">
                    {project.name}
                  </span>
                  <span className="truncate text-[10px] text-[#595751]">
                    {FLAGSHIP_META[project.slug] ?? project.category}
                  </span>
                </button>
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`Open ${project.name} case study`}
                  title={`Open ${project.name} case study`}
                  className="inline-flex w-9 shrink-0 items-center justify-center border-l border-[#DAD6CC]/70 text-[#595751] transition-colors duration-150 hover:bg-[#141413] hover:text-[#FAF8F4]"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </motion.nav>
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
