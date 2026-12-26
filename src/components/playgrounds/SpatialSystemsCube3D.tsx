"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { PortfolioProject } from "@/data/projects";

interface CubeFaceConfig {
  id: string;
  systemIdx: number | null;
  faceTransform: string;
  focusRotX: number;
  focusRotY: number;
}

const CUBE_FACES: readonly CubeFaceConfig[] = [
  {
    id: "front",
    systemIdx: 0,
    faceTransform: "rotateY(0deg) translateZ(var(--cube-depth))",
    focusRotX: -8,
    focusRotY: 14,
  },
  {
    id: "right",
    systemIdx: 1,
    faceTransform: "rotateY(90deg) translateZ(var(--cube-depth))",
    focusRotX: -8,
    focusRotY: -82,
  },
  {
    id: "back",
    systemIdx: 2,
    faceTransform: "rotateY(180deg) translateZ(var(--cube-depth))",
    focusRotX: -8,
    focusRotY: -172,
  },
  {
    id: "left",
    systemIdx: 3,
    faceTransform: "rotateY(-90deg) translateZ(var(--cube-depth))",
    focusRotX: -8,
    focusRotY: 98,
  },
  {
    id: "top",
    systemIdx: 4,
    faceTransform: "rotateX(90deg) translateZ(var(--cube-depth))",
    focusRotX: -82,
    focusRotY: 16,
  },
  {
    id: "bottom",
    systemIdx: null,
    faceTransform: "rotateX(-90deg) translateZ(var(--cube-depth))",
    focusRotX: 78,
    focusRotY: 16,
  },
];

export interface SpatialSystemsCube3DProps {
  nodes: Array<{
    project: PortfolioProject;
    meta: { shortLabel: string; scopeTag: string };
  }>;
  activeIndex: number;
  isOrbitPaused: boolean;
  prefersReduced: boolean;
  resetSignal: number;
  onSelect: (idx: number) => void;
}

/**
 * Pure CSS 3D transform-style: preserve-3d spatial architecture cube.
 * Uses GPU-composited rotateX/rotateY transforms with zero WebGL/Three.js bundle overhead,
 * full IntersectionObserver/visibility pause, reduced-motion static fallback, and listener cleanup.
 */
