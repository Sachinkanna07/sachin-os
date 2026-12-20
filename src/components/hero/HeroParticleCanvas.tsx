"use client";

import { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  accent: boolean;
}

const PARTICLE_COUNT = 28;
const ACCENT_INDICES = new Set([2, 8, 14, 20, 25]);
const LINK_DISTANCE = 128;
const POINTER_RADIUS = 155;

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

function createParticles(width: number, height: number): Particle[] {
  const rand = seededRandom(202607);
  const particles: Particle[] = [];

  for (let i = 0; i < PARTICLE_COUNT; i += 1) {
    const accent = ACCENT_INDICES.has(i);
    const angle = rand() * Math.PI * 2;
    const speed = accent ? 0.14 + rand() * 0.12 : 0.11 + rand() * 0.15;

    particles.push({
      x: (0.04 + rand() * 0.92) * width,
      y: (0.06 + rand() * 0.88) * height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: accent ? 2.1 + rand() * 0.9 : 1.35 + rand() * 1.15,
      alpha: accent ? 0.28 : 0.14 + rand() * 0.1,
      accent,
    });
  }

  return particles;
}

export function HeroParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);

  // Strictly opt-in on desktop fine pointers without reduced-motion preference.
  // Keeps SSR markup empty and ensures mobile devices pay zero Canvas cost.
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");

    const update = () => {
      setEnabled(desktopQuery.matches && pointerQuery.matches && motionQuery.matches);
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
    let particles: Particle[] = [];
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

      if (nextWidth === width && nextHeight === height && nextDpr === dpr) return;

      const prevWidth = width;
      const prevHeight = height;
      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0 || prevWidth === 0 || prevHeight === 0) {
        particles = createParticles(width, height);
      } else {
        const sx = width / prevWidth;
        const sy = height / prevHeight;
        for (const p of particles) {
          p.x = Math.min(width - 8, Math.max(8, p.x * sx));
          p.y = Math.min(height - 8, Math.max(8, p.y * sy));
        }
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Update positions gently
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x <= 6 || p.x >= width - 6) {
          p.vx *= -1;
          p.x = Math.min(width - 6, Math.max(6, p.x));
        }
        if (p.y <= 6 || p.y >= height - 6) {
          p.vy *= -1;
          p.y = Math.min(height - 6, Math.max(6, p.y));
        }

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 1 && distSq < POINTER_RADIUS * POINTER_RADIUS) {
            const dist = Math.sqrt(distSq);
            const push = (1 - dist / POINTER_RADIUS) * 0.28;
            p.x += (dx / dist) * push;
            p.y += (dy / dist) * push;
          }
        }
      }

      // Hairline links between nearby nodes
      ctx.lineWidth = 0.85;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq >= LINK_DISTANCE * LINK_DISTANCE) continue;

          const dist = Math.sqrt(distSq);
          const falloff = 1 - dist / LINK_DISTANCE;
          const alpha = falloff * (a.accent || b.accent ? 0.1 : 0.08);
          ctx.strokeStyle =
            a.accent || b.accent
              ? `rgba(232, 74, 39, ${alpha.toFixed(3)})`
              : `rgba(20, 20, 19, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Subtle pointer-proximity hairline links
      if (pointer.active) {
        ctx.lineWidth = 0.8;
        for (const p of particles) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq >= POINTER_RADIUS * POINTER_RADIUS) continue;

          const dist = Math.sqrt(distSq);
          const falloff = 1 - dist / POINTER_RADIUS;
          const alpha = falloff * (p.accent ? 0.16 : 0.08);
          ctx.strokeStyle = p.accent
            ? `rgba(232, 74, 39, ${alpha.toFixed(3)})`
            : `rgba(20, 20, 19, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
      }

      // Draw crisp editorial nodes
      for (const p of particles) {
        if (p.accent) {
          // Delicate drafting ring around vermilion accent nodes (no heavy glow)
          ctx.strokeStyle = "rgba(232, 74, 39, 0.16)";
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius + 3.2, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = `rgba(232, 74, 39, ${p.alpha.toFixed(2)})`;
        } else {
          ctx.fillStyle = `rgba(20, 20, 19, ${p.alpha.toFixed(2)})`;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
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
