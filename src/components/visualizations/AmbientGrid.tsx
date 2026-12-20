"use client";

import { useEffect, useRef } from "react";

export function AmbientGrid() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced || !layerRef.current) return;

    let rafId = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      tx = nx * -16;
      ty = ny * -12;
    };

    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      if (layerRef.current) {
        layerRef.current.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 engineering-grid opacity-55" />
      <div className="absolute inset-0 engineering-grid-radial" />

      {/* Pointer-responsive spatial blueprint topology */}
      <div
        ref={layerRef}
        className="absolute -inset-6 will-change-transform"
      >
        <svg
          className="h-full w-full opacity-[0.22]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="sachin-workspace-mesh"
              width="280"
              height="280"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 36 52 L 164 98 L 238 36 M 164 98 L 116 218 L 36 52"
                fill="none"
                stroke="#25344d"
                strokeWidth="1"
              />
              <path
                d="M 164 98 L 244 196"
                fill="none"
                stroke="#67E8F9"
                strokeWidth="0.75"
                strokeOpacity="0.45"
                className="svg-flow-line"
              />
              <circle cx="36" cy="52" r="2" fill="#67E8F9" opacity="0.65" />
              <circle cx="164" cy="98" r="2.5" fill="#A78BFA" opacity="0.55" />
              <circle cx="238" cy="36" r="1.8" fill="#67E8F9" opacity="0.45" />
              <circle cx="116" cy="218" r="1.8" fill="#9AA9BD" opacity="0.4" />
              <circle cx="244" cy="196" r="2" fill="#4ADE80" opacity="0.45" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#sachin-workspace-mesh)" />
        </svg>
      </div>
    </div>
  );
}
