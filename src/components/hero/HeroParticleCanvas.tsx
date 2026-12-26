"use client";

import { useEffect, useRef, useState } from "react";

interface FieldNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  kind: "slate" | "cobalt" | "persimmon";
}

const NODE_COUNT = 30;
const COBALT_INDICES = new Set([1, 5, 9, 13, 17, 21, 26]);
const PERSIMMON_INDICES = new Set([3, 14, 24]);
const LINK_DISTANCE = 136;
const POINTER_RADIUS = 165;

function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createFieldNodes(width: number, height: number): FieldNode[] {
  const rand = seededRandom(202612);
  const nodes: FieldNode[] = [];

  for (let i = 0; i < NODE_COUNT; i += 1) {
    const kind: FieldNode["kind"] = PERSIMMON_INDICES.has(i)
      ? "persimmon"
      : COBALT_INDICES.has(i)
        ? "cobalt"
        : "slate";
    const angle = rand() * Math.PI * 2;
    const speed =
      kind === "cobalt"
        ? 0.14 + rand() * 0.12
        : kind === "persimmon"
          ? 0.12 + rand() * 0.1
          : 0.09 + rand() * 0.13;

    nodes.push({
      x: (0.04 + rand() * 0.92) * width,
      y: (0.06 + rand() * 0.88) * height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius:
        kind === "persimmon"
          ? 2.2 + rand() * 0.7
          : kind === "cobalt"
            ? 2.0 + rand() * 0.8
            : 1.3 + rand() * 1.0,
      alpha:
        kind === "persimmon"
          ? 0.34
          : kind === "cobalt"
            ? 0.32
            : 0.16 + rand() * 0.1,
      kind,
    });
  }

  return nodes;
}

/**
 * Interactive Swiss drafting-field Canvas 2D backdrop.
 * Opt-in only on desktop fine pointers when prefers-reduced-motion is not active.
 * Pauses automatically when scrolled out of view or tab-hidden, and cleans up all listeners/RAF.
 */
export function HeroParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: no-preference)"
    );

    const update = () => {
      setEnabled(
        desktopQuery.matches && pointerQuery.matches && motionQuery.matches
      );
    };

    update();
    desktopQuery.addEventListener("change", update);
    pointerQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);

    return () => {
      desktopQuery.removeEventListener("change", update);
      pointerQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const host = canvas.parentElement ?? canvas;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: FieldNode[] = [];
    let rafId = 0;
    let inViewport = true;
    let docVisible = document.visibilityState !== "hidden";

    const pointer = {
      x: 0,
      y: 0,
      active: false,
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.round(rect.width));
      const nextHeight = Math.max(1, Math.round(rect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

      if (nextWidth === width && nextHeight === height && nextDpr === dpr) {
        return;
      }

      const prevWidth = width;
      const prevHeight = height;
      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (nodes.length === 0 || prevWidth === 0 || prevHeight === 0) {
        nodes = createFieldNodes(width, height);
      } else {
        const sx = width / prevWidth;
        const sy = height / prevHeight;
        for (const n of nodes) {
          n.x = Math.min(width - 8, Math.max(8, n.x * sx));
          n.y = Math.min(height - 8, Math.max(8, n.y * sy));
        }
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;

        if (n.x <= 8 || n.x >= width - 8) {
          n.vx *= -1;
          n.x = Math.min(width - 8, Math.max(8, n.x));
        }
        if (n.y <= 8 || n.y >= height - 8) {
          n.vy *= -1;
          n.y = Math.min(height - 8, Math.max(8, n.y));
        }

        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 1 && distSq < POINTER_RADIUS * POINTER_RADIUS) {
            const dist = Math.sqrt(distSq);
            const push = (1 - dist / POINTER_RADIUS) * 0.24;
            n.x += (dx / dist) * push;
            n.y += (dy / dist) * push;
          }
        }
      }

      // Topological hairline links between nearby nodes
      ctx.lineWidth = 0.85;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq >= LINK_DISTANCE * LINK_DISTANCE) continue;

          const dist = Math.sqrt(distSq);
          const falloff = 1 - dist / LINK_DISTANCE;
          const isCobalt = a.kind === "cobalt" || b.kind === "cobalt";
          const isPersimmon =
            a.kind === "persimmon" || b.kind === "persimmon";

          const alpha = falloff * (isCobalt ? 0.14 : isPersimmon ? 0.11 : 0.08);
          ctx.strokeStyle = isCobalt
            ? `rgba(0, 71, 255, ${alpha.toFixed(3)})`
            : isPersimmon
              ? `rgba(200, 50, 15, ${alpha.toFixed(3)})`
              : `rgba(15, 20, 28, ${alpha.toFixed(3)})`;

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Pointer-proximity blueprint telemetry rays
      if (pointer.active) {
        ctx.lineWidth = 0.8;
        for (const n of nodes) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq >= POINTER_RADIUS * POINTER_RADIUS) continue;

          const dist = Math.sqrt(distSq);
          const falloff = 1 - dist / POINTER_RADIUS;
          const alpha = falloff * (n.kind === "cobalt" ? 0.2 : 0.1);
          ctx.strokeStyle =
            n.kind === "persimmon"
              ? `rgba(200, 50, 15, ${alpha.toFixed(3)})`
              : `rgba(0, 71, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(n.x, n.y);
          ctx.stroke();
        }
      }

      // Precision Swiss nodes & subtle drafting crosshairs
      for (const n of nodes) {
        if (n.kind === "cobalt") {
          ctx.strokeStyle = "rgba(0, 71, 255, 0.22)";
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius + 3.4, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = `rgba(0, 71, 255, ${n.alpha.toFixed(2)})`;
        } else if (n.kind === "persimmon") {
          ctx.strokeStyle = "rgba(200, 50, 15, 0.24)";
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(n.x - 5, n.y);
          ctx.lineTo(n.x + 5, n.y);
          ctx.moveTo(n.x, n.y - 5);
          ctx.lineTo(n.x, n.y + 5);
          ctx.stroke();
          ctx.fillStyle = `rgba(200, 50, 15, ${n.alpha.toFixed(2)})`;
        } else {
          ctx.fillStyle = `rgba(15, 20, 28, ${n.alpha.toFixed(2)})`;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      rafId = 0;
      if (!inViewport || !docVisible) return;
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!inViewport || !docVisible || rafId !== 0) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!inViewport || !docVisible) {
        pointer.active = false;
        return;
      }
      const rect = canvas.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (!inside) {
        pointer.active = false;
        return;
      }

      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibilityChange = () => {
      docVisible = document.visibilityState !== "hidden";
      if (docVisible && inViewport) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const onResize = () => {
      resize();
      if (inViewport && docVisible && rafId === 0) {
        drawFrame();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        inViewport = Boolean(entry?.isIntersecting);
        if (inViewport && docVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 }
    );

    resize();
    drawFrame();
    observer.observe(host);
    startLoop();

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stopLoop();
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
