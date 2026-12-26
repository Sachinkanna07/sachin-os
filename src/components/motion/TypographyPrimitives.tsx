"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useSafeReducedMotion } from "@/components/motion/MotionPrimitives";

const SWISS_EASE_CSS = "cubic-bezier(0.22, 1, 0.36, 1)";
const SCRAMBLE_GLYPHS = "0123456789ABCDEF";

/**
 * Bidirectional IntersectionObserver + Web Animations API hook for below-the-fold typography reveals.
 * Replays cleanly when scrolling down (direction = 1) AND scrolling back up (direction = -1),
 * avoids parsing/loading GSAP on mobile & interior routes, and leaves SSR HTML 100% visible
 * (opacity: 1, clip-path: none) at all times.
 */
function useBidirectionalScrollReveal(
  enabled: boolean,
  hostRef: { current: HTMLElement | null },
  play: (direction: 1 | -1) => void
) {
  const playRef = useRef(play);
  useEffect(() => {
    playRef.current = play;
  });

  useEffect(() => {
    if (
      !enabled ||
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }
    const host = hostRef.current;
    if (!host) return;

    let wasIntersecting = false;
    let firstObservation = true;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !wasIntersecting) {
            wasIntersecting = true;
            if (firstObservation && entry.boundingClientRect.top < window.innerHeight * 0.7) {
              firstObservation = false;
              continue;
            }
            firstObservation = false;
            const viewportMid =
              (entry.rootBounds?.height ?? window.innerHeight) * 0.5;
            const direction: 1 | -1 =
              entry.boundingClientRect.top < viewportMid ? -1 : 1;
            playRef.current(direction);
          } else if (!entry.isIntersecting) {
            wasIntersecting = false;
            firstObservation = false;
          }
        }
      },
      { rootMargin: "-8% 0px -8% 0px", threshold: 0.02 }
    );

    observer.observe(host);
    return () => observer.disconnect();
  }, [enabled, hostRef]);
}

function animateTransformWaapi(
  el: HTMLElement,
  fromTransform: string,
  durationMs: number,
  delayMs = 0
) {
  if (typeof el.animate !== "function") return;
  try {
    el.getAnimations().forEach((anim) => anim.cancel());
    el.animate(
      [{ transform: fromTransform }, { transform: "translate3d(0, 0, 0)" }],
      {
        duration: Math.max(120, durationMs),
        delay: Math.max(0, delayMs),
        easing: SWISS_EASE_CSS,
        fill: "backwards",
      }
    );
  } catch {
    // Ignore WAAPI unsupported edge cases cleanly
  }
}

/* -------------------------------------------------------------------------- *
 * 1. SplitTextReveal — Word or capped character staggered settle (SSR visible)
 * -------------------------------------------------------------------------- */
export interface SplitTextRevealProps {
  text: string;
  by?: "word" | "char";
  staggerMs?: number;
  durationMs?: number;
  delayMs?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  trigger?: "mount" | "inView";
  className?: string;
}

/**
 * Staggers concise headings/identities word-by-word or char-by-char cleanly.
 * Automatically caps char splitting at <= 48 characters to avoid DOM bloat.
 * Audit #08: Initial SSR markup is 100% visible (opacity: 1, clip-path: none).
 */
