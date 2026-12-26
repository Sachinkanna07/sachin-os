"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Box,
  ExternalLink,
  FlaskConical,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { flagshipProjects, type PortfolioProject } from "@/data/projects";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { SpatialSystemsCube3D } from "@/components/playgrounds/SpatialSystemsCube3D";
import { useSafeReducedMotion } from "@/components/motion/MotionPrimitives";
import {
  TextMorph,
  TextScramble,
  VariableText,
} from "@/components/motion/TypographyPrimitives";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface ProjectedNode {
  index: number;
  slug: string;
  sx: number;
  sy: number;
  z: number;
  scale: number;
  radius: number;
}

interface SpatialMeta {
  role: string;
  shortLabel: string;
  scopeTag: string;
  position: Vec3;
  focusYaw: number;
  focusPitch: number;
}

const SPATIAL_META: Record<string, SpatialMeta> = {
  "giggle-gallery": {
    role: "Full-Stack Art Marketplace & Idempotent Payment Guard",
    shortLabel: "Giggle Gallery",
    scopeTag: "Live MVP · Test-mode payments",
    position: { x: 0, y: -1.04, z: 0.14 },
    focusYaw: -0.18,
    focusPitch: -0.44,
  },
  contextos: {
    role: "Local-First AI Memory, Hybrid RRF & STDIO MCP Runtime",
    shortLabel: "ContextOS",
    scopeTag: "Local single-machine daemon",
    position: { x: -1.04, y: -0.1, z: 0.56 },
    focusYaw: 0.88,
    focusPitch: 0.08,
  },
  kish: {
    role: "Bilingual EN / தமிழ் Agricultural Procurement Flow",
    shortLabel: "KISH",
    scopeTag: "Simulated client-side UI demo",
    position: { x: 1.04, y: -0.08, z: 0.44 },
    focusYaw: -0.96,
    focusPitch: 0.08,
  },
  civora: {
    role: "Native Android Campus App & Firebase RBAC Workflows",
    shortLabel: "Civora",
    scopeTag: "Emulator prototype (KPRIET)",
    position: { x: 0.06, y: -0.12, z: -1.04 },
    focusYaw: 3.04,
    focusPitch: 0.08,
  },
  agentshield: {
    role: "Deterministic AI Agent Security Gateway & Audit Proxy",
    shortLabel: "AgentShield",
    scopeTag: "Prototype · mock tool execution",
    position: { x: 0, y: 1.04, z: -0.1 },
    focusYaw: 0.24,
    focusPitch: 0.48,
  },
};

const POLYHEDRON_EDGES: ReadonlyArray<readonly [number, number]> = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 2],
  [2, 3],
  [3, 1],
  [4, 1],
  [4, 2],
  [4, 3],
];

const DEFAULT_YAW = 0.34;
const DEFAULT_PITCH = 0.14;
const AUTO_YAW_SPEED = 0.0028;

function rotatePoint(p: Vec3, yaw: number, pitch: number): Vec3 {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);

  const x1 = p.x * cy - p.z * sy;
  const z1 = p.x * sy + p.z * cy;
  const y2 = p.y * cp - z1 * sp;
  const z2 = p.y * sp + z1 * cp;

  return { x: x1, y: y2, z: z2 };
}

function projectPoint(
  p: Vec3,
  cx: number,
  cy: number,
  fov: number,
  unitScale: number
) {
  const cameraDist = 3.9;
  const depth = Math.max(0.6, cameraDist - p.z);
  const scale = fov / depth;
  return {
    sx: cx + p.x * scale * unitScale,
    sy: cy + p.y * scale * unitScale,
    z: p.z,
    scale: scale / (fov / cameraDist),
  };
}

