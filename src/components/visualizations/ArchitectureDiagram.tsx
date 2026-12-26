"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useSafeReducedMotion } from "@/components/motion/MotionPrimitives";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  FileCode2,
  List,
  Network,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import type { ArchitectureEdge, ArchitectureNode } from "@/data/projects";

export interface ArchitectureNodeSpec extends ArchitectureNode {
  fileRefs?: string[];
  note?: string;
  isOptional?: boolean;
}

export interface ArchitectureEdgeSpec extends ArchitectureEdge {
  dashed?: boolean;
  kind?: "primary" | "branch" | "optional" | "audit";
}

export type ArchitectureScopeTone =
  | "verified"
  | "prototype"
  | "simulated"
  | "test-mode"
  | "emulator";

const LAYERS: ("all" | ArchitectureNode["layer"])[] = [
  "all",
  "client",
  "core",
  "data",
  "external",
];

const layerStyles: Record<
  ArchitectureNode["layer"],
  { stroke: string; badge: string; labelColor: string; darkLabelColor: string }
> = {
  client: {
    stroke: "#7AA2FF",
    badge: "border-[#0035C5]/35 bg-[#FFFFFF] text-[#0035C5]",
    labelColor: "#0035C5",
    darkLabelColor: "#7AA2FF",
  },
  core: {
    stroke: "#46505E",
    badge: "border-[#0F141C]/25 bg-[#E8ECF2] text-[#0F141C]",
    labelColor: "#0F141C",
    darkLabelColor: "#F3F5F8",
  },
  data: {
    stroke: "#6B788C",
    badge: "border-[#CBD2DF] bg-[#F3F5F8] text-[#46505E]",
    labelColor: "#46505E",
    darkLabelColor: "#B3BDCC",
  },
  external: {
    stroke: "#FF7A59",
    badge: "border-[#C8320F]/45 bg-[#FFFFFF] text-[#C8320F]",
    labelColor: "#C8320F",
    darkLabelColor: "#FF7A59",
  },
};

const LAYER_PLAIN_SUMMARY: Record<ArchitectureNode["layer"], string> = {
  client: "User-facing interface or API entry point where requests originate.",
  core: "Core business logic, validation, policy enforcement, or orchestration.",
  data: "Durable persistence, relational locks, or state storage layer.",
  external: "External provider, model runtime, or sandboxed downstream service.",
};

const scopeBadgeStyles: Record<ArchitectureScopeTone, string> = {
  verified: "border-[#0F141C] bg-[#0F141C] text-[#F3F5F8]",
  prototype: "border-[#C8320F] bg-[#FFFFFF] text-[#C8320F]",
  simulated: "border-[#0035C5]/40 bg-[#FFFFFF] text-[#0035C5]",
  "test-mode": "border-[#C8320F] bg-[#C8320F] text-[#FFFFFF]",
  emulator: "border-[#CBD2DF] bg-[#E8ECF2] text-[#0F141C]",
};

interface NodeBox {
  x: number;
  y: number;
  w: number;
  h: number;
  cx: number;
  cy: number;
  row: number;
  col: number;
}

function truncateText(text: string, maxChars: number): string {
  if (text.length <= maxChars) return text;
  return `${text.slice(0, maxChars - 1)}…`;
}

function buildEdgePath(
  from: NodeBox,
  to: NodeBox,
  curveOffset = 0
): {
  d: string;
  labelX: number;
  labelY: number;
} {
  const dx = to.cx - from.cx;
  const dy = to.cy - from.cy;

  if (Math.abs(from.row - to.row) === 0) {
    const goingRight = dx >= 0;
    const startX = goingRight ? from.x + from.w : from.x;
    const endX = goingRight ? to.x : to.x + to.w;
    if (Math.abs(from.col - to.col) === 1) {
      const midX = (startX + endX) / 2;
      const y = from.cy + curveOffset;
      return {
        d: `M ${startX} ${y} L ${endX} ${y}`,
        labelX: midX,
        labelY: y - 10,
      };
    }
    const arcY = from.y - 26 - Math.abs(curveOffset);
    return {
      d: `M ${from.cx} ${from.y} C ${from.cx} ${arcY}, ${to.cx} ${arcY}, ${to.cx} ${to.y}`,
      labelX: (from.cx + to.cx) / 2,
      labelY: arcY + 8,
    };
  }

  if (Math.abs(from.col - to.col) === 0) {
    const goingDown = dy >= 0;
    const startY = goingDown ? from.y + from.h : from.y;
    const endY = goingDown ? to.y : to.y + to.h;
    const x = from.cx + curveOffset;
    return {
      d: `M ${x} ${startY} L ${x} ${endY}`,
      labelX: x + (goingDown ? 36 : -36),
      labelY: (startY + endY) / 2,
    };
  }

  const goingDown = dy >= 0;
  const startX = from.cx + (dx >= 0 ? 18 : -18) + curveOffset * 0.4;
  const startY = goingDown ? from.y + from.h : from.y;
  const endX = to.cx + (dx >= 0 ? -18 : 18) + curveOffset * 0.4;
  const endY = goingDown ? to.y : to.y + to.h;
  const ctrlY = (startY + endY) / 2;

  return {
    d: `M ${startX} ${startY} C ${startX} ${ctrlY}, ${endX} ${ctrlY}, ${endX} ${endY}`,
    labelX: (startX + endX) / 2,
    labelY: ctrlY - 8,
  };
}