export function SplitTextReveal({
  text,
  by = "word",
  staggerMs,
  durationMs = 400,
  delayMs = 0,
  as = "span",
  trigger = "inView",
  className = "",
}: SplitTextRevealProps) {
  const prefersReduced = useSafeReducedMotion();
  const innerRef = useRef<HTMLSpanElement>(null);

  const effectiveBy = by === "char" && text.length <= 48 ? "char" : "word";
  const stepMs = staggerMs ?? (effectiveBy === "char" ? 18 : 42);

  useBidirectionalScrollReveal(
    Boolean(!prefersReduced && trigger === "inView"),
    innerRef,
    (direction) => {
      const container = innerRef.current;
      if (!container) return;
      const items = container.querySelectorAll<HTMLElement>("[data-split-token]");
      if (items.length === 0) return;
      const fromY = direction > 0 ? "24%" : "-18%";
      items.forEach((item, idx) => {
        animateTransformWaapi(
          item,
          `translate3d(0, ${fromY}, 0)`,
          durationMs,
          delayMs + idx * stepMs
        );
      });
    }
  );

  const tokens =
    effectiveBy === "char"
      ? Array.from(text)
      : text.split(/(\s+)/).filter((part) => part.length > 0);

  let nonSpaceIdx = 0;
  const Tag = as;
  const isMount = trigger === "mount";
  const mountClass =
    effectiveBy === "char" ? "swiss-mount-char" : "swiss-mount-clip";

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <span ref={innerRef} aria-hidden="true" className="inline">
        {tokens.map((token, i) => {
          const isSpace = /^\s+$/.test(token);
          if (isSpace) {
            return <span key={`sp-${i}`}>{token}</span>;
          }
          const idx = nonSpaceIdx++;
          const offset = delayMs + idx * stepMs;
          return (
            <span
              key={`tk-${i}`}
              data-split-token="true"
              className={`inline-block${
                !prefersReduced && isMount ? ` ${mountClass}` : ""
              }`}
              style={
                !prefersReduced && isMount
                  ? ({
                      "--swiss-dur": `${durationMs}ms`,
                      "--swiss-delay": `${offset}ms`,
                    } as React.CSSProperties)
                  : undefined
              }
            >
              {token}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}

/* -------------------------------------------------------------------------- *
 * 2. MaskedTextReveal — Editorial settle reveal (SSR visible, zero hide)
 * -------------------------------------------------------------------------- */
export interface MaskedTextRevealProps {
  children: ReactNode;
  as?: "div" | "span";
  trigger?: "mount" | "inView";
  durationMs?: number;
  delayMs?: number;
  yPx?: number;
  panelColor?:
    | "cobalt"
    | "persimmon"
    | "graphite"
    | "vermilion"
    | "lime"
    | "ink";
  className?: string;
}

const PANEL_WIPE_COLORS = {
  cobalt: "bg-[#0047FF]",
  persimmon: "bg-[#C8320F]",
  graphite: "bg-[#0F141C]",
  vermilion: "bg-[#C8320F]",
  lime: "bg-[#0047FF]",
  ink: "bg-[#0F141C]",
} as const;

/**
 * Slides concise copy/titles cleanly inside a buffered reveal frame with an optional
 * sweeping Cobalt/Persimmon/Graphite panel overlay.
 * Audit #08: Initial SSR HTML + CSS paint keeps content at opacity: 1 and clip-path: none.
 */
export function MaskedTextReveal({
  children,
  as = "div",
  trigger = "inView",
  durationMs = 420,
  delayMs = 0,
  yPx = 16,
  panelColor,
  className = "",
}: MaskedTextRevealProps) {
  const prefersReduced = useSafeReducedMotion();
  const divRef = useRef<HTMLDivElement>(null);
  const spanRef = useRef<HTMLSpanElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const innerSpanRef = useRef<HTMLSpanElement>(null);
  const wipePanelRef = useRef<HTMLSpanElement>(null);

  useBidirectionalScrollReveal(
    Boolean(!prefersReduced && trigger === "inView"),
    as === "span" ? spanRef : divRef,
    (direction) => {
      const target = as === "span" ? innerSpanRef.current : innerRef.current;
      if (!target) return;

      if (panelColor && wipePanelRef.current && typeof wipePanelRef.current.animate === "function") {
        const panel = wipePanelRef.current;
        const originIn = direction > 0 ? "left center" : "right center";
        const originOut = direction > 0 ? "right center" : "left center";
        panel.getAnimations().forEach((anim) => anim.cancel());
        panel.animate(
          [
            { transform: "scaleX(0)", transformOrigin: originIn, offset: 0 },
            { transform: "scaleX(1)", transformOrigin: originIn, offset: 0.42 },
            { transform: "scaleX(1)", transformOrigin: originOut, offset: 0.58 },
            { transform: "scaleX(0)", transformOrigin: originOut, offset: 1 },
          ],
          { duration: 400, easing: SWISS_EASE_CSS }
        );
      }

      const fromY = direction > 0 ? yPx : -Math.round(yPx * 0.75);
      animateTransformWaapi(target, `translate3d(0, ${fromY}px, 0)`, durationMs, delayMs);
    }
  );

  const isMount = trigger === "mount";
  const innerClass = !prefersReduced && isMount ? "swiss-mount-clip" : "";
  const innerStyle =
    !prefersReduced && isMount
      ? ({
          "--swiss-dur": `${durationMs}ms`,
          "--swiss-delay": `${delayMs}ms`,
        } as React.CSSProperties)
      : undefined;

  const panelWipeEl = panelColor ? (
    <span
      ref={wipePanelRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-10 origin-left scale-x-0 motion-reduce:hidden ${PANEL_WIPE_COLORS[panelColor]}`}
      style={
        !prefersReduced && isMount
          ? {
              animation: `swiss-panel-wipe ${Math.max(380, durationMs + 40)}ms var(--ease-editorial) ${delayMs}ms both`,
            }
          : undefined
      }
    />
  ) : null;

  if (as === "span") {
    return (
      <span
        ref={spanRef}
        className={`relative inline-block overflow-hidden swiss-italic-buffer align-bottom ${className}`.trim()}
      >
        <span
          ref={innerSpanRef}
          className={`inline-block ${innerClass}`.trim()}
          style={innerStyle}
        >
          {children}
        </span>
        {panelWipeEl}
      </span>
    );
  }

  return (
    <div
      ref={divRef}
      className={`relative overflow-hidden pb-1.5 -mb-1.5 ${className}`.trim()}
    >
      <div ref={innerRef} className={innerClass || undefined} style={innerStyle}>
        {children}
      </div>
      {panelWipeEl}
    </div>
  );
}

/* -------------------------------------------------------------------------- *
 * 3. SplitLineReveal — Editorial multi-line staggered settle (SSR visible)
 * -------------------------------------------------------------------------- */
export interface SplitLineRevealProps {
  lines: readonly ReactNode[];
  trigger?: "mount" | "inView";
  staggerMs?: number;
  durationMs?: number;
  delayMs?: number;
  className?: string;
  lineClassName?: string;
}

export function SplitLineReveal({
  lines,
  trigger = "mount",
  staggerMs = 60,
  durationMs = 400,
  delayMs = 0,
  className = "",
  lineClassName = "",
}: SplitLineRevealProps) {
  const prefersReduced = useSafeReducedMotion();
  const hostRef = useRef<HTMLDivElement>(null);

  useBidirectionalScrollReveal(
    Boolean(!prefersReduced && trigger === "inView"),
    hostRef,
    (direction) => {
      const host = hostRef.current;
      if (!host) return;
      const lineEls = host.querySelectorAll<HTMLElement>("[data-split-line]");
      if (lineEls.length === 0) return;
      const fromY = direction > 0 ? 14 : -10;
      lineEls.forEach((lineEl, idx) => {
        animateTransformWaapi(
          lineEl,
          `translate3d(0, ${fromY}px, 0)`,
          durationMs,
          delayMs + idx * staggerMs
        );
      });
    }
  );

  const isMount = trigger === "mount";

  return (
    <div ref={hostRef} className={className}>
      {lines.map((line, idx) => (
        <div
          key={idx}
          className={`overflow-hidden pb-1 -mb-1 ${lineClassName}`.trim()}
        >
          <div
            data-split-line="true"
            className={!prefersReduced && isMount ? "swiss-mount-clip" : undefined}
            style={
              !prefersReduced && isMount
                ? ({
                    "--swiss-dur": `${durationMs}ms`,
                    "--swiss-delay": `${delayMs + idx * staggerMs}ms`,
                  } as React.CSSProperties)
                : undefined
            }
          >
            {line}
          </div>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- *
 * 4. KineticHeadline — Mixed Bricolage Grotesque & Newsreader Italic headline
 * -------------------------------------------------------------------------- */
export interface HeadlineSegment {
  text: string;
  by?: "word" | "char";
  className?: string;
  lineBreak?: boolean;
  afterSlot?: ReactNode;
}

export interface KineticHeadlineProps {
  segments: readonly HeadlineSegment[];
  ariaLabel: string;
  as?: "h1" | "h2";
  trigger?: "mount" | "inView";
  wordStaggerMs?: number;
  charStaggerMs?: number;
  className?: string;
}

function prepareHeadlineSegments(
  segments: readonly HeadlineSegment[],
  charStaggerMs: number,
  wordStaggerMs: number
) {
  let runningDelayMs = 0;
  const result = [];
  for (let sIdx = 0; sIdx < segments.length; sIdx++) {
    const seg = segments[sIdx];
    const useChars = seg.by === "char" && seg.text.length <= 42;
    const unitParts = useChars
      ? Array.from(seg.text)
      : seg.text.split(/(\s+)/).filter(Boolean);
    const items = [];
    for (let i = 0; i < unitParts.length; i++) {
      const part = unitParts[i];
      const isSpace = /^\s+$/.test(part);
      if (isSpace) {
        items.push({ part, isSpace: true as const, delayMs: 0 });
      } else {
        items.push({ part, isSpace: false as const, delayMs: runningDelayMs });
        runningDelayMs += useChars ? charStaggerMs : wordStaggerMs;
      }
    }
    result.push({ seg, sIdx, useChars, items });
  }
  return result;
}

/**
 * Multi-line Kinetic Swiss display headline supporting Bricolage Grotesque + Newsreader Italic.
 * Includes italic ascender mask buffers (DESIGN_SYSTEM.md §4.2) and zero pre-hydration hiding (Audit #08).
 */
export function KineticHeadline({
  segments,
  ariaLabel,
  as = "h1",
  trigger = "mount",
  wordStaggerMs = 42,
  charStaggerMs = 18,
  className = "",
}: KineticHeadlineProps) {
  const prefersReduced = useSafeReducedMotion();
  const hostRef = useRef<HTMLHeadingElement | null>(null);

  useBidirectionalScrollReveal(
    Boolean(!prefersReduced && trigger === "inView"),
    hostRef,
    (direction) => {
      const host = hostRef.current;
      if (!host) return;
      const units = host.querySelectorAll<HTMLElement>("[data-headline-unit]");
      if (units.length === 0) return;
      const fromY = direction > 0 ? "22%" : "-16%";
      units.forEach((unit, idx) => {
        animateTransformWaapi(unit, `translate3d(0, ${fromY}, 0)`, 420, idx * 32);
      });
    }
  );

  const Tag = as;
  const isMount = trigger === "mount";
  const preparedSegments = prepareHeadlineSegments(
    segments,
    charStaggerMs,
    wordStaggerMs
  );

  return (
    <Tag ref={hostRef} aria-label={ariaLabel} className={className}>
      {preparedSegments.map(({ seg, sIdx, useChars, items }) => {
        const unitsEl = items.map(({ part, isSpace, delayMs }, uIdx) => {
          if (isSpace) {
            return <span key={`wsp-${uIdx}`}>{part}</span>;
          }
          const animClass =
            !prefersReduced && isMount
              ? useChars
                ? "swiss-mount-char"
                : "swiss-mount-clip"
              : "";

          return (
            <span
              key={`u-${uIdx}`}
              className="inline-block overflow-hidden px-[0.08em] -mx-[0.08em] pb-[0.06em] -mb-[0.06em] align-bottom"
            >
              <span
                data-headline-unit="true"
                className={`inline-block${animClass ? ` ${animClass}` : ""}`}
                style={
                  !prefersReduced && isMount
                    ? ({
                        "--swiss-dur": useChars ? "360ms" : "420ms",
                        "--swiss-delay": `${delayMs}ms`,
                      } as React.CSSProperties)
                    : undefined
                }
              >
                {part}
              </span>
            </span>
          );
        });

        return (
          <span
            key={`${sIdx}-${seg.text}`}
            aria-hidden="true"
            className={`${seg.lineBreak ? "block pb-[0.06em]" : "inline"} ${
              seg.className ?? ""
            }`.trim()}
          >
            {seg.afterSlot ? (
              <span className="relative inline-block">
                {unitsEl}
                {seg.afterSlot}
              </span>
            ) : (
              unitsEl
            )}
            {!seg.lineBreak && sIdx < preparedSegments.length - 1 ? " " : null}
          </span>
        );
      })}
    </Tag>
  );
}

/* -------------------------------------------------------------------------- *
 * 5. TextScramble — Ref-driven monospace hex decoder (0 React RAF renders)
 * -------------------------------------------------------------------------- */
export interface TextScrambleProps {
  text: string;
  trigger?: "mount" | "hover" | "change";
  durationMs?: number;
  className?: string;
}

export function TextScramble({
  text,
  trigger = "mount",
  durationMs = 200,
  className = "",
}: TextScrambleProps) {
  const prefersReduced = useSafeReducedMotion();
  const displayRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number>(0);

  const runScramble = useCallback(() => {
    const el = displayRef.current;
    if (!el || typeof window === "undefined") return;
    if (
      prefersReduced ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.textContent = text;
      return;
    }

    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }

    const chars = Array.from(text);
    const start = performance.now();
    let lastDraw = 0;

    const frame = (now: number) => {
      if (now - lastDraw < 34 && now - start < durationMs) {
        rafRef.current = window.requestAnimationFrame(frame);
        return;
      }
      lastDraw = now;
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / Math.max(120, durationMs));
      const lockedCount = Math.floor(progress * chars.length);

      let next = "";
      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        if (
          ch === " " ||
          ch === "/" ||
          ch === "·" ||
          i < lockedCount ||
          progress >= 1
        ) {
          next += ch;
        } else {
          next +=
            SCRAMBLE_GLYPHS[
              (i + Math.floor(elapsed / 30)) % SCRAMBLE_GLYPHS.length
            ];
        }
      }
      el.textContent = next;

      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(frame);
      } else {
        el.textContent = text;
        rafRef.current = 0;
      }
    };

    rafRef.current = window.requestAnimationFrame(frame);
  }, [text, durationMs, prefersReduced]);

  useEffect(() => {
    if (trigger === "mount" || trigger === "change") {
      if (
        trigger === "mount" &&
        typeof window !== "undefined" &&
        !window.matchMedia("(hover: hover) and (pointer: fine)").matches
      ) {
        return;
      }
      runScramble();
    }
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [trigger, runScramble]);

  return (
    <span
      className={`inline-block ${className}`.trim()}
      onPointerEnter={
        trigger === "hover"
          ? (e) => {
              if (e.pointerType === "mouse") runScramble();
            }
          : undefined
      }
    >
      <span className="sr-only">{text}</span>
      <span ref={displayRef} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}

/* -------------------------------------------------------------------------- *
 * 6. VariableText — Optical weight & +0.02em tracking emphasis
 * -------------------------------------------------------------------------- */
export interface VariableTextProps {
  children: ReactNode;
  active?: boolean;
  weightShift?: boolean;
  className?: string;
}

export function VariableText({
  children,
  active = false,
  weightShift = false,
  className = "",
}: VariableTextProps) {
  return (
    <span
      data-active={active ? "true" : "false"}
      className={`swiss-variable-text${
        weightShift ? " swiss-variable-weight" : ""
      } inline-block ${className}`.trim()}
    >
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- *
 * 7. TextHoverLink — Hairline Cobalt underline with restrained motion
 * -------------------------------------------------------------------------- */
export interface TextHoverLinkProps {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
  onClick?: () => void;
}

export function TextHoverLink({
  href,
  children,
  external = false,
  className = "",
  onClick,
}: TextHoverLinkProps) {
  const classes =
    `swiss-underline-link group inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF] ${className}`.trim();

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={classes}>
      {children}
    </Link>
  );
}

/* -------------------------------------------------------------------------- *
 * 8. TextMorph — Crisp key-change label morph without AnimatePresence blanking
 * -------------------------------------------------------------------------- */
export interface TextMorphProps {
  text: string;
  className?: string;
}

export function TextMorph({ text, className = "" }: TextMorphProps) {
  const prefersReduced = useSafeReducedMotion();
  const spanRef = useRef<HTMLSpanElement>(null);
  const prevTextRef = useRef(text);

  useEffect(() => {
    if (prevTextRef.current === text) return;
    prevTextRef.current = text;
    const el = spanRef.current;
    if (!el || prefersReduced || typeof el.animate !== "function") return;
    el.getAnimations().forEach((anim) => anim.cancel());
    el.animate(
      [
        { opacity: 0.72, transform: "translate3d(0, 4px, 0)" },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ],
      { duration: 180, easing: SWISS_EASE_CSS }
    );
  }, [text, prefersReduced]);

  return (
    <span ref={spanRef} className={`inline-block ${className}`.trim()}>
      {text}
    </span>
  );
}

/* -------------------------------------------------------------------------- *
 * 9. SectionHeadingReveal — Bidirectional GSAP ScrollTrigger section header
 * -------------------------------------------------------------------------- */
export interface SectionHeadingRevealProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  headingId?: string;
  eyebrowClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  showRule?: boolean;
  as?: "h1" | "h2" | "h3";
}

/**
 * Bidirectional scroll-triggered Swiss section header: draws the Cobalt hairline
 * (scaleX 0 -> 1 over 460ms) and settles the heading smoothly without hiding SSR HTML.
 */
export function SectionHeadingReveal({
  eyebrow,
  title,
  subtitle,
  headingId,
  eyebrowClassName = "text-[#0035C5]",
  titleClassName = "mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#0F141C] sm:text-4xl",
  subtitleClassName = "mt-2 max-w-2xl text-sm leading-relaxed text-[#46505E]",
  showRule = false,
  as = "h2",
}: SectionHeadingRevealProps) {
  const prefersReduced = useSafeReducedMotion();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const ruleRef = useRef<HTMLSpanElement | null>(null);
  const titleWrapRef = useRef<HTMLDivElement | null>(null);

  useBidirectionalScrollReveal(
    Boolean(!prefersReduced),
    hostRef,
    (direction) => {
      if (ruleRef.current && typeof ruleRef.current.animate === "function") {
        ruleRef.current.getAnimations().forEach((anim) => anim.cancel());
        ruleRef.current.animate(
          [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
          { duration: 460, easing: SWISS_EASE_CSS }
        );
      }
      if (titleWrapRef.current) {
        const fromY = direction > 0 ? 12 : -10;
        animateTransformWaapi(titleWrapRef.current, `translate3d(0, ${fromY}px, 0)`, 420, 0);
      }
    }
  );

  const TitleTag = as;

  return (
    <div ref={hostRef} className="min-w-0">
      <div className="flex items-center gap-2.5">
        {showRule && (
          <span
            ref={ruleRef}
            aria-hidden="true"
            className="inline-block h-[1.5px] w-6 origin-left bg-[#0047FF]"
          />
        )}
        <p
          className={`font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${eyebrowClassName}`.trim()}
        >
          {eyebrow}
        </p>
      </div>

      <div className="overflow-hidden swiss-italic-buffer pb-1 -mb-1">
        <div ref={titleWrapRef}>
          <TitleTag id={headingId} className={titleClassName}>
            {title}
          </TitleTag>
        </div>
      </div>

      {subtitle && <p className={subtitleClassName}>{subtitle}</p>}
    </div>
  );
}

/* -------------------------------------------------------------------------- *
 * 10. ScrollDirectionTicker — Kinetic engineering band with directional skew
 * -------------------------------------------------------------------------- */
export function ScrollDirectionTicker({
  items,
  className = "",
}: {
  items: readonly string[];
  className?: string;
}) {
  const prefersReduced = useSafeReducedMotion();
  const [scrollDir, setScrollDir] = useState<"down" | "up" | "idle">("idle");

  useEffect(() => {
    if (prefersReduced || typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let lastY = window.scrollY;
    let idleTimer = 0;

    const onScroll = () => {
      const nextY = window.scrollY;
      if (nextY > lastY + 2) {
        setScrollDir("down");
      } else if (nextY < lastY - 2) {
        setScrollDir("up");
      }
      lastY = nextY;
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setScrollDir("idle"), 160);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(idleTimer);
    };
  }, [prefersReduced]);

  return (
    <div
      id="discipline-ticker"
      data-scroll-dir={prefersReduced ? "idle" : scrollDir}
      className={`overflow-hidden border-y border-[#273142] bg-[#0F141C] py-2.5 text-[#F3F5F8] ${className}`.trim()}
    >
      <div className="sr-only">{items.join(" · ")}</div>
      <div aria-hidden="true" className="swiss-ticker-track">
        {[0, 1].map((dupIdx) => (
          <div
            key={dupIdx}
            className="flex shrink-0 items-center gap-6 pr-6 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]"
          >
            {items.map((label, idx) => (
              <span
                key={`${dupIdx}-${idx}`}
                className="swiss-ticker-item inline-flex items-center gap-6 whitespace-nowrap"
              >
                <span className={idx % 2 === 0 ? "text-[#F3F5F8]" : "text-[#7AA2FF]"}>
                  {label}
                </span>
                <span className="h-1.5 w-1.5 rotate-45 bg-[#C8320F]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