function normalizeAngleDelta(target: number, current: number): number {
  let diff = (target - current) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

export interface SpatialSystemsCanvasProps {
  /** When true, Lab links use #hash anchors directly on /systems. */
  useHashAnchors?: boolean;
}

export function SpatialSystemsCanvas({
  useHashAnchors = true,
}: SpatialSystemsCanvasProps) {
  const canvasInstructionsId = useId();
  const nodes = useMemo(
    () =>
      flagshipProjects.map((project, idx) => {
        const meta = SPATIAL_META[project.slug] ?? {
          role: project.category,
          shortLabel: project.name,
          scopeTag: project.statusLabel,
          position: {
            x: Math.cos((idx / 5) * Math.PI * 2),
            y: idx % 2 === 0 ? -0.4 : 0.4,
            z: Math.sin((idx / 5) * Math.PI * 2),
          },
          focusYaw: 0,
          focusPitch: 0.12,
        };
        return { project, meta };
      }),
    []
  );

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"cube" | "polyhedron">("cube");
  const [cubeResetSignal, setCubeResetSignal] = useState<number>(0);
  // Audit #06: Always initialize paused=false so SSR & initial hydration match 100%
  const prefersReduced = useSafeReducedMotion();
  const [paused, setPaused] = useState<boolean>(false);
  const [isDraggingUI, setIsDraggingUI] = useState<boolean>(false);
  const [hoverIndexUI, setHoverIndexUI] = useState<number | null>(null);
  const isOrbitPaused = paused || prefersReduced;

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeIndexRef = useRef<number>(0);
  const hoverIndexRef = useRef<number | null>(null);
  const pausedRef = useRef<boolean>(false);
  const reducedRef = useRef<boolean>(false);
  const visibleRef = useRef<boolean>(false);
  const draggingRef = useRef<boolean>(false);
  const dragMovedRef = useRef<boolean>(false);
  const dragStartRef = useRef({ x: 0, y: 0, lastX: 0, lastY: 0 });
  const yawRef = useRef<number>(DEFAULT_YAW);
  const pitchRef = useRef<number>(DEFAULT_PITCH);
  const velYawRef = useRef<number>(0);
  const velPitchRef = useRef<number>(0);
  const targetAnglesRef = useRef<{ yaw: number; pitch: number } | null>(null);
  const pulsePhaseRef = useRef<number>(0);
  const projectedRef = useRef<ProjectedNode[]>([]);
  const sizeRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 600,
    height: 410,
    dpr: 1,
  });
  const rafRef = useRef<number>(0);

  const drawScene = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height, dpr } = sizeRef.current;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // Deep Slate Graphite drafting surface
    ctx.fillStyle = "#0F141C";
    ctx.fillRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.5;
    const unitScale = Math.min(width, height) * 0.34;
    const fov = 3.85;
    const yaw = yawRef.current;
    const pitch = pitchRef.current;
    const activeIdx = activeIndexRef.current;
    const hoverIdx = hoverIndexRef.current;

    // Subtle polar blueprint grid circles
    ctx.save();
    ctx.strokeStyle = "rgba(122, 162, 255, 0.14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, unitScale * 1.18, 0, Math.PI * 2);
    ctx.stroke();

    ctx.setLineDash([3, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, unitScale * 0.78, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Faint crosshair axes
    ctx.strokeStyle = "rgba(243, 245, 248, 0.08)";
    ctx.beginPath();
    ctx.moveTo(cx - unitScale * 1.32, cy);
    ctx.lineTo(cx + unitScale * 1.32, cy);
    ctx.moveTo(cx, cy - unitScale * 1.24);
    ctx.lineTo(cx, cy + unitScale * 1.24);
    ctx.stroke();
    ctx.restore();

    // Projected 3D equatorial ring
    const ringSteps = 48;
    ctx.save();
    ctx.strokeStyle = "rgba(179, 189, 204, 0.16)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i <= ringSteps; i++) {
      const a = (i / ringSteps) * Math.PI * 2;
      const rPt = rotatePoint(
        { x: Math.cos(a) * 1.09, y: -0.1, z: Math.sin(a) * 1.09 },
        yaw,
        pitch
      );
      const pPt = projectPoint(rPt, cx, cy, fov, unitScale);
      if (i === 0) ctx.moveTo(pPt.sx, pPt.sy);
      else ctx.lineTo(pPt.sx, pPt.sy);
    }
    ctx.stroke();
    ctx.restore();

    // Y origin axis spine
    const axisTop = projectPoint(
      rotatePoint({ x: 0, y: -1.16, z: 0 }, yaw, pitch),
      cx,
      cy,
      fov,
      unitScale
    );
    const axisBot = projectPoint(
      rotatePoint({ x: 0, y: 1.16, z: 0 }, yaw, pitch),
      cx,
      cy,
      fov,
      unitScale
    );
    ctx.save();
    ctx.strokeStyle = "rgba(243, 245, 248, 0.12)";
    ctx.setLineDash([2, 4]);
    ctx.beginPath();
    ctx.moveTo(axisTop.sx, axisTop.sy);
    ctx.lineTo(axisBot.sx, axisBot.sy);
    ctx.stroke();
    ctx.restore();

    // Project all 5 system nodes
    const projected: ProjectedNode[] = nodes.map((entry, idx) => {
      const rot = rotatePoint(entry.meta.position, yaw, pitch);
      const pt = projectPoint(rot, cx, cy, fov, unitScale);
      const isActive = idx === activeIdx;
      const isHovered = idx === hoverIdx;
      const baseR = isActive ? 22 : isHovered ? 19 : 16;
      const radius = Math.max(12, Math.min(26, baseR * pt.scale));
      return {
        index: idx,
        slug: entry.project.slug,
        sx: pt.sx,
        sy: pt.sy,
        z: pt.z,
        scale: pt.scale,
        radius,
      };
    });
    projectedRef.current = projected;

    const origin = projectPoint(
      rotatePoint({ x: 0, y: 0, z: 0 }, yaw, pitch),
      cx,
      cy,
      fov,
      unitScale
    );

    ctx.save();
    ctx.strokeStyle = "rgba(122, 162, 255, 0.48)";
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    const activeNode = projected[activeIdx];
    if (activeNode) {
      ctx.beginPath();
      ctx.moveTo(origin.sx, origin.sy);
      ctx.lineTo(activeNode.sx, activeNode.sy);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.fillStyle = "rgba(243, 245, 248, 0.4)";
    ctx.beginPath();
    ctx.arc(origin.sx, origin.sy, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Depth-sort polyhedron edges back-to-front
    const sortedEdges = POLYHEDRON_EDGES.map(([a, b]) => {
      const na = projected[a];
      const nb = projected[b];
      const avgZ = (na.z + nb.z) * 0.5;
      const touchesActive = a === activeIdx || b === activeIdx;
      return { a, b, na, nb, avgZ, touchesActive };
    }).sort((e1, e2) => e1.avgZ - e2.avgZ);

    for (const edge of sortedEdges) {
      const depthAlpha =
        0.26 + Math.max(0, Math.min(1, (edge.avgZ + 1.1) / 2.2)) * 0.42;
      ctx.save();
      ctx.strokeStyle = edge.touchesActive
        ? `rgba(122, 162, 255, ${Math.min(0.95, depthAlpha + 0.36).toFixed(3)})`
        : `rgba(70, 80, 94, ${(depthAlpha * 0.85).toFixed(3)})`;
      ctx.lineWidth = edge.touchesActive ? 1.95 : 1.1;
      ctx.beginPath();
      ctx.moveTo(edge.na.sx, edge.na.sy);
      ctx.lineTo(edge.nb.sx, edge.nb.sy);
      ctx.stroke();

      if (edge.touchesActive && !reducedRef.current) {
        const start = edge.a === activeIdx ? edge.na : edge.nb;
        const end = edge.a === activeIdx ? edge.nb : edge.na;
        const t = (pulsePhaseRef.current + edge.a * 0.19 + edge.b * 0.11) % 1;
        const px = start.sx + (end.sx - start.sx) * t;
        const py = start.sy + (end.sy - start.sy) * t;
        ctx.fillStyle = "#FF7A59";
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Depth-sort nodes back-to-front
    const sortedNodes = [...projected].sort((n1, n2) => n1.z - n2.z);

    for (const node of sortedNodes) {
      const entry = nodes[node.index];
      const isActive = node.index === activeIdx;
      const isHovered = node.index === hoverIdx;
      const depthNorm = Math.max(0, Math.min(1, (node.z + 1.2) / 2.4));
      const alpha = isActive ? 1 : 0.65 + depthNorm * 0.35;

      ctx.save();
      ctx.globalAlpha = alpha;

      if (isActive) {
        const pulse = reducedRef.current
          ? 0
          : Math.sin(pulsePhaseRef.current * Math.PI * 2) * 2.5;
        ctx.strokeStyle = "rgba(122, 162, 255, 0.65)";
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, node.radius + 7 + pulse, 0, Math.PI * 2);
        ctx.stroke();

        const tick = node.radius + 11;
        ctx.strokeStyle = "#7AA2FF";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(node.sx - tick - 3, node.sy);
        ctx.lineTo(node.sx - tick + 3, node.sy);
        ctx.moveTo(node.sx + tick - 3, node.sy);
        ctx.lineTo(node.sx + tick + 3, node.sy);
        ctx.moveTo(node.sx, node.sy - tick - 3);
        ctx.lineTo(node.sx, node.sy - tick + 3);
        ctx.moveTo(node.sx, node.sy + tick - 3);
        ctx.lineTo(node.sx, node.sy + tick + 3);
        ctx.stroke();
      } else if (isHovered) {
        ctx.strokeStyle = "rgba(255, 122, 89, 0.78)";
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, node.radius + 5, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = isActive
        ? "#0047FF"
        : isHovered
          ? "#273142"
          : "#161D28";
      ctx.strokeStyle = isActive
        ? "#F3F5F8"
        : isHovered
          ? "#FF7A59"
          : "#7AA2FF";
      ctx.lineWidth = isActive ? 1.9 : 1.3;
      ctx.beginPath();
      ctx.arc(node.sx, node.sy, node.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#FFFFFF";
      ctx.font = `700 ${Math.round(Math.max(10, node.radius * 0.56))}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(entry.project.index, node.sx, node.sy + 0.5);

      const labelText = entry.meta.shortLabel.toUpperCase();
      ctx.font = `${isActive ? "700" : "500"} 10px "JetBrains Mono", ui-monospace, monospace`;
      const textWidth = ctx.measureText(labelText).width;
      const pillW = textWidth + 12;
      const pillH = 18;
      const offsetY =
        node.sy < cy - unitScale * 0.55
          ? -(node.radius + 17)
          : node.radius + 17;
      const pillX = Math.max(8, Math.min(width - pillW - 8, node.sx - pillW / 2));
      const pillY = Math.max(
        8,
        Math.min(height - pillH - 8, node.sy + offsetY - pillH / 2)
      );

      ctx.fillStyle = isActive ? "#0047FF" : "rgba(15, 20, 28, 0.9)";
      ctx.strokeStyle = isActive ? "#7AA2FF" : "#273142";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(pillX, pillY, pillW, pillH, 3);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#F3F5F8";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(labelText, pillX + pillW / 2, pillY + pillH / 2 + 0.5);

      ctx.restore();
    }

    // Minimal corner HUD orientation telemetry
    ctx.save();
    ctx.fillStyle = "rgba(179, 189, 204, 0.85)";
    ctx.font = '500 9.5px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    const yawDeg = Math.round(((yaw * 180) / Math.PI) % 360);
    const pitchDeg = Math.round((pitch * 180) / Math.PI);
    ctx.fillText(
      `YAW ${yawDeg >= 0 ? yawDeg : yawDeg + 360}° · PITCH ${pitchDeg}°`,
      14,
      12
    );
    ctx.restore();
  }, [nodes]);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== 0) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const startLoop = useCallback(() => {
    if (rafRef.current !== 0) return;

    const tick = () => {
      rafRef.current = 0;
      if (document.visibilityState === "hidden" || !visibleRef.current) {
        return;
      }

      let keepAnimating = false;

      if (draggingRef.current) {
        keepAnimating = true;
      } else if (targetAnglesRef.current) {
        const dy = normalizeAngleDelta(
          targetAnglesRef.current.yaw,
          yawRef.current
        );
        const dp = targetAnglesRef.current.pitch - pitchRef.current;
        if (Math.abs(dy) < 0.008 && Math.abs(dp) < 0.008) {
          yawRef.current = targetAnglesRef.current.yaw;
          pitchRef.current = targetAnglesRef.current.pitch;
          targetAnglesRef.current = null;
        } else {
          yawRef.current += dy * 0.12;
          pitchRef.current += dp * 0.12;
          keepAnimating = true;
        }
      } else {
        if (
          Math.abs(velYawRef.current) > 0.0002 ||
          Math.abs(velPitchRef.current) > 0.0002
        ) {
          yawRef.current += velYawRef.current;
          pitchRef.current = Math.max(
            -1.05,
            Math.min(1.05, pitchRef.current + velPitchRef.current)
          );
          velYawRef.current *= 0.92;
          velPitchRef.current *= 0.92;
          keepAnimating = true;
        }

        if (!pausedRef.current && !reducedRef.current) {
          yawRef.current += AUTO_YAW_SPEED;
          keepAnimating = true;
        }
      }

      if (!reducedRef.current && !pausedRef.current) {
        pulsePhaseRef.current = (pulsePhaseRef.current + 0.0055) % 1;
        keepAnimating = true;
      }

      drawScene();

      if (keepAnimating) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [drawScene]);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
    drawScene();
  }, [activeIndex, drawScene]);

  useEffect(() => {
    pausedRef.current = isOrbitPaused;
    if (isOrbitPaused) {
      stopLoop();
      drawScene();
    } else if (visibleRef.current) {
      startLoop();
    }
  }, [isOrbitPaused, drawScene, startLoop, stopLoop]);

  useEffect(() => {
    reducedRef.current = prefersReduced;
    if (prefersReduced) {
      stopLoop();
      targetAnglesRef.current = null;
      velYawRef.current = 0;
      velPitchRef.current = 0;
      drawScene();
    } else if (visibleRef.current && !pausedRef.current) {
      startLoop();
    }
  }, [prefersReduced, stopLoop, startLoop, drawScene]);

  useEffect(() => {
    if (viewMode !== "polyhedron") {
      stopLoop();
      return;
    }
    const stageEl = stageRef.current;
    const canvas = canvasRef.current;
    if (!stageEl || !canvas) return;

    const resize = () => {
      const rect = stageEl.getBoundingClientRect();
      const width = Math.max(280, Math.floor(rect.width));
      const height = Math.max(320, Math.min(430, Math.floor(width * 0.68)));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      sizeRef.current = { width, height, dpr };
      drawScene();
    };

    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(stageEl);

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              visibleRef.current = Boolean(entry?.isIntersecting);
              if (
                visibleRef.current &&
                !pausedRef.current &&
                !reducedRef.current
              ) {
                startLoop();
              } else if (!visibleRef.current) {
                stopLoop();
              }
            },
            { threshold: 0.12 }
          )
        : null;

    if (io) {
      io.observe(stageEl);
    } else {
      visibleRef.current = true;
      if (!reducedRef.current && !pausedRef.current) {
        startLoop();
      }
    }

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        stopLoop();
      } else if (
        visibleRef.current &&
        !pausedRef.current &&
        !reducedRef.current
      ) {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stopLoop();
      ro.disconnect();
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [drawScene, startLoop, stopLoop, viewMode]);

  const selectNode = useCallback(
    (idx: number) => {
      setActiveIndex(idx);
      activeIndexRef.current = idx;
      const meta = nodes[idx]?.meta;
      if (!meta) return;

      velYawRef.current = 0;
      velPitchRef.current = 0;
      if (reducedRef.current) {
        yawRef.current = meta.focusYaw;
        pitchRef.current = meta.focusPitch;
        targetAnglesRef.current = null;
        drawScene();
      } else {
        targetAnglesRef.current = { yaw: meta.focusYaw, pitch: meta.focusPitch };
        startLoop();
      }
    },
    [nodes, drawScene, startLoop]
  );

  const resetView = useCallback(() => {
    velYawRef.current = 0;
    velPitchRef.current = 0;
    if (reducedRef.current) {
      yawRef.current = DEFAULT_YAW;
      pitchRef.current = DEFAULT_PITCH;
      targetAnglesRef.current = null;
      drawScene();
    } else {
      targetAnglesRef.current = { yaw: DEFAULT_YAW, pitch: DEFAULT_PITCH };
      startLoop();
    }
  }, [drawScene, startLoop]);

  const findHitNode = (clientX: number, clientY: number): number | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const byFront = [...projectedRef.current].sort((a, b) => b.z - a.z);
    for (const node of byFront) {
      const dx = x - node.sx;
      const dy = y - node.sy;
      const hitRadius = Math.max(26, node.radius + 10);
      if (dx * dx + dy * dy <= hitRadius * hitRadius) {
        return node.index;
      }
    }
    return null;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    draggingRef.current = true;
    dragMovedRef.current = false;
    targetAnglesRef.current = null;
    velYawRef.current = 0;
    velPitchRef.current = 0;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
    };
    setIsDraggingUI(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (draggingRef.current) {
      const totalDx = e.clientX - dragStartRef.current.x;
      const totalDy = e.clientY - dragStartRef.current.y;
      if (Math.hypot(totalDx, totalDy) > 5) {
        dragMovedRef.current = true;
      }
      const dx = e.clientX - dragStartRef.current.lastX;
      const dy = e.clientY - dragStartRef.current.lastY;
      dragStartRef.current.lastX = e.clientX;
      dragStartRef.current.lastY = e.clientY;

      const deltaYaw = dx * 0.0085;
      const deltaPitch = dy * 0.0075;
      yawRef.current += deltaYaw;
      pitchRef.current = Math.max(
        -1.05,
        Math.min(1.05, pitchRef.current + deltaPitch)
      );
      velYawRef.current = deltaYaw * 0.7;
      velPitchRef.current = deltaPitch * 0.7;
      drawScene();
      return;
    }

    const hit = findHitNode(e.clientX, e.clientY);
    if (hit !== hoverIndexRef.current) {
      hoverIndexRef.current = hit;
      setHoverIndexUI(hit);
      drawScene();
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDraggingUI(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (!dragMovedRef.current) {
      const hit = findHitNode(e.clientX, e.clientY);
      if (hit !== null) {
        selectNode(hit);
      }
    } else if (!reducedRef.current) {
      startLoop();
    }
  };

  const onPointerLeave = () => {
    if (!draggingRef.current && hoverIndexRef.current !== null) {
      hoverIndexRef.current = null;
      setHoverIndexUI(null);
      drawScene();
    }
  };

  const activeEntry = nodes[activeIndex] ?? nodes[0];
  const activeProject: PortfolioProject = activeEntry.project;
  const activeMeta = activeEntry.meta;
  const labHref = activeProject.labAnchor
    ? useHashAnchors
      ? activeProject.labAnchor.replace(/^\/systems/, "")
      : activeProject.labAnchor
    : "#contextos-lab";

  return (
    <section
      aria-labelledby="spatial-systems-heading"
      className="swiss-surface-paper p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#CBD2DF] pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0035C5]">
            <Box className="h-4 w-4" aria-hidden="true" />
            <span>SPATIAL TOPOLOGY // ZERO-WEBGL CSS 3D &amp; CANVAS 2D</span>
          </div>
          <h2
            id="spatial-systems-heading"
            className="mt-1.5 font-display text-2xl font-bold text-[#0F141C]"
          >
            Interactive 3D Systems{" "}
            <span className="font-serif font-normal italic swiss-italic-buffer">
              Topology
            </span>
          </h2>
          <p className="mt-1 max-w-2xl text-xs text-[#46505E]">
            Interactive CSS 3D spatial cube and Canvas 2D polyhedron mapping all
            five flagship builds. Drag or use Arrow keys to orbit, click any
            face or node below to inspect role, stack, and honest scope.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded border border-[#CBD2DF] bg-[#E8ECF2] p-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
            <button
              type="button"
              aria-pressed={viewMode === "cube"}
              onClick={() => setViewMode("cube")}
              className={`min-h-[38px] rounded px-3 py-1.5 transition-colors ${
                viewMode === "cube"
                  ? "bg-[#0F141C] text-[#F3F5F8]"
                  : "text-[#46505E] hover:text-[#0F141C]"
              }`}
            >
              CSS 3D Cube
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "polyhedron"}
              onClick={() => setViewMode("polyhedron")}
              className={`min-h-[38px] rounded px-3 py-1.5 transition-colors ${
                viewMode === "polyhedron"
                  ? "bg-[#0F141C] text-[#F3F5F8]"
                  : "text-[#46505E] hover:text-[#0F141C]"
              }`}
            >
              Polyhedron
            </button>
          </div>

          <button
            type="button"
            aria-pressed={isOrbitPaused}
            onClick={() => setPaused((p) => !p)}
            disabled={prefersReduced}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#0F141C] bg-[#F3F5F8] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0F141C] transition-colors hover:bg-[#0F141C] hover:text-[#F3F5F8] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isOrbitPaused ? (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              {prefersReduced
                ? "Pause Orbit (ON)"
                : isOrbitPaused
                  ? "Resume Orbit"
                  : "Pause Orbit"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (viewMode === "cube") setCubeResetSignal((n) => n + 1);
              else resetView();
            }}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#CBD2DF] bg-[#FFFFFF] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#46505E] transition-colors hover:border-[#0F141C] hover:text-[#0F141C]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>

          {prefersReduced && (
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#46505E]">
              Reduced-motion active · static fallback
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        {/* Left: Deep Slate Graphite Spatial Stage */}
        <div className="min-w-0 lg:col-span-7">
          <div className="overflow-hidden rounded border border-[#273142] bg-[#0F141C]">
            {viewMode === "cube" ? (
              <SpatialSystemsCube3D
                nodes={nodes}
                activeIndex={activeIndex}
                isOrbitPaused={isOrbitPaused}
                prefersReduced={prefersReduced}
                resetSignal={cubeResetSignal}
                onSelect={selectNode}
              />
            ) : (
              <div ref={stageRef} className="relative w-full">
                <p id={canvasInstructionsId} className="sr-only">
                  Use Arrow keys or pointer drag to rotate the 3D polyhedron.
                  Use the numbered buttons below to select a flagship node.
                </p>
                <canvas
                  ref={canvasRef}
                  tabIndex={0}
                  role="img"
                  aria-describedby={canvasInstructionsId}
                  aria-label={`Interactive 3D polyhedron mapping five flagship systems: ${nodes
                    .map((n) => `${n.project.index} ${n.project.name}`)
                    .join(", ")}. Active node: ${activeProject.index} ${activeProject.name}.`}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowLeft") {
                      e.preventDefault();
                      targetAnglesRef.current = null;
                      yawRef.current -= 0.25;
                      drawScene();
                    } else if (e.key === "ArrowRight") {
                      e.preventDefault();
                      targetAnglesRef.current = null;
                      yawRef.current += 0.25;
                      drawScene();
                    } else if (e.key === "ArrowUp") {
                      e.preventDefault();
                      targetAnglesRef.current = null;
                      pitchRef.current = Math.min(1.05, pitchRef.current + 0.2);
                      drawScene();
                    } else if (e.key === "ArrowDown") {
                      e.preventDefault();
                      targetAnglesRef.current = null;
                      pitchRef.current = Math.max(
                        -1.05,
                        pitchRef.current - 0.2
                      );
                      drawScene();
                    }
                  }}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerCancel={onPointerUp}
                  onPointerLeave={onPointerLeave}
                  className={`block w-full touch-none select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7AA2FF] ${
                    isDraggingUI
                      ? "cursor-grabbing"
                      : hoverIndexUI !== null
                        ? "cursor-pointer"
                        : "cursor-grab"
                  }`}
                />
                <div className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#B3BDCC]">
                  Drag to orbit · Click node
                </div>
              </div>
            )}

            {/* Accessible Keyboard & Touch Node Index */}
            <div
              role="group"
              aria-label="Select flagship system node"
              className="flex flex-wrap gap-1.5 border-t border-[#273142] bg-[#0F141C] p-3"
            >
              {nodes.map((entry, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={entry.project.slug}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => selectNode(idx)}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors focus-visible:outline-[#7AA2FF] ${
                      isSelected
                        ? "border-[#0047FF] bg-[#0047FF] text-[#FFFFFF]"
                        : "border-[#273142] bg-[#161D28] text-[#B3BDCC] hover:border-[#7AA2FF] hover:text-[#F3F5F8]"
                    }`}
                  >
                    <span className={isSelected ? "text-[#FFFFFF]" : "text-[#7AA2FF]"}>
                      {entry.project.index}
                    </span>
                    <VariableText active={isSelected} weightShift>
                      {entry.meta.shortLabel}
                    </VariableText>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Synchronized System Metadata Card */}
        <div className="flex min-w-0 flex-col lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded border border-[#CBD2DF] bg-[#F3F5F8] p-5">
            <motion.div
              key={activeProject.slug}
              initial={prefersReduced ? false : { opacity: 0.75, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReduced ? 0 : 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex h-full flex-col justify-between gap-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
                    <TextScramble
                      text={`NODE ${activeProject.index} / 05`}
                      trigger="change"
                      durationMs={180}
                    />
                  </span>
                  <StatusBadge
                    kind={activeProject.statusKind}
                    label={activeProject.slug === "kish" ? "DEMO" : undefined}
                    size="xs"
                  />
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F141C]">
                  <VariableText active weightShift>
                    <TextMorph text={activeProject.name} />
                  </VariableText>
                </h3>
                <p className="mt-1 text-xs font-medium text-[#46505E]">
                  <TextMorph text={activeMeta.role} />
                </p>

                <div className="mt-4">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#46505E]">
                    Verified Stack
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#CBD2DF] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[11px] text-[#0F141C]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 rounded border border-[#CBD2DF] bg-[#E8ECF2] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0035C5]">
                      Honest Scope
                    </span>
                    <span className="font-mono text-[10px] text-[#0F141C]">
                      {activeMeta.scopeTag}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#46505E]">
                    {activeProject.caveat}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-[#CBD2DF] pt-4">
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className="swiss-btn-primary inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded border border-[#0047FF] bg-[#0047FF] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FFFFFF]"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                <Link
                  href={labHref}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded border border-[#0F141C] bg-[#FFFFFF] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0F141C] transition-colors hover:bg-[#E8ECF2]"
                >
                  <FlaskConical
                    className="h-3.5 w-3.5 text-[#0035C5]"
                    aria-hidden="true"
                  />
                  <span>Open Lab</span>
                </Link>

                {activeProject.demoUrl && (
                  <a
                    href={activeProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded border border-[#CBD2DF] bg-[#FFFFFF] px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0F141C] transition-colors hover:border-[#0F141C]"
                  >
                    <span>
                      {activeProject.statusKind === "DEMO"
                        ? "Interactive Demo"
                        : "Live"}
                    </span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
