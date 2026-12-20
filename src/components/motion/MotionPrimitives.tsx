"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let scrollTriggerRegistered = false;
function ensureScrollTrigger() {
  if (typeof window !== "undefined" && !scrollTriggerRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    scrollTriggerRegistered = true;
  }
}

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
function subscribeFinePointer(callback: () => void) {
  const mql = window.matchMedia(FINE_POINTER_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}
function useFinePointer() {
  return useSyncExternalStore(
    subscribeFinePointer,
    () => window.matchMedia(FINE_POINTER_QUERY).matches,
    () => false
  );
}

/** Ensures all Motion animations obey system prefers-reduced-motion. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Subtle magnetic pointer wrapper for primary interactive CTAs.
 * No-ops gracefully on touchscreens or when reduced motion is enabled.
 */
export function Magnetic({
  children,
  strength = 0.24,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const finePointer = useFinePointer();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const enabled = finePointer && !prefersReduced;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({
      x: Math.max(-7, Math.min(7, dx * strength)),
      y: Math.max(-7, Math.min(7, dy * strength)),
    });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={enabled ? offset : { x: 0, y: 0 }}
      transition={{ type: "spring", stiffness: 360, damping: 24, mass: 0.45 }}
      className={`inline-block ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}

/**
 * Kinetic masked headline reveal splitting phrases along intentional lines.
 * Renders cleanly on SSR without blocking initial readability.
 */
export function KineticLines({
  lines,
  className = "",
  delayOffset = 0,
}: {
  lines: string[];
  className?: string;
  delayOffset?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <span className={`block ${className}`.trim()}>
      {lines.map((line, idx) => (
        <span key={line} className="block overflow-hidden">
          <motion.span
            className="block will-change-transform"
            initial={prefersReduced ? false : { y: "105%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.56,
              delay: delayOffset + idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * GSAP ScrollTrigger wrapper with GPU-composited entrance & optional clip-path reveal.
 */
export function ScrollReveal({
  children,
  className = "",
  variant = "lift",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  variant?: "lift" | "clip" | "draw";
  delay?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    ensureScrollTrigger();

    const ctx = gsap.context(() => {
      if (variant === "clip") {
        gsap.fromTo(
          el,
          { clipPath: "inset(8% 0% 4% 0% round 16px)", opacity: 0.15, y: 20 },
          {
            clipPath: "inset(0% 0% 0% 0% round 16px)",
            opacity: 1,
            y: 0,
            duration: 0.72,
            delay,
            ease: "power3.out",
            clearProps: "clipPath,transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      } else {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [variant, delay]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

/**
 * Desktop-only interactive precision engineering cursor.
 * Reads optional `data-cursor` attributes ("LIVE ↗", "INSPECT", "CASE →", etc.)
 * and disables automatically on touch pointers or reduced motion.
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const finePointer = useFinePointer();
  const prefersReduced = useReducedMotion();
  const active = finePointer && !prefersReduced;
  const [label, setLabel] = useState<string>("");
  const [hoverInteractive, setHoverInteractive] = useState(false);

  useEffect(() => {
    if (!active || typeof window === "undefined") return;

    document.documentElement.classList.add("sachin-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let isPressed = false;
    let isInteractive = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      const el = (e.target as HTMLElement | null)?.closest(
        "[data-cursor], a, button, [role='tab']"
      ) as HTMLElement | null;

      if (el) {
        const customTag = el.getAttribute("data-cursor") ?? "";
        isInteractive = true;
        setLabel(customTag);
        setHoverInteractive(true);
      } else {
        isInteractive = false;
        setLabel("");
        setHoverInteractive(false);
      }
    };

    const onDown = () => {
      isPressed = true;
    };
    const onUp = () => {
      isPressed = false;
    };
    const onLeave = () => {
      targetX = -100;
      targetY = -100;
    };

    const loop = () => {
      ringX += (targetX - ringX) * 0.22;
      ringY += (targetY - ringY) * 0.22;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${
          isPressed ? 0.85 : isInteractive ? 1.18 : 1
        })`;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = window.requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove("sachin-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] hidden md:block"
    >
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#67E8F9] will-change-transform"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      />
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-150 will-change-transform ${
          label
            ? "h-8 w-auto min-w-[76px] border-[#67E8F9]/80 bg-[#080D18]/92 px-3 backdrop-blur-sm"
            : hoverInteractive
              ? "h-9 w-9 border-[#67E8F9]/75 bg-[#67E8F9]/10"
              : "h-7 w-7 border-[#67E8F9]/35 bg-transparent"
        }`}
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        {label && (
          <span className="whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-wider text-[#67E8F9]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
