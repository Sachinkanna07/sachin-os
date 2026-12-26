"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  LazyMotion,
  MotionConfig,
  m,
} from "motion/react";

let domAnimationPromise: Promise<typeof import("motion/react").domAnimation> | null =
  null;

const loadDomAnimation = () => {
  if (domAnimationPromise) return domAnimationPromise;
  domAnimationPromise = new Promise((resolve) => {
    const start = () => {
      void import("motion/react").then((mod) => resolve(mod.domAnimation));
    };
    if (typeof window === "undefined") {
      start();
      return;
    }
    let settled = false;
    let timerId = 0;
    const trigger = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timerId);
      window.removeEventListener("pointerdown", trigger);
      window.removeEventListener("keydown", trigger);
      window.removeEventListener("touchstart", trigger);
      start();
    };
    window.addEventListener("pointerdown", trigger, { passive: true, once: true });
    window.addEventListener("keydown", trigger, { passive: true, once: true });
    window.addEventListener("touchstart", trigger, { passive: true, once: true });
    timerId = window.setTimeout(trigger, 3500);
  });
  return domAnimationPromise;
};

export const MOTION_TOKENS = {
  hover: 0.16,
  state: 0.2,
  entrance: 0.42,
  wipe: 0.28,
  ease: [0.22, 1, 0.36, 1] as const,
} as const;

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const DESKTOP_CURSOR_QUERY =
  "(min-width: 768px) and (hover: hover) and (pointer: fine)";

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