export function SpatialSystemsCube3D({
  nodes,
  activeIndex,
  isOrbitPaused,
  prefersReduced,
  resetSignal,
  onSelect,
}: SpatialSystemsCube3DProps) {
  const instructionsId = useId();
  const cubeRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const transitionLockUntilRef = useRef<number>(0);
  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    baseRotX: number;
    baseRotY: number;
  }>({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    baseRotX: -14,
    baseRotY: 22,
  });

  const anglesRef = useRef<{ rotX: number; rotY: number }>({
    rotX: CUBE_FACES[0]?.focusRotX ?? -12,
    rotY: CUBE_FACES[0]?.focusRotY ?? 18,
  });
  const [dragging, setDragging] = useState(false);

  const applyRotation = useCallback(
    (rotX: number, rotY: number, smooth: boolean) => {
      const cube = cubeRef.current;
      if (!cube) return;
      if (smooth && !prefersReduced) {
        transitionLockUntilRef.current = performance.now() + 520;
        cube.style.transition =
          "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)";
      } else {
        transitionLockUntilRef.current = 0;
        cube.style.transition = "none";
      }
      cube.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    },
    [prefersReduced]
  );

  // Align face toward selected flagship system whenever activeIndex changes
  useEffect(() => {
    const face = CUBE_FACES[activeIndex] ?? CUBE_FACES[0];
    if (!face) return;
    anglesRef.current = { rotX: face.focusRotX, rotY: face.focusRotY };
    applyRotation(face.focusRotX, face.focusRotY, true);
  }, [activeIndex, applyRotation]);

  // Reset to clean isometric showcase angle
  useEffect(() => {
    if (resetSignal === 0) return;
    anglesRef.current = { rotX: -16, rotY: 26 };
    applyRotation(-16, 26, true);
  }, [resetSignal, applyRotation]);

  // Guarantee drag release even if pointer is released outside stage after starting on a <button> face
  useEffect(() => {
    if (!dragging) return;
    const endWindowDrag = () => {
      if (!dragRef.current.active) return;
      dragRef.current.active = false;
      setDragging(false);
    };
    window.addEventListener("pointerup", endWindowDrag);
    window.addEventListener("pointercancel", endWindowDrag);
    window.addEventListener("blur", endWindowDrag);
    return () => {
      window.removeEventListener("pointerup", endWindowDrag);
      window.removeEventListener("pointercancel", endWindowDrag);
      window.removeEventListener("blur", endWindowDrag);
    };
  }, [dragging]);

  // Gentle idle auto-orbit halted cleanly on pause, drag, hidden tab, off-screen, or reduced motion
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || isOrbitPaused || prefersReduced || dragging) return;

    let rafId = 0;
    let visible = false;

    const tick = () => {
      if (!visible || document.visibilityState === "hidden") {
        rafId = 0;
        return;
      }
      if (performance.now() >= transitionLockUntilRef.current) {
        anglesRef.current.rotY = (anglesRef.current.rotY + 0.16) % 360;
        applyRotation(anglesRef.current.rotX, anglesRef.current.rotY, false);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (rafId === 0) rafId = window.requestAnimationFrame(tick);
    };
    const stop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVis = () => {
      if (document.visibilityState === "hidden") stop();
      else if (visible) start();
    };
    document.addEventListener("visibilitychange", onVis);

    if (typeof IntersectionObserver !== "undefined") {
      const io = new IntersectionObserver(
        (entries) => {
          visible = Boolean(entries[0]?.isIntersecting);
          if (visible) start();
          else stop();
        },
        { threshold: 0.12 }
      );
      io.observe(stage);
      return () => {
        stop();
        io.disconnect();
        document.removeEventListener("visibilitychange", onVis);
      };
    }

    visible = true;
    start();
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [isOrbitPaused, prefersReduced, dragging, applyRotation]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      baseRotX: anglesRef.current.rotX,
      baseRotY: anglesRef.current.rotY,
    };
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.hypot(dx, dy) > 4) {
      dragRef.current.moved = true;
    }
    const nextRotY = dragRef.current.baseRotY + dx * 0.45;
    const nextRotX = Math.max(
      -85,
      Math.min(85, dragRef.current.baseRotX - dy * 0.45)
    );
    anglesRef.current = { rotX: nextRotX, rotY: nextRotY };
    applyRotation(nextRotX, nextRotY, false);
  };

  const handlePointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      anglesRef.current.rotY -= 24;
      applyRotation(anglesRef.current.rotX, anglesRef.current.rotY, true);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      anglesRef.current.rotY += 24;
      applyRotation(anglesRef.current.rotX, anglesRef.current.rotY, true);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      anglesRef.current.rotX = Math.min(85, anglesRef.current.rotX + 20);
      applyRotation(anglesRef.current.rotX, anglesRef.current.rotY, true);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      anglesRef.current.rotX = Math.max(-85, anglesRef.current.rotX - 20);
      applyRotation(anglesRef.current.rotX, anglesRef.current.rotY, true);
    }
  };

  const activeNode = nodes[activeIndex] ?? nodes[0];

  return (
    <div
      ref={stageRef}
      tabIndex={0}
      role="region"
      aria-describedby={instructionsId}
      aria-label={`Interactive CSS 3D spatial architecture cube. Active face: ${activeNode?.project.index} ${activeNode?.project.name}.`}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative flex h-[320px] w-full touch-none select-none items-center justify-center overflow-hidden bg-[#0F141C] px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7AA2FF] sm:h-[360px] ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
      style={
        {
          perspective: "980px",
          "--cube-depth": "clamp(92px, 23vw, 122px)",
        } as React.CSSProperties
      }
    >
      <p id={instructionsId} className="sr-only">
        Use ArrowLeft, ArrowRight, ArrowUp, and ArrowDown keys or pointer drag
        to rotate the 3D cube. Press Tab to focus individual system faces and
        Enter or Space to select a flagship architecture.
      </p>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#273142]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-6 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7AA2FF]"
      >
        CSS-3D // PRESERVE-3D CUBE
      </div>

      {/* Preserve-3D Six-Face Cube */}
      <div
        ref={cubeRef}
        className="relative"
        style={{
          width: "calc(var(--cube-depth) * 2)",
          height: "calc(var(--cube-depth) * 2)",
          transformStyle: "preserve-3d",
          transform: `rotateX(${CUBE_FACES[0].focusRotX}deg) rotateY(${CUBE_FACES[0].focusRotY}deg)`,
        }}
      >
        {CUBE_FACES.map((face) => {
          const node =
            face.systemIdx !== null ? nodes[face.systemIdx] : null;
          const isSelected =
            face.systemIdx !== null && face.systemIdx === activeIndex;

          return (
            <div
              key={face.id}
              style={{
                transform: face.faceTransform,
                backfaceVisibility: "hidden",
              }}
              className={`absolute inset-0 flex flex-col justify-between border p-3.5 transition-colors sm:p-4 ${
                isSelected
                  ? "border-[#7AA2FF] bg-[#0047FF]/25 shadow-[inset_0_0_0_1px_rgba(122,162,255,0.45)]"
                  : "border-[#273142] bg-[#161D28]/95 hover:border-[#7AA2FF]"
              }`}
            >
              {node ? (
                <button
                  type="button"
                  onFocus={() => {
                    anglesRef.current = {
                      rotX: face.focusRotX,
                      rotY: face.focusRotY,
                    };
                    applyRotation(face.focusRotX, face.focusRotY, true);
                  }}
                  onClick={() => {
                    if (!dragRef.current.moved && face.systemIdx !== null) {
                      onSelect(face.systemIdx);
                    }
                  }}
                  aria-pressed={isSelected}
                  className="flex h-full w-full flex-col justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7AA2FF]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${
                        isSelected ? "text-[#7AA2FF]" : "text-[#FF7A59]"
                      }`}
                    >
                      SYS {node.project.index}
                    </span>
                    <span className="rounded border border-[#273142] bg-[#0F141C] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#F3F5F8]">
                      {node.project.slug === "kish"
                        ? "DEMO"
                        : node.project.statusKind}
                    </span>
                  </div>

                  <div>
                    <div className="font-display text-base font-bold leading-tight text-[#F3F5F8] sm:text-lg">
                      {node.meta.shortLabel}
                    </div>
                    <p className="mt-1 line-clamp-2 font-mono text-[10px] leading-snug text-[#B3BDCC]">
                      {node.meta.scopeTag}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#273142] pt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#B3BDCC]">
                    <span>{node.project.stack.slice(0, 2).join(" · ")}</span>
                    <span className={isSelected ? "text-[#7AA2FF]" : ""}>
                      {isSelected ? "ACTIVE" : "SELECT"}
                    </span>
                  </div>
                </button>
              ) : (
                <div className="flex h-full flex-col justify-between">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF7A59]">
                    SACHIN.OS // 00
                  </span>
                  <div>
                    <div className="font-display text-sm font-bold text-[#F3F5F8]">
                      5-System Topology
                    </div>
                    <p className="mt-1 font-mono text-[10px] text-[#B3BDCC]">
                      Use Arrow keys, drag, or choose nodes 01–05 below.
                    </p>
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#7AA2FF]">
                    ZERO-WEBGL CSS 3D
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#B3BDCC]">
        Drag or Arrow Keys · Click Face
      </div>
    </div>
  );
}
