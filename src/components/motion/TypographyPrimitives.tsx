"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { motion, useReducedMotion } from "motion/react";

const EDITORIAL_EASE_ARR = [0.22, 1, 0.36, 1] as const;
const SCRAMBLE_GLYPHS = "0123456789ABCDEF";

let gsapRegistered = false;
let gsapBundlePromise: Promise<{
  gsap: typeof import("gsap").default;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
}> | null = null;

function loadGsapScrollTrigger() {
  if (!gsapBundlePromise) {
    gsapBundlePromise = Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
    ]).then(([gsapMod, stMod]) => {
      const gsap = gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger;
      if (!gsapRegistered) {
        gsap.registerPlugin(ScrollTrigger);
        gsapRegistered = true;
      }
      return { gsap, ScrollTrigger };
    });
  }
  return gsapBundlePromise;
}

/**
 * Bidirectional GSAP + ScrollTrigger hook for scroll-triggered typography reveals.
 * Replays cleanly when scrolling down (onEnter) AND scrolling back up (onEnterBack),
 * defers initial bundle parse slightly after hydration to protect mobile TBT, and
 * leaves SSR HTML 100% readable (opacity: 1, unclipped) at all times.
 */
function useBidirectionalScrollReveal(
  enabled: boolean,
  hostRef: { current: HTMLElement | null },
  play: (gsap: typeof import("gsap").default, direction: 1 | -1) => void
) {
  const playRef = useRef(play);
  useEffect(() => {
    playRef.current = play;
  });

  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;
    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;
    let timeoutId: number | undefined;
    let idleId: number | undefined;

    const attach = () => {
      if (cancelled) return;
      void loadGsapScrollTrigger().then(({ gsap, ScrollTrigger }) => {
        if (cancelled) return;
        ctx = gsap.context(() => {
          ScrollTrigger.create({
            trigger: host,
            start: "top 90%",
            end: "bottom 10%",
            onEnter: () => playRef.current(gsap, 1),
            onEnterBack: () => playRef.current(gsap, -1),
          });
        }, host);
      });
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      idleId = win.requestIdleCallback(attach, { timeout: 350 });
    } else {
      timeoutId = win.setTimeout(attach, 220);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        win.clearTimeout(timeoutId);
      }
      ctx?.revert();
    };
  }, [enabled, hostRef]);
}

/* -------------------------------------------------------------------------- *
 * 1. SplitTextReveal — Word or capped character staggered clip-sweep (SSR visible)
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
 * Always keeps initial SSR markup visible (opacity: 1) and selectable.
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
  const prefersReduced = useReducedMotion();
  const innerRef = useRef<HTMLSpanElement>(null);

  const effectiveBy = by === "char" && text.length <= 48 ? "char" : "word";
  const stepMs = staggerMs ?? (effectiveBy === "char" ? 18 : 38);

  useBidirectionalScrollReveal(
    Boolean(!prefersReduced && trigger === "inView"),
    innerRef,
    (gsap, direction) => {
      const container = innerRef.current;
      if (!container) return;
      const items = container.querySelectorAll<HTMLElement>("[data-split-token]");
      if (items.length === 0) return;

      gsap.fromTo(
        items,
        {
          clipPath: direction > 0 ? "inset(0 0 100% 0)" : "inset(100% 0 0% 0)",
          yPercent: direction > 0 ? 70 : -55,
        },
        {
          clipPath: "inset(0 0 0% 0)",
          yPercent: 0,
          duration: durationMs / 1000,
          delay: delayMs / 1000,
          stagger: stepMs / 1000,
          ease: "power3.out",
          overwrite: "auto",
          clearProps: "clipPath,transform",
        }
      );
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
    effectiveBy === "char" ? "atelier-mount-char" : "atelier-mount-clip";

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
              className={`inline-block${!prefersReduced && isMount ? ` ${mountClass}` : ""}`}
              style={
                !prefersReduced && isMount
                  ? ({
                      "--atelier-dur": `${durationMs}ms`,
                      "--atelier-delay": `${offset}ms`,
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
 * 2. MaskedTextReveal — Editorial clip-path reveal (SSR readable, zero hide)
 * -------------------------------------------------------------------------- */
export interface MaskedTextRevealProps {
  children: ReactNode;
  as?: "div" | "span";
  trigger?: "mount" | "inView";
  durationMs?: number;
  delayMs?: number;
  yPx?: number;
  className?: string;
}

/**
 * Slides concise copy/titles cleanly through a vertical clip-path mask.
 * Uses CSS clip-path keyframes on mount and bidirectional GSAP ScrollTrigger inView.
 */