export function ArchitectureDiagram({
  title,
  nodes,
  edges,
  dataFlow = [],
  scopeLabel,
  scopeTone = "verified",
  architectureNote,
  traceSequence,
}: {
  title: string;
  nodes: ArchitectureNodeSpec[];
  edges: ArchitectureEdgeSpec[];
  dataFlow?: string[];
  scopeLabel?: string;
  scopeTone?: ArchitectureScopeTone;
  architectureNote?: string;
  traceSequence?: string[];
}) {
  const uid = useId().replace(/:/g, "");
  const prefersReducedMotion = useSafeReducedMotion();
  const stageButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const svgNodeRefs = useRef<Array<SVGGElement | null>>([]);

  const orderedTraceIds = useMemo(() => {
    if (traceSequence && traceSequence.length > 0) {
      return traceSequence.filter((id) => nodes.some((n) => n.id === id));
    }
    return nodes.map((n) => n.id);
  }, [nodes, traceSequence]);

  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? "");
  const [traceStep, setTraceStep] = useState<number>(-1);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [layerFilter, setLayerFilter] = useState<
    "all" | ArchitectureNode["layer"]
  >("all");
  const [viewMode, setViewMode] = useState<"diagram" | "accordion">("diagram");

  const activeNodeId =
    traceStep >= 0 && traceStep < orderedTraceIds.length
      ? orderedTraceIds[traceStep]
      : selectedId;

  const selected = nodes.find((n) => n.id === activeNodeId) ?? nodes[0];
  const outgoing = edges.filter((e) => e.from === selected?.id);
  const incoming = edges.filter((e) => e.to === selected?.id);

  const inboundIds = useMemo(
    () => new Set(incoming.map((e) => e.from)),
    [incoming]
  );
  const outboundIds = useMemo(
    () => new Set(outgoing.map((e) => e.to)),
    [outgoing]
  );

  useEffect(() => {
    if (!isAutoPlaying || prefersReducedMotion || orderedTraceIds.length === 0) {
      return;
    }
    const timer = window.setInterval(() => {
      setTraceStep((prev) => {
        const next = prev < 0 ? 0 : prev + 1;
        if (next >= orderedTraceIds.length) {
          setIsAutoPlaying(false);
          return orderedTraceIds.length - 1;
        }
        return next;
      });
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, prefersReducedMotion, orderedTraceIds.length]);

  const cols = nodes.length <= 3 ? nodes.length : nodes.length === 4 ? 2 : 3;
  const boxW = 224;
  const boxH = 88;
  const gapX = 56;
  const gapY = 66;
  const padX = 24;
  const padY = 40;
  const rows = Math.max(1, Math.ceil(nodes.length / Math.max(1, cols)));
  const svgW = padX * 2 + cols * boxW + Math.max(0, cols - 1) * gapX;
  const svgH = padY * 2 + rows * boxH + Math.max(0, rows - 1) * gapY;

  const coords = new Map<string, NodeBox>();
  nodes.forEach((n, idx) => {
    const row = Math.floor(idx / cols);
    const col = idx % cols;
    const itemsInRow =
      row === rows - 1 ? nodes.length - row * cols : cols;
    const rowOffset = ((cols - itemsInRow) * (boxW + gapX)) / 2;
    const x = padX + rowOffset + col * (boxW + gapX);
    const y = padY + row * (boxH + gapY);
    coords.set(n.id, {
      x,
      y,
      w: boxW,
      h: boxH,
      cx: x + boxW / 2,
      cy: y + boxH / 2,
      row,
      col,
    });
  });

  const pairCounts = new Map<string, number>();
  edges.forEach((edge) => {
    const key = [edge.from, edge.to].sort().join("::");
    pairCounts.set(key, (pairCounts.get(key) ?? 0) + 1);
  });
  const pairSeen = new Map<string, number>();

  const selectNode = (nodeId: string) => {
    setIsAutoPlaying(false);
    setTraceStep(-1);
    setSelectedId(nodeId);
  };

  const advanceTrace = () => {
    setIsAutoPlaying(false);
    setTraceStep((prev) =>
      prev + 1 >= orderedTraceIds.length ? 0 : prev + 1
    );
  };

  const stepBackTrace = () => {
    setIsAutoPlaying(false);
    setTraceStep((prev) =>
      prev <= 0 ? orderedTraceIds.length - 1 : prev - 1
    );
  };

  const resetTrace = () => {
    setIsAutoPlaying(false);
    setTraceStep(-1);
  };

  const toggleAutoPlay = () => {
    if (prefersReducedMotion) {
      advanceTrace();
      return;
    }
    if (isAutoPlaying) {
      setIsAutoPlaying(false);
    } else {
      if (traceStep < 0 || traceStep >= orderedTraceIds.length - 1) {
        setTraceStep(0);
      }
      setIsAutoPlaying(true);
    }
  };

  const handleStageKeyDown = (
    e: React.KeyboardEvent,
    currentIdx: number,
    refSource: "strip" | "svg"
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const nextIdx = (currentIdx + 1) % nodes.length;
      const next = nodes[nextIdx];
      if (next) {
        selectNode(next.id);
        if (refSource === "svg") svgNodeRefs.current[nextIdx]?.focus();
        else stageButtonRefs.current[nextIdx]?.focus();
      }
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prevIdx = (currentIdx - 1 + nodes.length) % nodes.length;
      const prev = nodes[prevIdx];
      if (prev) {
        selectNode(prev.id);
        if (refSource === "svg") svgNodeRefs.current[prevIdx]?.focus();
        else stageButtonRefs.current[prevIdx]?.focus();
      }
    } else if (refSource === "svg" && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      const current = nodes[currentIdx];
      if (current) selectNode(current.id);
    }
  };

  const activeTraceCaption =
    traceStep >= 0 && dataFlow.length > 0
      ? dataFlow[Math.min(traceStep, dataFlow.length - 1)]
      : null;

  const arrowOutId = `arch-arrow-out-${uid}`;
  const arrowInId = `arch-arrow-in-${uid}`;
  const arrowMutedId = `arch-arrow-muted-${uid}`;
  const inspectorRegionId = `arch-inspector-${uid}`;

  return (
    <div className="swiss-surface-paper p-4 sm:p-5">
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 border-b border-[#CBD2DF] pb-3.5 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
              Interactive Blueprint Schematic
            </p>
            {scopeLabel && (
              <span
                className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${scopeBadgeStyles[scopeTone]}`}
              >
                {scopeLabel}
              </span>
            )}
          </div>
          <p className="mt-1 font-display text-base font-bold text-[#0F141C] sm:text-lg">
            {title}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {LAYERS.filter(
            (l) => l === "all" || nodes.some((n) => n.layer === l)
          ).map((layer) => (
            <button
              key={layer}
              type="button"
              onClick={() => setLayerFilter(layer)}
              aria-pressed={layerFilter === layer}
              className={`min-h-[34px] rounded border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                layerFilter === layer
                  ? "border-[#0F141C] bg-[#0F141C] text-[#F3F5F8]"
                  : "border-[#CBD2DF] bg-[#F3F5F8] text-[#46505E] hover:border-[#0F141C] hover:text-[#0F141C]"
              }`}
            >
              {layer}
            </button>
          ))}

          <button
            type="button"
            onClick={() =>
              setViewMode((prev) =>
                prev === "diagram" ? "accordion" : "diagram"
              )
            }
            className="ml-0.5 inline-flex min-h-[34px] items-center gap-1 rounded border border-[#CBD2DF] bg-[#E8ECF2] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[#0F141C] transition-colors hover:border-[#0F141C]"
            aria-label={
              viewMode === "diagram"
                ? "Switch to step accordion view"
                : "Switch to interactive SVG blueprint view"
            }
          >
            {viewMode === "diagram" ? (
              <>
                <List className="h-3 w-3" aria-hidden="true" />
                <span className="hidden sm:inline">Accordion</span>
              </>
            ) : (
              <>
                <Network className="h-3 w-3" aria-hidden="true" />
                <span className="hidden sm:inline">Blueprint</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={advanceTrace}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded border border-[#0047FF] bg-[#0047FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0F141C] hover:border-[#0F141C]"
          >
            <Play className="h-3 w-3" aria-hidden="true" />
            <span>
              {traceStep >= 0
                ? `Next (${traceStep + 1}/${orderedTraceIds.length})`
                : "Trace Signal Flow"}
            </span>
          </button>

          {traceStep >= 0 && (
            <button
              type="button"
              onClick={resetTrace}
              aria-label="Reset pipeline trace"
              className="inline-flex min-h-[34px] items-center gap-1 rounded border border-[#CBD2DF] bg-[#E8ECF2] px-2.5 py-1 font-mono text-[11px] text-[#46505E] transition-colors hover:border-[#0F141C] hover:text-[#0F141C]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {architectureNote && (
        <div className="mt-3 rounded border border-[#CBD2DF] border-l-2 border-l-[#0047FF] bg-[#E8ECF2] px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-[#0F141C]">
          {architectureNote}
        </div>
      )}

      {/* Trace Data Flow Playback Strip */}
      <AnimatePresence initial={false}>
        {traceStep >= 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            aria-live="polite"
            className="mt-3 rounded border border-[#273142] bg-[#0F141C] px-3.5 py-3 text-[#F3F5F8]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-[11px]">
                <span className="font-semibold text-[#7AA2FF]">
                  SIGNAL {String(traceStep + 1).padStart(2, "0")}/
                  {String(orderedTraceIds.length).padStart(2, "0")}
                </span>
                <span className="text-[#B3BDCC]" aria-hidden="true">
                  /
                </span>
                <span className="font-semibold text-[#F3F5F8]">
                  {selected?.label}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={stepBackTrace}
                  aria-label="Previous trace step"
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#273142] bg-[#161D28] text-[#F3F5F8] transition-colors hover:border-[#7AA2FF] hover:text-[#7AA2FF]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                {!prefersReducedMotion && (
                  <button
                    type="button"
                    onClick={toggleAutoPlay}
                    aria-label={
                      isAutoPlaying
                        ? "Pause automatic trace"
                        : "Auto-play trace"
                    }
                    className="inline-flex h-8 items-center gap-1 rounded border border-[#273142] bg-[#161D28] px-2.5 font-mono text-[10px] text-[#7AA2FF] transition-colors hover:border-[#7AA2FF]"
                  >
                    {isAutoPlaying ? (
                      <>
                        <Pause className="h-3 w-3" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3" aria-hidden="true" />
                        <span>Auto</span>
                      </>
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={advanceTrace}
                  aria-label="Next trace step"
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#273142] bg-[#161D28] text-[#F3F5F8] transition-colors hover:border-[#7AA2FF] hover:text-[#7AA2FF]"
                >
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
            {activeTraceCaption && (
              <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#7AA2FF]">
                {activeTraceCaption}
              </p>
            )}
            <div className="mt-2.5 flex gap-1">
              {orderedTraceIds.map((id, i) => (
                <button
                  key={`seg-${id}-${i}`}
                  type="button"
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setTraceStep(i);
                  }}
                  aria-label={`Jump to trace step ${i + 1}`}
                  className={`h-1.5 flex-1 rounded-xs transition-colors ${
                    i === traceStep
                      ? "bg-[#0047FF]"
                      : i < traceStep
                        ? "bg-[#7AA2FF]"
                        : "bg-[#273142] hover:bg-[#46505E]"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accessible Stage Selector Strip */}
      <div
        className="mt-3.5 flex flex-wrap gap-1.5"
        role="group"
        aria-label={`Select architecture stage for ${title}`}
      >
        {nodes.map((node, idx) => {
          const isSelected = node.id === selected?.id;
          const isIn = inboundIds.has(node.id);
          const isOut = outboundIds.has(node.id);
          const dimmed = layerFilter !== "all" && node.layer !== layerFilter;
          return (
            <button
              key={`pill-${node.id}`}
              ref={(el) => {
                stageButtonRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => selectNode(node.id)}
              onKeyDown={(e) => handleStageKeyDown(e, idx, "strip")}
              aria-pressed={isSelected}
              aria-controls={inspectorRegionId}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                isSelected
                  ? "border-[#0047FF] bg-[#0047FF] text-[#FFFFFF]"
                  : isOut
                    ? "border-[#0035C5]/45 bg-[#FFFFFF] text-[#0035C5]"
                    : isIn
                      ? "border-[#C8320F]/55 bg-[#FFFFFF] text-[#C8320F]"
                      : "border-[#CBD2DF] bg-[#F3F5F8] text-[#46505E] hover:border-[#0F141C] hover:text-[#0F141C]"
              } ${dimmed ? "opacity-40" : "opacity-100"}`}
            >
              <span
                className={
                  isSelected ? "font-semibold text-[#FFFFFF]" : "text-[#46505E]"
                }
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="font-semibold">{node.label}</span>
              {!isSelected && isIn && (
                <span className="rounded-xs bg-[#C8320F] px-1 text-[9px] text-[#FFFFFF]">
                  IN
                </span>
              )}
              {!isSelected && isOut && (
                <span className="rounded-xs bg-[#0047FF] px-1 text-[9px] text-[#FFFFFF]">
                  OUT
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Interactive Blueprint Cobalt & Graphite SVG Schematic */}
      {viewMode === "diagram" && (
        <div className="mt-3.5 block">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#46505E]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block h-[2px] w-4 bg-[#0047FF]"
                  aria-hidden="true"
                />
                Outbound signal from selected
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block h-[2px] w-4 bg-[#C8320F]"
                  aria-hidden="true"
                />
                Inbound signal to selected
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block h-0 w-4 border-t-[1.5px] border-dashed border-[#46505E]"
                  aria-hidden="true"
                />
                Conditional / Opt-in
              </span>
            </div>
            <span className="text-[#46505E]">
              Click or Tab + Enter on any schematic node
            </span>
          </div>

          <div className="overflow-x-auto rounded border border-[#273142] bg-[#0F141C] p-2.5">
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="h-auto w-full min-w-[580px]"
              role="group"
              aria-label={`${title} interactive schematic nodes. Tab to inspect nodes or use Left and Right arrows.`}
            >
              <defs>
                <marker
                  id={arrowOutId}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#7AA2FF" />
                </marker>
                <marker
                  id={arrowInId}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#FF7A59" />
                </marker>
                <marker
                  id={arrowMutedId}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="5.5"
                  markerHeight="5.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#46505E" />
                </marker>
              </defs>

              {/* Blueprint drafting grid lines */}
              {Array.from({ length: Math.ceil(svgW / 40) }).map((_, i) => (
                <line
                  key={`v-${i}`}
                  x1={i * 40}
                  y1={0}
                  x2={i * 40}
                  y2={svgH}
                  stroke="#273142"
                  strokeWidth="0.6"
                  opacity="0.55"
                />
              ))}
              {Array.from({ length: Math.ceil(svgH / 40) }).map((_, i) => (
                <line
                  key={`h-${i}`}
                  x1={0}
                  y1={i * 40}
                  x2={svgW}
                  y2={i * 40}
                  stroke="#273142"
                  strokeWidth="0.6"
                  opacity="0.55"
                />
              ))}

              {/* Edge-to-edge Signal Paths */}
              {edges.map((edge, idx) => {
                const from = coords.get(edge.from);
                const to = coords.get(edge.to);
                if (!from || !to) return null;

                const key = [edge.from, edge.to].sort().join("::");
                const total = pairCounts.get(key) ?? 1;
                const seenIdx = pairSeen.get(key) ?? 0;
                pairSeen.set(key, seenIdx + 1);
                const curveOffset =
                  total > 1 ? (seenIdx === 0 ? -12 : 12) : 0;

                const isOutbound = edge.from === selected?.id;
                const isInbound = edge.to === selected?.id;
                const isConnected = isOutbound || isInbound;
                const isOptionalEdge =
                  Boolean(edge.dashed) ||
                  edge.kind === "optional" ||
                  Boolean(
                    edge.label && /opt-in|gated|if /i.test(edge.label)
                  );

                const { d, labelX, labelY } = buildEdgePath(
                  from,
                  to,
                  curveOffset
                );

                const strokeColor = isOutbound
                  ? "#7AA2FF"
                  : isInbound
                    ? "#FF7A59"
                    : "#46505E";
                const markerEnd = isOutbound
                  ? `url(#${arrowOutId})`
                  : isInbound
                    ? `url(#${arrowInId})`
                    : `url(#${arrowMutedId})`;

                return (
                  <g
                    key={`${edge.from}-${edge.to}-${idx}`}
                    style={{
                      opacity: isConnected ? 1 : 0.35,
                      transition: "opacity 200ms ease",
                    }}
                  >
                    <path
                      d={d}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth={isConnected ? 2.4 : 1.3}
                      strokeDasharray={
                        isConnected
                          ? isOptionalEdge
                            ? "4 4"
                            : "6 4"
                          : isOptionalEdge
                            ? "3 4"
                            : "4 3"
                      }
                      className={
                        isConnected && !prefersReducedMotion
                          ? "svg-flow-line"
                          : undefined
                      }
                      markerEnd={markerEnd}
                      style={{
                        transition:
                          "stroke 200ms ease, stroke-width 200ms ease",
                      }}
                    />
                    {edge.label && (
                      <g>
                        <rect
                          x={labelX - edge.label.length * 3.15 - 6}
                          y={labelY - 8}
                          width={edge.label.length * 6.3 + 12}
                          height={16}
                          rx={2}
                          fill={
                            isOutbound
                              ? "#0047FF"
                              : isInbound
                                ? "#C8320F"
                                : "#161D28"
                          }
                          stroke={
                            isOutbound
                              ? "#7AA2FF"
                              : isInbound
                                ? "#FF7A59"
                                : "#273142"
                          }
                          strokeWidth="0.9"
                        />
                        <text
                          x={labelX}
                          y={labelY + 3}
                          textAnchor="middle"
                          fill={
                            isOutbound || isInbound ? "#FFFFFF" : "#B3BDCC"
                          }
                          fontSize="9"
                          fontFamily="monospace"
                          fontWeight={isConnected ? "600" : "400"}
                        >
                          {edge.label}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Keyboard-Focusable & Clickable Schematic Nodes */}
              {nodes.map((node, idx) => {
                const pos = coords.get(node.id);
                if (!pos) return null;
                const isSelected = node.id === selected?.id;
                const isIn = inboundIds.has(node.id);
                const isOut = outboundIds.has(node.id);
                const isRelated = isSelected || isIn || isOut;
                const layerDimmed =
                  layerFilter !== "all" && node.layer !== layerFilter;

                const strokeColor = isSelected
                  ? "#7AA2FF"
                  : isOut
                    ? "#0047FF"
                    : isIn
                      ? "#FF7A59"
                      : "#273142";

                const nodeOpacity = layerDimmed
                  ? 0.22
                  : isRelated
                    ? 1
                    : 0.72;

                const firstFile = node.fileRefs?.[0];

                return (
                  <g
                    key={node.id}
                    style={{
                      opacity: nodeOpacity,
                      transition: "opacity 200ms ease",
                    }}
                  >
                    <g
                      ref={(el) => {
                        svgNodeRefs.current[idx] = el;
                      }}
                      tabIndex={0}
                      role="button"
                      aria-pressed={isSelected}
                      aria-label={`${String(idx + 1).padStart(2, "0")} ${node.label} (${node.layer} layer): ${node.sublabel}`}
                      onClick={() => selectNode(node.id)}
                      onKeyDown={(e) => handleStageKeyDown(e, idx, "svg")}
                      className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7AA2FF]"
                    >
                      <rect
                        x={pos.x}
                        y={pos.y}
                        width={pos.w}
                        height={pos.h}
                        rx={4}
                        fill={
                          isSelected
                            ? "#0047FF"
                            : node.isOptional
                              ? "#121822"
                              : "#161D28"
                        }
                        stroke={strokeColor}
                        strokeWidth={isSelected ? 2.2 : isIn || isOut ? 1.8 : 1.2}
                        strokeDasharray={
                          node.isOptional && !isSelected ? "4 3" : undefined
                        }
                        style={{
                          transition:
                            "fill 180ms ease, stroke 180ms ease, stroke-width 180ms ease",
                        }}
                      />
                    </g>

                    <g aria-hidden="true" style={{ pointerEvents: "none" }}>
                      {/* Top metadata line */}
                      <text
                        x={pos.x + 12}
                        y={pos.y + 19}
                        fill={
                          isSelected
                            ? "#FFFFFF"
                            : layerStyles[node.layer].darkLabelColor
                        }
                        fontSize="9"
                        fontFamily="monospace"
                        fontWeight="600"
                      >
                        {`${String(idx + 1).padStart(2, "0")} · ${node.layer.toUpperCase()}${node.isOptional ? " (OPT-IN)" : ""}`}
                      </text>

                      {/* Connected Direction Pill */}
                      {!isSelected && (isIn || isOut) && (
                        <g>
                          <rect
                            x={pos.x + pos.w - 42}
                            y={pos.y + 8}
                            width={32}
                            height={14}
                            rx={2}
                            fill={isOut ? "#0047FF" : "#C8320F"}
                          />
                          <text
                            x={pos.x + pos.w - 26}
                            y={pos.y + 18}
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="8.5"
                            fontFamily="monospace"
                            fontWeight="700"
                          >
                            {isOut ? "OUT" : "IN"}
                          </text>
                        </g>
                      )}

                      {/* Node Title */}
                      <text
                        x={pos.x + 12}
                        y={pos.y + 40}
                        fill="#F3F5F8"
                        fontSize="12.5"
                        fontWeight="700"
                      >
                        {truncateText(node.label, 25)}
                      </text>

                      {/* Node Sublabel */}
                      <text
                        x={pos.x + 12}
                        y={pos.y + 57}
                        fill={isSelected ? "#E8ECF2" : "#B3BDCC"}
                        fontSize="9.8"
                        fontFamily="monospace"
                      >
                        {truncateText(node.sublabel, 30)}
                      </text>

                      {/* Verified File Reference inside box */}
                      {firstFile && (
                        <text
                          x={pos.x + 12}
                          y={pos.y + 75}
                          fill={isSelected ? "#FFFFFF" : "#7AA2FF"}
                          fontSize="8.6"
                          fontFamily="monospace"
                        >
                          {truncateText(firstFile, 33)}
                        </text>
                      )}
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}

      {/* Accessible Accordion View */}
      <div
        className={`mt-3.5 space-y-2 ${
          viewMode === "diagram" ? "hidden" : "block"
        }`}
      >
        {nodes.map((node, idx) => {
          const isOpen = node.id === selected?.id;
          const dimmed = layerFilter !== "all" && node.layer !== layerFilter;
          const nodeIn = edges.filter((e) => e.to === node.id);
          const nodeOut = edges.filter((e) => e.from === node.id);
          const panelId = `arch-acc-panel-${uid}-${node.id}`;
          const btnId = `arch-acc-btn-${uid}-${node.id}`;

          return (
            <div
              key={`acc-${node.id}`}
              className={`rounded border transition-colors ${
                isOpen
                  ? "border-[#0047FF] bg-[#E8ECF2]"
                  : "border-[#CBD2DF] bg-[#F3F5F8]"
              } ${dimmed ? "opacity-40" : "opacity-100"}`}
            >
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => selectNode(node.id)}
                className="flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                    <span className="font-semibold text-[#0035C5]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`rounded border px-1.5 py-0.5 uppercase ${layerStyles[node.layer].badge}`}
                    >
                      {node.layer}
                    </span>
                    {node.isOptional && (
                      <span className="rounded border border-dashed border-[#46505E] px-1.5 py-0.5 uppercase text-[#46505E]">
                        OPT-IN
                      </span>
                    )}
                  </div>
                  <span className="mt-1 block font-display text-sm font-bold text-[#0F141C]">
                    {node.label}
                  </span>
                  <span className="block font-mono text-[11px] text-[#46505E]">
                    {node.sublabel}
                  </span>
                </div>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-[#0F141C] transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="space-y-2.5 border-t border-[#CBD2DF] px-3.5 pb-3.5 pt-2.5 text-xs"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#0035C5]">
                    {LAYER_PLAIN_SUMMARY[node.layer]}
                  </p>
                  <p className="leading-relaxed text-[#0F141C]">
                    {node.responsibility}
                  </p>
                  {node.fileRefs && node.fileRefs.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {node.fileRefs.map((ref) => (
                        <span
                          key={ref}
                          className="inline-flex items-center gap-1 rounded border border-[#CBD2DF] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[10px] text-[#0F141C]"
                        >
                          <FileCode2
                            className="h-3 w-3 text-[#0035C5]"
                            aria-hidden="true"
                          />
                          {ref}
                        </span>
                      ))}
                    </div>
                  )}
                  {node.note && (
                    <p className="font-mono text-[10px] text-[#C8320F]">
                      Note: {node.note}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-3 border-t border-[#CBD2DF] pt-2 font-mono text-[10px] text-[#46505E]">
                    <span>
                      <strong className="text-[#0F141C]">In:</strong>{" "}
                      {nodeIn.length > 0
                        ? nodeIn
                            .map(
                              (e) =>
                                nodes.find((n) => n.id === e.from)?.label ??
                                e.from
                            )
                            .join(", ")
                        : "System Entry"}
                    </span>
                    <span>
                      <strong className="text-[#0F141C]">Out:</strong>{" "}
                      {nodeOut.length > 0
                        ? nodeOut
                            .map(
                              (e) =>
                                nodes.find((n) => n.id === e.to)?.label ?? e.to
                            )
                            .join(", ")
                        : "Terminal Sink"}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Plain-Language Stage Inspection Panel (all viewports) */}
      {selected && (
        <div id={inspectorRegionId} aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={prefersReducedMotion ? false : { opacity: 0.45, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0.3 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
              className="mt-4 rounded border border-[#CBD2DF] bg-[#F3F5F8] p-4 text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[#0F141C]">
                    Stage:{" "}
                    <strong className="text-[#0035C5]">
                      {selected.label}
                    </strong>
                  </span>
                  <span
                    className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold uppercase ${layerStyles[selected.layer].badge}`}
                  >
                    {selected.layer}
                  </span>
                  {selected.isOptional && (
                    <span className="rounded border border-dashed border-[#46505E] px-1.5 py-0.5 text-[10px] uppercase text-[#46505E]">
                      Opt-In / Disabled by Default
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-semibold text-[#46505E]">
                  {selected.sublabel}
                </span>
              </div>

              <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-[#46505E]">
                Plain-Language Role: {LAYER_PLAIN_SUMMARY[selected.layer]}
              </p>

              <p className="mt-1.5 leading-relaxed text-[#0F141C]">
                {selected.responsibility}
              </p>

              {selected.fileRefs && selected.fileRefs.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#46505E]">
                    Verified Files:
                  </span>
                  {selected.fileRefs.map((ref) => (
                    <span
                      key={ref}
                      className="inline-flex items-center gap-1 rounded border border-[#CBD2DF] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[10px] text-[#0F141C]"
                    >
                      <FileCode2
                        className="h-3 w-3 text-[#0035C5]"
                        aria-hidden="true"
                      />
                      {ref}
                    </span>
                  ))}
                </div>
              )}

              {selected.note && (
                <p className="mt-2.5 rounded border border-[#C8320F]/35 bg-[#FFFFFF] px-2.5 py-1.5 font-mono text-[11px] text-[#C8320F]">
                  {selected.note}
                </p>
              )}

              <div className="mt-3 grid gap-3 border-t border-[#CBD2DF] pt-3 font-mono text-[11px] sm:grid-cols-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-semibold text-[#0F141C]">Inbound:</span>
                  {incoming.length > 0 ? (
                    incoming.map((e, i) => {
                      const fromNode = nodes.find((n) => n.id === e.from);
                      return (
                        <button
                          key={`in-${e.from}-${i}`}
                          type="button"
                          onClick={() => selectNode(e.from)}
                          className="rounded border border-[#C8320F]/45 bg-[#FFFFFF] px-2 py-0.5 text-[10px] text-[#C8320F] transition-colors hover:bg-[#C8320F] hover:text-[#FFFFFF]"
                        >
                          {fromNode?.label ?? e.from}
                          {e.label ? ` (${e.label})` : ""}
                        </button>
                      );
                    })
                  ) : (
                    <span className="text-[#46505E]">System Entry</span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-semibold text-[#0F141C]">Outbound:</span>
                  {outgoing.length > 0 ? (
                    outgoing.map((e, i) => {
                      const toNode = nodes.find((n) => n.id === e.to);
                      return (
                        <button
                          key={`out-${e.to}-${i}`}
                          type="button"
                          onClick={() => selectNode(e.to)}
                          className="rounded border border-[#0047FF] bg-[#FFFFFF] px-2 py-0.5 text-[10px] text-[#0035C5] transition-colors hover:bg-[#0047FF] hover:text-[#FFFFFF]"
                        >
                          {toNode?.label ?? e.to}
                          {e.label ? ` (${e.label})` : ""}
                        </button>
                      );
                    })
                  ) : (
                    <span className="text-[#46505E]">Terminal Output / Sink</span>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
