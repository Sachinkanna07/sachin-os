"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  FileText,
  FlaskConical,
  Mail,
  X,
} from "lucide-react";
import { profile } from "@/data/profile";
import { flagshipProjects } from "@/data/projects";
import { CountUpMetric } from "@/components/motion/CountUpMetric";
import { useSafeReducedMotion } from "@/components/motion/MotionPrimitives";
import {
  KineticHeadline,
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

const FLAGSHIP_META: Record<string, string> = {
  "giggle-gallery": "Art Marketplace",
  contextos: "AI Memory Engine",
  kish: "Agri Workflow UI",
  civora: "Campus Android",
  agentshield: "Policy Gateway",
};

const FLAGSHIP_CELL_BORDERS = [
  "",
  "border-l border-[#CBD2DF]",
  "border-t border-[#CBD2DF] sm:border-t-0 sm:border-l",
  "border-t border-l border-[#CBD2DF] sm:border-l-0 lg:border-t-0 lg:border-l",
  "col-span-2 border-t border-[#CBD2DF] sm:border-l lg:col-span-1 lg:border-t-0",
] as const;

const DRAFTING_NODES = [
  { id: "ai", label: "AI MEMORY", x: 28, y: 18, cobalt: true },
  { id: "sec", label: "POLICY GATE", x: 432, y: 18, cobalt: false },
  { id: "web", label: "FULL-STACK", x: 28, y: 482, cobalt: false },
  { id: "app", label: "ANDROID", x: 432, y: 482, cobalt: true },
] as const;

export function HeroSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const diagramLayerRef = useRef<SVGSVGElement>(null);
  const frameLayerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useSafeReducedMotion();
  const [mountCanvas, setMountCanvas] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const isEligible = () =>
      window.matchMedia("(min-width: 1024px)").matches &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    const id = window.requestAnimationFrame(() => {
      if (isEligible()) setMountCanvas(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);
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
        diagramLayerRef.current.style.transform = `translate3d(${(currentX * 12).toFixed(2)}px, ${(currentY * 12).toFixed(2)}px, 0)`;
      }
      if (frameLayerRef.current) {
        frameLayerRef.current.style.transform = `perspective(1000px) rotateX(${(-currentY * 2.2).toFixed(2)}deg) rotateY(${(currentX * 2.6).toFixed(2)}deg)`;
      }

      if (
        Math.abs(targetX - currentX) > 0.002 ||
        Math.abs(targetY - currentY) > 0.002
      ) {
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
      targetX = Math.max(
        -0.5,
        Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5)
      );
      targetY = Math.max(
        -0.5,
        Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5)
      );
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
    window.dispatchEvent(
      new CustomEvent("sachin:jump-chapter", { detail: slug })
    );
  };

  const handleScrollToShowcases = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("flagship-showcases");
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative overflow-x-clip border-b border-[#CBD2DF] bg-[#F3F5F8] text-[#0F141C]"
    >
      {/* Desktop fine-pointer Canvas 2D topological drafting field */}
      {mountCanvas && <HeroParticleCanvas />}

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 pb-10 pt-8 md:px-6 lg:px-8 lg:pb-12 lg:pt-12">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (8 cols) — Immediate SSR-Visible Technical Monograph Hero */}
          <div className="min-w-0 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <div className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0035C5]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-7 bg-[#0047FF]"
                />
                <TextScramble
                  text="001 / TECHNICAL MONOGRAPH · COIMBATORE"
                  trigger="hover"
                  durationMs={200}
                />
              </div>

              {!availabilityDismissed && (
                <div
                  role="status"
                  className="inline-flex items-center gap-2 rounded-full border border-[#CBD2DF] bg-[#FFFFFF] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#0F141C]"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[#C8320F]"
                  />
                  <span>Open to SWE &amp; Applied AI internships</span>
                  <button
                    type="button"
                    onClick={dismissAvailability}
                    aria-label="Dismiss availability notice"
                    className="-my-3 -mr-2 inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center text-[#46505E] transition-colors duration-150 hover:text-[#0F141C]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            {/* Primary H1: Bricolage Grotesque + Newsreader Italic with italic ascender buffer (Audit #08: 100% SSR visible) */}
            <KineticHeadline
              as="h1"
              ariaLabel="Engineering ideas into intelligent products."
              trigger="mount"
              wordStaggerMs={38}
              className="mt-5 font-display text-[clamp(2.375rem,4.8vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#0F141C]"
              segments={[
                { text: "Engineering ideas", by: "word" },
                { text: "into", by: "word" },
                {
                  text: "intelligent",
                  by: "word",
                  className:
                    "swiss-italic-buffer font-serif font-normal italic tracking-[-0.01em] text-[#0035C5]",
                  afterSlot: (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 240 12"
                      preserveAspectRatio="none"
                      className="pointer-events-none mt-0.5 block h-2.5 w-full text-[#0047FF]"
                    >
                      <path
                        d="M2 7 C64 3, 148 10, 238 5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        className={!prefersReduced ? "swiss-draw-underline" : undefined}
                      />
                    </svg>
                  ),
                },
                { text: "products.", by: "word" },
              ]}
            />

            {/* Role & Verified Academic Identity (Audit #08: always opacity 1, clip-path none) */}
            <div className="mt-5 space-y-2.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0035C5]">
                {profile.name} · {profile.headline}
              </p>
              <p className="max-w-2xl font-sans text-base leading-relaxed text-[#46505E] sm:text-[17px]">
                <strong className="font-semibold text-[#0F141C]">
                  8.20 CGPA (8.12 Sem III DigiLocker) · KPRIET CSE
                </strong>{" "}
                ({profile.education.period}). Building local-first AI memory
                runtimes, deterministic security gateways, native Android
                workspaces, and full-stack Next.js systems with verifiable
                engineering scope.
              </p>
            </div>

            {/* 4-Column Telemetry Spec Sheet Row */}
            <dl className="mt-7 grid grid-cols-2 divide-y divide-[#CBD2DF] rounded border border-[#CBD2DF] bg-[#FFFFFF] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              <div className="p-3.5 sm:p-4">
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#46505E]">
                  Shipped
                </dt>
                <dd className="mt-1 font-display text-xl font-bold tracking-tight text-[#0F141C]">
                  <CountUpMetric target={11} /> Systems
                </dd>
                <dd className="mt-0.5 font-mono text-[10px] text-[#46505E]">
                  5 Flagship · 6 Archive
                </dd>
              </div>

              <div className="border-l border-[#CBD2DF] p-3.5 sm:border-l-0 sm:p-4">
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#46505E]">
                  Academic
                </dt>
                <dd className="mt-1 font-display text-xl font-bold tracking-tight text-[#0F141C]">
                  <CountUpMetric
                    target={profile.education.cgpaNumeric}
                    decimals={2}
                  />{" "}
                  CGPA
                </dd>
                <dd className="mt-0.5 font-mono text-[10px] text-[#46505E]">
                  8.12 Sem III DigiLocker
                </dd>
              </div>

              <div className="p-3.5 sm:p-4">
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#46505E]">
                  Operations
                </dt>
                <dd className="mt-1 font-display text-xl font-bold tracking-tight text-[#0F141C]">
                  <CountUpMetric target={1} padZero={2} /> Training
                </dd>
                <dd className="mt-0.5 font-mono text-[10px] text-[#46505E]">
                  VSecure NOC / SOC
                </dd>
              </div>

              <div className="border-l border-[#CBD2DF] p-3.5 sm:border-l-0 sm:p-4">
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0035C5]">
                  IP Filing
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold leading-snug text-[#0035C5]">
                  202541107144 A
                </dd>
                <dd className="mt-1 font-mono text-[10px] text-[#46505E]">
                  Published · Not Granted
                </dd>
              </div>
            </dl>

            {/* Primary CTAs — Audit #08 visible immediately on frame 1 */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#flagship-showcases"
                onClick={handleScrollToShowcases}
                className="swiss-btn-primary group inline-flex min-h-[44px] items-center gap-2 border border-[#0047FF] bg-[#0047FF] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFFFF] transition-colors duration-150 hover:border-[#0F141C]"
              >
                <VariableText>Explore Flagship Work</VariableText>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <Link
                href="/systems"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded border border-[#0F141C] bg-[#FFFFFF] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0F141C] transition-colors duration-150 hover:border-[#0047FF] hover:text-[#0035C5]"
              >
                <FlaskConical
                  className="h-3.5 w-3.5 text-[#0035C5]"
                  aria-hidden="true"
                />
                <VariableText>Open Systems Labs</VariableText>
              </Link>

              <Link
                href="/resume"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded border border-[#CBD2DF] bg-[#FFFFFF] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0F141C] transition-colors duration-150 hover:border-[#0F141C]"
              >
                <FileText
                  className="h-3.5 w-3.5 text-[#0035C5]"
                  aria-hidden="true"
                />
                <VariableText>View Résumé</VariableText>
              </Link>

              <Link
                href="/contact"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded border border-[#CBD2DF] bg-[#E8ECF2] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0F141C] transition-colors duration-150 hover:border-[#0047FF] hover:bg-[#FFFFFF] hover:text-[#0035C5]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <VariableText>Let&apos;s Connect</VariableText>
              </Link>
            </div>

            {/* External Profiles & Archive Quick Links */}
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#46505E]">
              <TextHoverLink
                href={profile.contact.github}
                external
                className="min-h-[44px] py-1 hover:text-[#0035C5]"
              >
                <VariableText>GitHub</VariableText>
                <ArrowRight
                  className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </TextHoverLink>
              <TextHoverLink
                href={profile.contact.linkedin}
                external
                className="min-h-[44px] py-1 hover:text-[#0035C5]"
              >
                <VariableText>LinkedIn</VariableText>
                <ArrowRight
                  className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </TextHoverLink>
              <TextHoverLink
                href="/projects"
                className="min-h-[44px] py-1 hover:text-[#0035C5]"
              >
                <VariableText>Full Archive (11)</VariableText>
                <ArrowRight
                  className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </TextHoverLink>
            </div>
          </div>

          {/* Right Column (4 cols) — Architectural Portrait Plate & Blueprint Crosshairs */}
          <div className="min-w-0 lg:col-span-4">
            <div
              ref={stageRef}
              className="relative mx-auto max-w-[380px] py-6 sm:px-4 lg:max-w-none lg:py-4"
            >
              {/* Swiss Drafting SVG Blueprint Frame */}
              <svg
                ref={diagramLayerRef}
                aria-hidden="true"
                viewBox="0 0 460 500"
                className="pointer-events-none absolute -inset-2 h-[calc(100%+1rem)] w-[calc(100%+1rem)] transition-transform duration-150 ease-out will-change-transform"
              >
                <rect
                  x="26"
                  y="32"
                  width="408"
                  height="432"
                  fill="none"
                  stroke="#CBD2DF"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                />
                <path
                  d="M 28 18 C 28 46, 50 58, 72 68"
                  fill="none"
                  stroke="#0047FF"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <path
                  d="M 432 18 C 432 48, 410 60, 388 70"
                  fill="none"
                  stroke="#0F141C"
                  strokeOpacity="0.35"
                  strokeWidth="1.1"
                  strokeDasharray="4 4"
                />
                <path
                  d="M 28 482 C 28 454, 48 442, 72 434"
                  fill="none"
                  stroke="#0F141C"
                  strokeOpacity="0.35"
                  strokeWidth="1.1"
                />
                <path
                  d="M 432 482 C 432 454, 410 442, 388 432"
                  fill="none"
                  stroke="#0047FF"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <g stroke="#0F141C" strokeWidth="1.1" strokeOpacity="0.45">
                  <path d="M12 32 H26 M19 25 V39" />
                  <path d="M434 32 H448 M441 25 V39" />
                  <path d="M12 464 H26 M19 457 V471" />
                  <path d="M434 464 H448 M441 457 V471" />
                </g>

                {DRAFTING_NODES.map((node) => (
                  <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                    <circle
                      r="3.8"
                      fill={node.cobalt ? "#0047FF" : "#0F141C"}
                      stroke="#F3F5F8"
                      strokeWidth="1.5"
                    />
                    <text
                      x={node.x < 200 ? 10 : -10}
                      y="3"
                      textAnchor={node.x < 200 ? "start" : "end"}
                      fill="#46505E"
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

              <div
                ref={frameLayerRef}
                className="relative mx-auto w-[86%] transition-transform duration-150 ease-out will-change-transform sm:w-[82%] lg:w-[88%]"
              >
                {/* Offset Recessed Tray Backing Sheet */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-2.5 -right-2.5 inset-x-2.5 top-2.5 rounded border border-[#CBD2DF] bg-[#E8ECF2]"
                />
                {/* Blueprint Cobalt Corner Registration Mark */}
                <div
                  aria-hidden="true"
                  className="absolute -left-1.5 -top-1.5 z-20 h-4 w-4 border-l-2 border-t-2 border-[#0047FF]"
                />

                <figure className="relative z-10 rounded border border-[#CBD2DF] bg-[#FFFFFF] p-2.5 sm:p-3">
                  <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded bg-[#E8ECF2]">
                    <Image
                      src={profile.portrait}
                      alt={`Studio portrait of ${profile.name}, B.E. Computer Science and Engineering student at ${profile.education.shortInstitution}`}
                      fill
                      priority
                      fetchPriority="high"
                      sizes="(max-width: 768px) 84vw, 340px"
                      className="object-cover object-top"
                    />
                  </div>

                  <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 border-t border-[#CBD2DF] pt-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F141C]">
                      FIG. 01 — {profile.name}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#0035C5]">
                      KPRIET · 24–28
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Quick-Jump Flagship Index (01..05) */}
        <nav
          aria-label="Flagship projects quick jump"
          className="mt-10 rounded border border-[#CBD2DF] bg-[#FFFFFF]"
        >
          <div className="flex items-center justify-between border-b border-[#CBD2DF] bg-[#E8ECF2] px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#46505E]">
            <span className="inline-flex items-center gap-2 text-[#0F141C]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#0047FF]"
              />
              FLAGSHIP INDEX · 01–05
            </span>
            <a
              href="#flagship-showcases"
              onClick={handleScrollToShowcases}
              className="hidden items-center gap-1 text-[#0035C5] transition-colors duration-150 hover:text-[#0F141C] sm:inline-flex"
            >
              <span>Jump to Exhibition Stage</span>
              <ArrowDownRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {flagshipProjects.map((project, idx) => (
              <li
                key={project.slug}
                className={`group flex min-w-0 items-stretch justify-between transition-colors duration-150 hover:bg-[#F3F5F8] ${
                  FLAGSHIP_CELL_BORDERS[idx] ?? ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleJumpChapter(project.slug)}
                  className="flex min-h-[54px] min-w-0 flex-1 cursor-pointer flex-col items-stretch justify-center px-3.5 py-2.5 text-left focus-visible:z-10"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#0035C5]">
                      {project.index}
                    </span>
                    <span className="truncate font-mono text-[9px] uppercase tracking-[0.12em] text-[#46505E]">
                      {project.statusKind}
                    </span>
                  </div>
                  <span className="mt-0.5 truncate font-display text-[13px] font-bold tracking-tight text-[#0F141C] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0035C5]">
                    {project.name}
                  </span>
                  <span className="truncate text-[11px] text-[#46505E]">
                    {FLAGSHIP_META[project.slug] ?? project.category}
                  </span>
                </button>
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`Open ${project.name} case study`}
                  title={`Open ${project.name} case study`}
                  className="inline-flex w-9 shrink-0 items-center justify-center border-l border-[#CBD2DF] text-[#46505E] transition-colors duration-150 hover:bg-[#0047FF] hover:text-[#FFFFFF]"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