export function MaskedTextReveal({
  children,
  as = "div",
  trigger = "inView",
  durationMs = 420,
  delayMs = 0,
  yPx = 20,
  className = "",
}: MaskedTextRevealProps) {
  const prefersReduced = useReducedMotion();
  const divRef = useRef<HTMLDivElement>(null);
  const spanRef = useRef<HTMLSpanElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const innerSpanRef = useRef<HTMLSpanElement>(null);

  useBidirectionalScrollReveal(
    Boolean(!prefersReduced && trigger === "inView"),
    as === "span" ? spanRef : divRef,
    (gsap, direction) => {
      const target = as === "span" ? innerSpanRef.current : innerRef.current;
      if (!target) return;

      gsap.fromTo(
        target,
        {
          clipPath: direction > 0 ? "inset(0 0 100% 0)" : "inset(100% 0 0% 0)",
          y: direction > 0 ? yPx : -Math.round(yPx * 0.75),
        },
        {
          clipPath: "inset(0 0 0% 0)",
          y: 0,
          duration: durationMs / 1000,
          delay: delayMs / 1000,
          ease: "power3.out",
          overwrite: "auto",
          clearProps: "clipPath,transform",
        }
      );
    }
  );

  const isMount = trigger === "mount";
  const innerClass = !prefersReduced && isMount ? "atelier-mount-clip" : "";
  const innerStyle =
    !prefersReduced && isMount
      ? ({
          "--atelier-dur": `${durationMs}ms`,
          "--atelier-delay": `${delayMs}ms`,
        } as React.CSSProperties)
      : undefined;

  if (as === "span") {
    return (
      <span
        ref={spanRef}
        className={`inline-block overflow-hidden align-bottom ${className}`.trim()}
      >
        <span
          ref={innerSpanRef}
          className={`inline-block ${innerClass}`.trim()}
          style={innerStyle}
        >
          {children}
        </span>
      </span>
    );
  }

  return (
    <div ref={divRef} className={`overflow-hidden pb-1.5 -mb-1.5 ${className}`.trim()}>
      <div ref={innerRef} className={innerClass || undefined} style={innerStyle}>
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- *
 * 3. SplitLineReveal — Editorial multi-line staggered clip-path reveal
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

/**
 * Animates multi-line editorial copy sequentially inside per-line clip frames
 * (75ms default line stagger) without splitting paragraphs into character bloat.
 */
export function SplitLineReveal({
  lines,
  trigger = "mount",
  staggerMs = 75,
  durationMs = 420,
  delayMs = 0,
  className = "",
  lineClassName = "",
}: SplitLineRevealProps) {
  const prefersReduced = useReducedMotion();
  const hostRef = useRef<HTMLDivElement>(null);

  useBidirectionalScrollReveal(
    Boolean(!prefersReduced && trigger === "inView"),
    hostRef,
    (gsap, direction) => {
      const host = hostRef.current;
      if (!host) return;
      const lineEls = host.querySelectorAll<HTMLElement>("[data-split-line]");
      if (lineEls.length === 0) return;

      gsap.fromTo(
        lineEls,
        {
          clipPath: direction > 0 ? "inset(0 0 100% 0)" : "inset(100% 0 0% 0)",
          y: direction > 0 ? 18 : -14,
        },
        {
          clipPath: "inset(0 0 0% 0)",
          y: 0,
          duration: durationMs / 1000,
          delay: delayMs / 1000,
          stagger: staggerMs / 1000,
          ease: "power3.out",
          overwrite: "auto",
          clearProps: "clipPath,transform",
        }
      );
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
            className={!prefersReduced && isMount ? "atelier-mount-clip" : undefined}
            style={
              !prefersReduced && isMount
                ? ({
                    "--atelier-dur": `${durationMs}ms`,
                    "--atelier-delay": `${delayMs + idx * staggerMs}ms`,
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
 * 4. KineticHeadline — Mixed serif/grotesk character & word headline sequence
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
 * Multi-line editorial headline sequencer supporting alternating word-by-word
 * grotesk statements and character-by-character italic serif sweeps inside clip masks.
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
  const prefersReduced = useReducedMotion();
  const hostRef = useRef<HTMLHeadingElement | null>(null);

  useBidirectionalScrollReveal(
    Boolean(!prefersReduced && trigger === "inView"),
    hostRef,
    (gsap, direction) => {
      const host = hostRef.current;
      if (!host) return;
      const units = host.querySelectorAll<HTMLElement>("[data-headline-unit]");
      if (units.length === 0) return;

      gsap.fromTo(
        units,
        {
          clipPath: direction > 0 ? "inset(0 0 100% 0)" : "inset(100% 0 0% 0)",
          yPercent: direction > 0 ? 70 : -55,
        },
        {
          clipPath: "inset(0 0 0% 0)",
          yPercent: 0,
          duration: 0.42,
          stagger: 0.032,
          ease: "power3.out",
          overwrite: "auto",
          clearProps: "clipPath,transform",
        }
      );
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
                ? "atelier-mount-char"
                : "atelier-mount-clip"
              : "";

          return (
            <span
              key={`u-${uIdx}`}
              className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom"
            >
              <span
                data-headline-unit="true"
                className={`inline-block${animClass ? ` ${animClass}` : ""}`}
                style={
                  !prefersReduced && isMount
                    ? ({
                        "--atelier-dur": useChars ? "400ms" : "420ms",
                        "--atelier-delay": `${delayMs}ms`,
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
 * 5. TextScramble — Ref-driven monospace glyph decoder (0 React RAF renders)
 * -------------------------------------------------------------------------- */
export interface TextScrambleProps {
  text: string;
  trigger?: "mount" | "hover" | "change";
  durationMs?: number;
  className?: string;
}

/**
 * Decodes characters cleanly from restrained engineering hex glyphs into final text
 * inside a direct DOM text ref (zero per-frame React state re-renders, zero CLS).
 */
export function TextScramble({
  text,
  trigger = "mount",
  durationMs = 220,
  className = "",
}: TextScrambleProps) {
  const prefersReduced = useReducedMotion();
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
      if (now - lastDraw < 38 && now - start < durationMs) {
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

/**
 * Transitions +0.02em optical tracking & supported weight shift cleanly on hover/active state.
 * Pairs with loaded Space Grotesk (500/700) and JetBrains Mono (400/600).
 */
export function VariableText({
  children,
  active = false,
  weightShift = false,
  className = "",
}: VariableTextProps) {
  return (
    <span
      data-active={active ? "true" : "false"}
      className={`atelier-variable-text${weightShift ? " atelier-variable-weight" : ""} inline-block ${className}`.trim()}
    >
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- *
 * 7. TextHoverLink — Hairline editorial underline with restrained motion
 * -------------------------------------------------------------------------- */
export interface TextHoverLinkProps {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
  onClick?: () => void;
}

/**
 * Minimal editorial link with crisp left-to-right vermilion underline sweep (180ms).
 */
export function TextHoverLink({
  href,
  children,
  external = false,
  className = "",
  onClick,
}: TextHoverLinkProps) {
  const classes =
    `atelier-underline-link group inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27] ${className}`.trim();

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

/**
 * Transitions changing dynamic labels smoothly without waiting for an exit phase,
 * guaranteeing text never disappears when users switch tabs or cube faces rapidly.
 */
export function TextMorph({ text, className = "" }: TextMorphProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.span
      key={text}
      initial={prefersReduced ? false : { opacity: 0.55, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReduced ? 0 : 0.2, ease: EDITORIAL_EASE_ARR }}
      className={`inline-block ${className}`.trim()}
    >
      {text}
    </motion.span>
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
  showRule?: boolean;
  as?: "h1" | "h2" | "h3";
}

/**
 * Bidirectional scroll-triggered editorial section header: draws the vermilion
 * hairline (scaleX 0 -> 1) and unveils the heading through a clip mask when
 * scrolling down into view AND when scrolling back up into view.
 */
export function SectionHeadingReveal({
  eyebrow,
  title,
  subtitle,
  headingId,
  eyebrowClassName = "text-[#A82E12]",
  titleClassName = "mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#141413] sm:text-4xl",
  showRule = false,
  as = "h2",
}: SectionHeadingRevealProps) {
  const prefersReduced = useReducedMotion();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const ruleRef = useRef<HTMLSpanElement | null>(null);
  const titleWrapRef = useRef<HTMLDivElement | null>(null);

  useBidirectionalScrollReveal(
    Boolean(!prefersReduced),
    hostRef,
    (gsap, direction) => {
      if (ruleRef.current) {
        gsap.fromTo(
          ruleRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.36,
            ease: "power3.out",
            overwrite: "auto",
          }
        );
      }
      if (titleWrapRef.current) {
        gsap.fromTo(
          titleWrapRef.current,
          {
            clipPath: direction > 0 ? "inset(0 0 100% 0)" : "inset(100% 0 0% 0)",
            y: direction > 0 ? 18 : -14,
          },
          {
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            duration: 0.44,
            ease: "power3.out",
            overwrite: "auto",
            clearProps: "clipPath,transform",
          }
        );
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
            className="inline-block h-[1.5px] w-6 origin-left bg-[#E84A27]"
          />
        )}
        <p
          className={`font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${eyebrowClassName}`.trim()}
        >
          {eyebrow}
        </p>
      </div>

      <div className="overflow-hidden pb-1.5 -mb-1.5">
        <div ref={titleWrapRef}>
          <TitleTag id={headingId} className={titleClassName}>
            {title}
          </TitleTag>
        </div>
      </div>

      {subtitle && (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5E5C57]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
