"use client";

import { useEffect, useRef } from "react";

export interface CountUpMetricProps {
  target: number;
  decimals?: number;
  padZero?: number;
  suffix?: string;
  className?: string;
}

const DURATION_MS = 750;

function formatMetricValue(
  value: number,
  decimals: number,
  padZero: number,
  suffix: string
): string {
  const safeDecimals = Math.max(0, decimals);
  const clamped = Math.max(0, value);
  const formatted =
    safeDecimals > 0 ? clamped.toFixed(safeDecimals) : String(Math.round(clamped));

  if (padZero > 0) {
    const [intPart, fracPart] = formatted.split(".");
    const paddedInt = intPart.padStart(padZero, "0");
    return `${paddedInt}${fracPart !== undefined ? `.${fracPart}` : ""}${suffix}`;
  }

  return `${formatted}${suffix}`;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function CountUpMetric({
  target,
  decimals = 0,
  padZero = 0,
  suffix = "",
  className,
}: CountUpMetricProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  const finalLabel = formatMetricValue(target, decimals, padZero, suffix);

  useEffect(() => {
    const node = spanRef.current;
    if (!node || typeof window === "undefined") return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (prefersReduced || hasAnimatedRef.current) {
      node.textContent = finalLabel;
      return;
    }

    let rafId = 0;
    let cancelled = false;

    const startAnimation = () => {
      if (hasAnimatedRef.current || cancelled) return;
      hasAnimatedRef.current = true;
      const startTime = performance.now();

      const step = (now: number) => {
        if (cancelled) return;
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / DURATION_MS);
        const eased = easeOutCubic(progress);

        if (progress >= 1) {
          node.textContent = finalLabel;
          rafId = 0;
          return;
        }

        node.textContent = formatMetricValue(target * eased, decimals, padZero, suffix);
        rafId = window.requestAnimationFrame(step);
      };

      node.textContent = formatMetricValue(0, decimals, padZero, suffix);
      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        startAnimation();
      },
      { threshold: 0.35 }
    );

    observer.observe(node);

    return () => {
      cancelled = true;
      observer.disconnect();
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      // Guarantee we never leave an intermediate or zero value on cleanup.
      node.textContent = finalLabel;
    };
  }, [target, decimals, padZero, suffix, finalLabel]);

  return (
    <span ref={spanRef} className={className ? `tabular-nums ${className}` : "tabular-nums"}>
      {finalLabel}
    </span>
  );
}
