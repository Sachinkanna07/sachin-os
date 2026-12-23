"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export interface ViewportDeferProps {
  children: ReactNode;
  fallback: ReactNode;
  rootMargin?: string;
  minHeight?: number;
}

/**
 * Defers hydrating/mounting heavy below-the-fold client islands until near the viewport,
 * keeping SSR markup accessible via `fallback` and slashing initial mobile TBT.
 */
export function ViewportDefer({
  children,
  fallback,
  rootMargin = "380px 0px",
  minHeight,
}: ViewportDeferProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => setReady(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          setReady(true);
        }
      },
      { rootMargin, threshold: 0 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [ready, rootMargin]);

  return (
    <div
      ref={hostRef}
      style={!ready && minHeight ? { minHeight: `${minHeight}px` } : undefined}
    >
      {ready ? children : fallback}
    </div>
  );
}
