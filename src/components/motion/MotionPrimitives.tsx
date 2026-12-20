"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let scrollTriggerRegistered = false;
function ensureScrollTrigger() {
  if (typeof window !== "undefined" && !scrollTriggerRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    scrollTriggerRegistered = true;
  }
}

export const MOTION_TOKENS = {
  hover: 0.15,
  state: 0.25,
  entrance: 0.4,
  ease: [0.22, 1, 0.36, 1] as const,
} as const;

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
function subscribeFinePointer(callback: () => void) {
  const mql = window.matchMedia(FINE_POINTER_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}
export function useFinePointer() {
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

/** Fixed vermilion top reading/scroll hairline indicator. */
export function ScrollProgressBar({ className = "" }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 right-0 top-0 z-[90] h-[2px] origin-left bg-[#E84A27] motion-reduce:hidden print:hidden ${className}`.trim()}
      style={{ scaleX: smoothProgress }}
    />
  );
}

export interface MagneticButtonProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Subtle magnetic pointer wrapper for primary interactive CTAs.
 * No-ops gracefully on touchscreens or when reduced motion is enabled.
 */
export function MagneticButton({
  children,
  strength = 0.22,
  className = "",
}: MagneticButtonProps) {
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
      x: Math.max(-6, Math.min(6, dx * strength)),
      y: Math.max(-6, Math.min(6, dy * strength)),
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

/** Backward-compatible alias for MagneticButton. */
export const Magnetic = MagneticButton;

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
            initial={prefersReduced ? { opacity: 0 } : { y: "105%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={
              prefersReduced
                ? { duration: MOTION_TOKENS.hover }
                : {
                    duration: MOTION_TOKENS.entrance,
                    delay: delayOffset + idx * 0.06,
                    ease: MOTION_TOKENS.ease,
                  }
            }
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  variant?: "lift" | "clip" | "draw";
  delay?: number;
}

/**
 * GSAP ScrollTrigger wrapper with GPU-composited entrance & optional clip-path reveal.
 */
export function SectionReveal({
  children,
  className = "",
  variant = "lift",
  delay = 0,
}: SectionRevealProps) {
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
          { clipPath: "inset(6% 0% 4% 0%)", opacity: 0.2, y: 18 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            y: 0,
            duration: 0.65,
            delay,
            ease: "power3.out",
            clearProps: "clipPath,transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      } else {
        gsap.fromTo(
          el,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: MOTION_TOKENS.entrance,
            delay,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 89%",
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

export interface TextMaskRevealProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  delay?: number;
  /** Animation duration in seconds, clamped cleanly to 0.2s–0.7s. */
  duration?: number;
  /** Trigger once on mount or once when scrolled into view. */
  trigger?: "inView" | "mount";
  /** Initial vertical mask offset before reveal (default "105%"). */
  yOffset?: string;
  /** Outer wrapper element ("div" for blocks, "span" for inline phrasing). */
  as?: "div" | "span";
}

/**
 * Masked line/block wipe reveal (`overflow-hidden` clip + vertical slide).
 * SSR hydration-safe: identical DOM tree on server and client; reduced motion
 * is handled cleanly by `<MotionConfig reducedMotion="user">`.
 */
export function TextMaskReveal({
  children,
  className = "",
  innerClassName = "",
  delay = 0,
  duration = MOTION_TOKENS.entrance,
  trigger = "inView",
  yOffset = "105%",
  as = "div",
}: TextMaskRevealProps) {
  const prefersReduced = useReducedMotion();
  const safeDuration = Math.max(0.15, Math.min(0.6, duration));
  const OuterTag = as === "span" ? "span" : "div";
  const outerDisplay = as === "span" ? "inline-block" : "block";
  const innerDisplay = as === "span" ? "inline-block" : "block";
  const MotionTag = as === "span" ? motion.span : motion.div;

  const transition = prefersReduced
    ? { duration: MOTION_TOKENS.hover }
    : {
        duration: safeDuration,
        delay: Math.max(0, delay),
        ease: MOTION_TOKENS.ease,
      };

  const initialState = prefersReduced
    ? { opacity: 0 }
    : { y: yOffset, opacity: 0 };
  const targetState = { y: "0%", opacity: 1 };

  return (
    <OuterTag className={`${outerDisplay} overflow-hidden ${className}`.trim()}>
      {trigger === "mount" ? (
        <MotionTag
          className={`${innerDisplay} will-change-transform ${innerClassName}`.trim()}
          initial={initialState}
          animate={targetState}
          transition={transition}
        >
          {children}
        </MotionTag>
      ) : (
        <MotionTag
          className={`${innerDisplay} will-change-transform ${innerClassName}`.trim()}
          initial={initialState}
          whileInView={targetState}
          viewport={{ once: true, margin: "0px 0px -32px 0px" }}
          transition={transition}
        >
          {children}
        </MotionTag>
      )}
    </OuterTag>
  );
}

/** Backward-compatible alias for SectionReveal. */
export const ScrollReveal = SectionReveal;

const NATIVE_CURSOR_SELECTOR =
  "input, textarea, select, [contenteditable='true'], video, audio";
const INTERACTIVE_CURSOR_SELECTOR = "[data-cursor], a, button, [role='tab']";
const CURSOR_CONVERGE_EPS = 0.15;

/**
 * Desktop-only tactile charcoal & vermilion ring cursor.
 * Zero React setState on mousemove — coordinates and hover/label state stay in
 * refs and mutate DOM attributes/text only when the hovered target changes.
 * Stops its RAF loop once converged within 0.15px, on leave/blur, when hidden,
 * or over native form/media controls. Always renders identical markup for SSR.
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelSpanRef = useRef<HTMLSpanElement>(null);
  const activeTargetRef = useRef<Element | null>(null);
  const finePointer = useFinePointer();
  const prefersReduced = useReducedMotion();
  const active = finePointer && !prefersReduced;

  useEffect(() => {
    const dotEl = dotRef.current;
    const ringEl = ringRef.current;
    const labelSpanEl = labelSpanRef.current;
    const rootEl = document.documentElement;

    const resetVisualState = () => {
      activeTargetRef.current = null;
      rootEl.classList.remove("sachin-custom-cursor");
      if (dotEl) {
        dotEl.dataset.hidden = "true";
        dotEl.dataset.hover = "false";
      }
      if (ringEl) {
        ringEl.dataset.hidden = "true";
        ringEl.dataset.state = "idle";
      }
      if (labelSpanEl && labelSpanEl.textContent) {
        labelSpanEl.textContent = "";
      }
    };

    if (!active || typeof window === "undefined") {
      resetVisualState();
      return;
    }

    const reducedMql = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMql.matches) {
      resetVisualState();
      return;
    }

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let isPressed = false;
    let isVisible = false;
    let isNativeControl = false;
    let activeState: "idle" | "hover" | "label" = "idle";
    let activeLabel = "";
    let rafId = 0;

    const stopRaf = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const getRingScale = () => {
      if (isPressed) return 0.86;
      if (activeState === "hover") return 1.15;
      return 1;
    };

    const applyTransforms = () => {
      if (dotEl) {
        dotEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      if (ringEl) {
        ringEl.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${getRingScale()})`;
      }
    };

    const hideCursor = (restoreNative: boolean) => {
      stopRaf();
      isVisible = false;
      activeTargetRef.current = null;
      activeState = "idle";
      activeLabel = "";
      if (dotEl) {
        dotEl.dataset.hidden = "true";
        dotEl.dataset.hover = "false";
      }
      if (ringEl) {
        ringEl.dataset.hidden = "true";
        ringEl.dataset.state = "idle";
      }
      if (labelSpanEl && labelSpanEl.textContent) {
        labelSpanEl.textContent = "";
      }
      if (restoreNative) {
        rootEl.classList.remove("sachin-custom-cursor");
      }
    };

    const loop = () => {
      if (
        !isVisible ||
        isNativeControl ||
        document.visibilityState === "hidden" ||
        reducedMql.matches
      ) {
        rafId = 0;
        return;
      }

      const dx = targetX - ringX;
      const dy = targetY - ringY;

      if (
        Math.abs(dx) <= CURSOR_CONVERGE_EPS &&
        Math.abs(dy) <= CURSOR_CONVERGE_EPS
      ) {
        ringX = targetX;
        ringY = targetY;
        applyTransforms();
        rafId = 0;
        return;
      }

      ringX += dx * 0.22;
      ringY += dy * 0.22;
      applyTransforms();
      rafId = window.requestAnimationFrame(loop);
    };

    const startRaf = () => {
      if (rafId === 0 && isVisible && !isNativeControl) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const onMove = (e: MouseEvent) => {
      if (document.visibilityState === "hidden" || reducedMql.matches) {
        hideCursor(true);
        return;
      }

      const targetEl = e.target instanceof Element ? e.target : null;

      // Restore native cursor cleanly over inputs, editors, and media controls.
      if (targetEl?.closest(NATIVE_CURSOR_SELECTOR)) {
        isNativeControl = true;
        hideCursor(true);
        return;
      }

      const wasHidden = !isVisible || isNativeControl;
      isNativeControl = false;
      targetX = e.clientX;
      targetY = e.clientY;

      if (wasHidden) {
        ringX = targetX;
        ringY = targetY;
        isVisible = true;
        rootEl.classList.add("sachin-custom-cursor");
        if (dotEl) dotEl.dataset.hidden = "false";
        if (ringEl) ringEl.dataset.hidden = "false";
      }

      const nextTarget = targetEl?.closest(INTERACTIVE_CURSOR_SELECTOR) ?? null;

      if (nextTarget !== activeTargetRef.current) {
        activeTargetRef.current = nextTarget;

        const customTag =
          nextTarget?.getAttribute("data-cursor") ??
          nextTarget?.closest("[data-cursor]")?.getAttribute("data-cursor") ??
          "";
        const nextInteractive = Boolean(nextTarget);
        const nextState: "idle" | "hover" | "label" = customTag
          ? "label"
          : nextInteractive
            ? "hover"
            : "idle";

        activeState = nextState;

        if (dotEl) {
          dotEl.dataset.hover = nextInteractive ? "true" : "false";
        }
        if (ringEl) {
          ringEl.dataset.state = nextState;
        }
        if (labelSpanEl && customTag !== activeLabel) {
          activeLabel = customTag;
          labelSpanEl.textContent = customTag;
        }
      }

      applyTransforms();
      startRaf();
    };

    const onDown = () => {
      isPressed = true;
      if (isVisible && !isNativeControl) {
        applyTransforms();
      }
    };

    const onUp = () => {
      isPressed = false;
      if (isVisible && !isNativeControl) {
        applyTransforms();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      // Keep keyboard Tab focus rings completely clear and unobstructed.
      if (e.key === "Tab") {
        hideCursor(true);
      }
    };

    const onLeave = () => {
      hideCursor(true);
    };

    const onBlur = () => {
      isPressed = false;
      hideCursor(true);
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        isPressed = false;
        hideCursor(true);
      }
    };

    const onReducedMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        hideCursor(true);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: true });
    window.addEventListener("blur", onBlur);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMql.addEventListener("change", onReducedMotionChange);

    return () => {
      stopRaf();
      resetVisualState();
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMql.removeEventListener("change", onReducedMotionChange);
    };
  }, [active]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] hidden md:block motion-reduce:hidden print:hidden"
    >
      <div
        ref={dotRef}
        data-hover="false"
        data-hidden="true"
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#141413] opacity-0 transition-[background-color,opacity] duration-150 will-change-transform data-[hidden=false]:opacity-100 data-[hover=true]:bg-[#E84A27]"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      />
      <div
        ref={ringRef}
        data-state="idle"
        data-hidden="true"
        className="group fixed left-0 top-0 flex h-7 w-7 items-center justify-center rounded-full border border-[#141413]/35 bg-transparent opacity-0 transition-[width,height,background-color,border-color,opacity] duration-150 will-change-transform data-[hidden=false]:opacity-100 data-[state=hover]:h-9 data-[state=hover]:w-9 data-[state=hover]:border-[#E84A27] data-[state=hover]:bg-[#E84A27]/8 data-[state=label]:h-7 data-[state=label]:w-auto data-[state=label]:min-w-[74px] data-[state=label]:border-[#141413] data-[state=label]:bg-[#141413] data-[state=label]:px-2.5"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        <span className="hidden items-center gap-1.5 whitespace-nowrap font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] group-data-[state=label]:flex">
          <span className="h-1 w-1 shrink-0 rounded-full bg-[#E84A27]" />
          <span ref={labelSpanRef} />
        </span>
      </div>
    </div>
  );
}