function subscribeDesktopCursor(callback: () => void) {
  const mql = window.matchMedia(DESKTOP_CURSOR_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function useDesktopCursorEligible() {
  return useSyncExternalStore(
    subscribeDesktopCursor,
    () => window.matchMedia(DESKTOP_CURSOR_QUERY).matches,
    () => false
  );
}

let reducedMotionHydrated = false;
let reducedMotionSetupScheduled = false;
const reducedMotionListeners = new Set<() => void>();

function subscribeSafeReducedMotion(callback: () => void) {
  reducedMotionListeners.add(callback);
  if (typeof window !== "undefined") {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => callback();
    mql.addEventListener("change", onChange);

    if (!reducedMotionHydrated && !reducedMotionSetupScheduled) {
      reducedMotionSetupScheduled = true;
      window.requestAnimationFrame(() => {
        reducedMotionHydrated = true;
        if (mql.matches) {
          for (const listener of reducedMotionListeners) listener();
        }
      });
    }

    return () => {
      reducedMotionListeners.delete(callback);
      mql.removeEventListener("change", onChange);
    };
  }
  return () => {
    reducedMotionListeners.delete(callback);
  };
}

/**
 * SSR- and hydration-safe reduced-motion hook (Audit #06).
 * Always returns `false` during SSR and the initial hydration pass so React trees match
 * server HTML 1:1 (preventing React #418), while CSS `@media (prefers-reduced-motion: reduce)`
 * suppresses animations before first paint. Zero post-hydration re-renders when reduced motion is off.
 */
export function useSafeReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeSafeReducedMotion,
    () =>
      reducedMotionHydrated &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

/** Ensures all Motion animations obey system prefers-reduced-motion and loads domAnimation asynchronously. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadDomAnimation}>{children}</LazyMotion>
    </MotionConfig>
  );
}

/** Fixed 2px Blueprint Cobalt (#0047FF) top scroll progress hairline (zero Motion runtime overhead). */
export function ScrollProgressBar({ className = "" }: { className?: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar || typeof window === "undefined") return;

    let rafId = 0;
    const sync = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 right-0 top-0 z-[90] h-[2px] origin-left bg-[#0047FF] transition-transform duration-75 motion-reduce:hidden print:hidden ${className}`.trim()}
      style={{ transform: "scaleX(0)" }}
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
  strength = 0.2,
  className = "",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useSafeReducedMotion();
  const finePointer = useFinePointer();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const enabled = finePointer && !prefersReduced;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({
      x: Math.max(-5, Math.min(5, dx * strength)),
      y: Math.max(-5, Math.min(5, dy * strength)),
    });
  };

  if (!enabled) {
    return <div className={`inline-block ${className}`.trim()}>{children}</div>;
  }

  return (
    <m.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={offset}
      transition={{ type: "spring", stiffness: 360, damping: 24, mass: 0.45 }}
      className={`inline-block ${className}`.trim()}
    >
      {children}
    </m.div>
  );
}

/** Backward-compatible alias for MagneticButton. */
export const Magnetic = MagneticButton;

/**
 * Kinetic line reveal splitting phrases along intentional lines.
 * SSR-visible (opacity: 1, clip-path: none) without blocking initial readability (Audit #08).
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
  const prefersReduced = useSafeReducedMotion();

  return (
    <span className={`block ${className}`.trim()}>
      {lines.map((line, idx) => (
        <span key={line} className="block overflow-hidden swiss-italic-buffer">
          <span
            className={`block will-change-transform${
              !prefersReduced ? " swiss-mount-clip" : ""
            }`}
            style={
              !prefersReduced
                ? ({
                    "--swiss-dur": `${Math.round(MOTION_TOKENS.entrance * 1000)}ms`,
                    "--swiss-delay": `${Math.round((delayOffset + idx * 0.05) * 1000)}ms`,
                  } as React.CSSProperties)
                : undefined
            }
          >
            {line}
          </span>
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
 * Scroll-triggered GPU transform wrapper. Leaves SSR HTML at opacity: 1 and clip-path: none.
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
    if (typeof IntersectionObserver === "undefined" || typeof el.animate !== "function") {
      return;
    }

    const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
    const durationMs = variant === "clip" ? 420 : 360;
    const delayMs = Math.round(Math.max(0, delay) * 1000);
    let firstObservation = true;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          if (firstObservation && el.getBoundingClientRect().top < window.innerHeight * 0.75) {
            return;
          }
          el.animate(
            [
              { transform: "translate3d(0, 10px, 0)" },
              { transform: "translate3d(0, 0, 0)" },
            ],
            { duration: durationMs, delay: delayMs, easing: ease, fill: "backwards" }
          );
        }
        firstObservation = false;
      },
      { rootMargin: "120px 0px", threshold: 0.02 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [variant, delay]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

/** Backward-compatible alias for SectionReveal. */
export const ScrollReveal = SectionReveal;

export interface TextMaskRevealProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  delay?: number;
  duration?: number;
  trigger?: "inView" | "mount";
  yOffset?: string;
  as?: "div" | "span";
}

/**
 * Masked line/block settle reveal.
 * SSR hydration-safe & initial-paint visible (Audit #08): never hides mount text at opacity: 0.
 */
export function TextMaskReveal({
  children,
  className = "",
  innerClassName = "",
  delay = 0,
  duration = MOTION_TOKENS.entrance,
  trigger = "inView",
  yOffset = "18%",
  as = "div",
}: TextMaskRevealProps) {
  const prefersReduced = useSafeReducedMotion();
  const safeDuration = Math.max(0.16, Math.min(0.55, duration));
  const OuterTag = as === "span" ? "span" : "div";
  const outerDisplay = as === "span" ? "inline-block" : "block";
  const innerDisplay = as === "span" ? "inline-block" : "block";
  const MotionTag = as === "span" ? m.span : m.div;

  if (trigger === "mount") {
    return (
      <OuterTag
        className={`${outerDisplay} overflow-hidden swiss-italic-buffer ${className}`.trim()}
      >
        <span
          className={`${innerDisplay}${
            !prefersReduced ? " swiss-mount-clip" : ""
          } ${innerClassName}`.trim()}
          style={
            !prefersReduced
              ? ({
                  "--swiss-dur": `${Math.round(safeDuration * 1000)}ms`,
                  "--swiss-delay": `${Math.round(Math.max(0, delay) * 1000)}ms`,
                } as React.CSSProperties)
              : undefined
          }
        >
          {children}
        </span>
      </OuterTag>
    );
  }

  return (
    <OuterTag
      className={`${outerDisplay} overflow-hidden swiss-italic-buffer ${className}`.trim()}
    >
      <MotionTag
        className={`${innerDisplay} will-change-transform ${innerClassName}`.trim()}
        initial={prefersReduced ? false : { y: yOffset }}
        whileInView={{ y: "0%" }}
        viewport={{ once: true, margin: "0px 0px -24px 0px" }}
        transition={
          prefersReduced
            ? { duration: 0 }
            : {
                duration: safeDuration,
                delay: Math.max(0, delay),
                ease: MOTION_TOKENS.ease,
              }
        }
      >
        {children}
      </MotionTag>
    </OuterTag>
  );
}

const NATIVE_CURSOR_SELECTOR =
  "input, textarea, select, [contenteditable='true'], video, audio";
const INTERACTIVE_CURSOR_SELECTOR = "[data-cursor], a, button, [role='tab']";
const CURSOR_CONVERGE_EPS = 0.15;

/**
 * Desktop-only Kinetic Swiss Technical Monograph pointer reticle (#0F141C / #0047FF / #C8320F).
 * Audit #07: Gated identically in CSS & JS to `(min-width: 768px) and (hover: hover) and (pointer: fine)`.
 * Zero React setState on mousemove; stops RAF loop once converged, on Tab, blur, or over native inputs.
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelSpanRef = useRef<HTMLSpanElement>(null);
  const activeTargetRef = useRef<Element | null>(null);
  const desktopCursorEligible = useDesktopCursorEligible();
  const prefersReduced = useSafeReducedMotion();
  const active = desktopCursorEligible && !prefersReduced;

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

      ringX += dx * 0.24;
      ringY += dy * 0.24;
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
      if (isVisible && !isNativeControl) applyTransforms();
    };

    const onUp = () => {
      isPressed = false;
      if (isVisible && !isNativeControl) applyTransforms();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") hideCursor(true);
    };

    const onLeave = () => hideCursor(true);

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
      if (event.matches) hideCursor(true);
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

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] hidden md:block motion-reduce:hidden print:hidden"
    >
      <div
        ref={dotRef}
        data-hover="false"
        data-hidden="true"
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#0F141C] opacity-0 transition-[background-color,opacity] duration-150 will-change-transform data-[hidden=false]:opacity-100 data-[hover=true]:bg-[#0047FF]"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      />
      <div
        ref={ringRef}
        data-state="idle"
        data-hidden="true"
        className="group fixed left-0 top-0 flex h-7 w-7 items-center justify-center rounded-full border border-[#0F141C]/35 bg-transparent opacity-0 transition-[width,height,background-color,border-color,opacity] duration-150 will-change-transform data-[hidden=false]:opacity-100 data-[state=hover]:h-9 data-[state=hover]:w-9 data-[state=hover]:border-[#0047FF] data-[state=hover]:bg-[#0047FF]/10 data-[state=label]:h-7 data-[state=label]:w-auto data-[state=label]:min-w-[74px] data-[state=label]:rounded data-[state=label]:border-[#0F141C] data-[state=label]:bg-[#0F141C] data-[state=label]:px-2.5"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        <span className="hidden items-center gap-1.5 whitespace-nowrap font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#F3F5F8] group-data-[state=label]:flex">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8320F]" />
          <span ref={labelSpanRef} />
        </span>
      </div>
    </div>
  );
}
