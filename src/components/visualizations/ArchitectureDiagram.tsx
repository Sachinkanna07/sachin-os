"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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
  { stroke: string; badge: string; labelColor: string; dot: string }
> = {
  client: {
    stroke: "#E84A27",
    badge: "border-[#A82E12]/40 bg-[#E84A27]/10 text-[#A82E12]",
    labelColor: "#A82E12",
    dot: "bg-[#E84A27]",
  },
  core: {
    stroke: "#141413",
    badge: "border-[#141413]/30 bg-[#141413]/5 text-[#141413]",
    labelColor: "#141413",
    dot: "bg-[#141413]",
  },
  data: {
    stroke: "#5E5C57",
    badge: "border-[#5E5C57]/40 bg-[#5E5C57]/10 text-[#595751]",
    labelColor: "#595751",
    dot: "bg-[#5E5C57]",
  },
  external: {
    stroke: "#8A6D1D",
    badge: "border-[#8A6D1D]/40 bg-[#8A6D1D]/10 text-[#7A5E14]",
    labelColor: "#7A5E14",
    dot: "bg-[#8A6D1D]",
  },
};

const scopeBadgeStyles: Record<ArchitectureScopeTone, string> = {
  verified: "border-[#141413] bg-[#141413] text-[#C8F135]",
  prototype: "border-[#8A6D1D] bg-[#8A6D1D]/15 text-[#7A5E14]",
  simulated: "border-[#5E5C57] bg-[#EFECE3] text-[#141413]",
  "test-mode": "border-[#A82E12] bg-[#E84A27]/12 text-[#A82E12]",
  emulator: "border-[#141413] bg-[#EFECE3] text-[#141413]",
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

function buildEdgePath(from: NodeBox, to: NodeBox, curveOffset = 0): {
  d: string;
  labelX: number;
  labelY: number;
} {
  const dx = to.cx - from.cx;
  const dy = to.cy - from.cy;

  // Same row horizontal connection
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
    // Jump over intermediate column along top arc
    const arcY = from.y - 26 - Math.abs(curveOffset);
    return {
      d: `M ${from.cx} ${from.y} C ${from.cx} ${arcY}, ${to.cx} ${arcY}, ${to.cx} ${to.y}`,
      labelX: (from.cx + to.cx) / 2,
      labelY: arcY + 8,
    };
  }

  // Same column vertical connection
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

  // Diagonal across rows: connect bottom/top edge smoothly with cubic curve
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
  const prefersReducedMotion = useReducedMotion();
  const stageButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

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

  // Clean auto-play interval (stops automatically at last step or when reduced motion is active)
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

  // SVG Layout geometry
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
    // Center last row if incomplete for crisp visual balance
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

  // Detect parallel/bidirectional edge pairs so paths don't overlap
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
    currentIdx: number
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const nextIdx = (currentIdx + 1) % nodes.length;
      const next = nodes[nextIdx];
      if (next) {
        selectNode(next.id);
        stageButtonRefs.current[nextIdx]?.focus();
      }
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prevIdx = (currentIdx - 1 + nodes.length) % nodes.length;
      const prev = nodes[prevIdx];
      if (prev) {
        selectNode(prev.id);
        stageButtonRefs.current[prevIdx]?.focus();
      }
    }
  };

  const activeTraceCaption =
    traceStep >= 0 && dataFlow.length > 0
      ? dataFlow[Math.min(traceStep, dataFlow.length - 1)]
      : null;

  const arrowOutId = `arch-arrow-out-${uid}`;
  const arrowInId = `arch-arrow-in-${uid}`;
  const arrowMutedId = `arch-arrow-muted-${uid}`;

  return (
    <div className="rounded-sm border border-[#141413] bg-[#FAF8F4] p-4 sm:p-5">
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 border-b border-[#DAD6CC] pb-3.5 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
              Interactive Architecture Inspector
            </p>
            {scopeLabel && (
              <span
                className={`rounded-sm border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${scopeBadgeStyles[scopeTone]}`}
              >
                {scopeLabel}
              </span>
            )}
          </div>
          <p className="mt-1 font-sans text-sm font-bold text-[#141413] sm:text-base">
            {title}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Layer Filters */}
          {LAYERS.filter(
            (l) => l === "all" || nodes.some((n) => n.layer === l)
          ).map((layer) => (
            <button
              key={layer}
              type="button"
              onClick={() => setLayerFilter(layer)}
              aria-pressed={layerFilter === layer}
              className={`min-h-[30px] rounded-sm border px-2 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                layerFilter === layer
                  ? "border-[#141413] bg-[#141413] text-[#FAF8F4]"
                  : "border-[#DAD6CC] bg-[#F6F3EC] text-[#595751] hover:border-[#141413] hover:text-[#141413]"
              }`}
            >
              {layer}
            </button>
          ))}

          {/* View Mode Toggle (available everywhere so mobile can inspect SVG & desktop can open accordion) */}
          <button
            type="button"
            onClick={() =>
              setViewMode((prev) =>
                prev === "diagram" ? "accordion" : "diagram"
              )
            }
            className="ml-0.5 inline-flex min-h-[30px] items-center gap-1 rounded-sm border border-[#DAD6CC] bg-[#EFECE3] px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[#141413] transition-colors hover:border-[#141413]"
            aria-label={
              viewMode === "diagram"
                ? "Switch to step accordion view"
                : "Switch to interactive SVG view"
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
                <span className="hidden sm:inline">SVG Map</span>
              </>
            )}
          </button>

          {/* Trace Data Flow Button */}
          <button
            type="button"
            onClick={advanceTrace}
            className="inline-flex min-h-[32px] items-center gap-1.5 rounded-sm border border-[#E84A27] bg-[#B83214] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#FAF8F4] transition-colors hover:bg-[#99280F]"
          >
            <Play className="h-3 w-3" aria-hidden="true" />
            <span>
              {traceStep >= 0
                ? `Next (${traceStep + 1}/${orderedTraceIds.length})`
                : "Trace Data Flow"}
            </span>
          </button>

          {traceStep >= 0 && (
            <button
              type="button"
              onClick={resetTrace}
              aria-label="Reset pipeline trace"
              className="inline-flex min-h-[32px] items-center gap-1 rounded-sm border border-[#DAD6CC] bg-[#EFECE3] px-2 py-1 font-mono text-[11px] text-[#595751] transition-colors hover:border-[#141413] hover:text-[#141413]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Explicit Architecture Note (e.g. opt-in graph retrieval or simulated scope) */}
      {architectureNote && (
        <div className="mt-3 rounded-sm border border-[#DAD6CC] border-l-2 border-l-[#E84A27] bg-[#EFECE3] px-3 py-2 font-mono text-[11px] leading-relaxed text-[#141413]">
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
            className="mt-3 rounded-sm border border-[#141413] bg-[#141413] px-3.5 py-3 text-[#FAF8F4]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-[11px]">
                <span className="font-semibold text-[#C8F135]">
                  TRACE {String(traceStep + 1).padStart(2, "0")}/
                  {String(orderedTraceIds.length).padStart(2, "0")}
                </span>
                <span className="text-[#A39E93]" aria-hidden="true">·</span>
                <span className="font-semibold text-[#FAF8F4]">
                  {selected?.label}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={stepBackTrace}
                  aria-label="Previous trace step"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-[#2B2A27] bg-[#1E1D1B] text-[#FAF8F4] transition-colors hover:border-[#C8F135] hover:text-[#C8F135]"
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
                    className="inline-flex h-7 items-center gap-1 rounded-sm border border-[#2B2A27] bg-[#1E1D1B] px-2 font-mono text-[10px] text-[#C8F135] transition-colors hover:border-[#C8F135]"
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
                  className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-[#2B2A27] bg-[#1E1D1B] text-[#FAF8F4] transition-colors hover:border-[#C8F135] hover:text-[#C8F135]"
                >
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
            {activeTraceCaption && (
              <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#C8F135]">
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
                      ? "bg-[#C8F135]"
                      : i < traceStep
                        ? "bg-[#E84A27]"
                        : "bg-[#2B2A27] hover:bg-[#5E5C57]"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accessible Stage Selector Strip (keyboard & screen-reader primary interface) */}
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
              onKeyDown={(e) => handleStageKeyDown(e, idx)}
              aria-pressed={isSelected}
              className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-[10px] transition-all ${
                isSelected
                  ? "border-[#141413] bg-[#141413] text-[#FAF8F4]"
                  : isOut
                    ? "border-[#E84A27] bg-[#E84A27]/10 text-[#A82E12]"
                    : isIn
                      ? "border-[#141413] bg-[#EFECE3] text-[#141413]"
                      : "border-[#DAD6CC] bg-[#F6F3EC] text-[#595751] hover:border-[#141413] hover:text-[#141413]"
              } ${dimmed ? "opacity-40" : "opacity-100"}`}
            >
              <span
                className={
                  isSelected
                    ? "font-semibold text-[#C8F135]"
                    : "text-[#595751]"
                }
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="font-semibold">{node.label}</span>
              {!isSelected && isIn && (
                <span className="rounded-xs bg-[#141413] px-1 text-[9px] text-[#FAF8F4]">
                  IN
                </span>
              )}
              {!isSelected && isOut && (
                <span className="rounded-xs bg-[#B83214] px-1 text-[9px] text-[#FAF8F4]">
                  OUT
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Desktop Interactive SVG Schematic (purely visual; HTML stage strip above owns keyboard/AT focus) */}
      {viewMode === "diagram" && (
        <div className="mt-3.5 hidden md:block">
          <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] text-[#595751]">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-[2px] w-4 bg-[#E84A27]" aria-hidden="true" />
              Outbound from selected
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-[2px] w-4 bg-[#141413]" aria-hidden="true" />
              Inbound to selected
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-0 w-4 border-t-[1.5px] border-dashed border-[#595751]" aria-hidden="true" />
              Conditional / Opt-in
            </span>
          </div>

          <div className="overflow-x-auto rounded-sm border border-[#DAD6CC] bg-[#F6F3EC] p-2">
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="h-auto w-full min-w-[600px]"
              aria-hidden="true"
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
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#E84A27" />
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
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#141413" />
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
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#8C8981" />
                </marker>
              </defs>

              {/* Subtle drafting grid ticks */}
              {Array.from({ length: Math.ceil(svgW / 40) }).map((_, i) => (
                <line
                  key={`v-${i}`}
                  x1={i * 40}
                  y1={0}
                  x2={i * 40}
                  y2={svgH}
                  stroke="#DAD6CC"
                  strokeWidth="0.5"
                  opacity="0.45"
                />
              ))}
              {Array.from({ length: Math.ceil(svgH / 40) }).map((_, i) => (
                <line
                  key={`h-${i}`}
                  x1={0}
                  y1={i * 40}
                  x2={svgW}
                  y2={i * 40}
                  stroke="#DAD6CC"
                  strokeWidth="0.5"
                  opacity="0.45"
                />
              ))}

              {/* Edge-to-edge Connectors */}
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
                    edge.label &&
                      /opt-in|gated|if /i.test(edge.label)
                  );

                const { d, labelX, labelY } = buildEdgePath(
                  from,
                  to,
                  curveOffset
                );

                const strokeColor = isOutbound
                  ? "#E84A27"
                  : isInbound
                    ? "#141413"
                    : "#9E9A90";
                const markerEnd = isOutbound
                  ? `url(#${arrowOutId})`
                  : isInbound
                    ? `url(#${arrowInId})`
                    : `url(#${arrowMutedId})`;

                return (
                  <g
                    key={`${edge.from}-${edge.to}-${idx}`}
                    style={{
                      opacity: isConnected ? 1 : 0.28,
                      transition: "opacity 220ms ease",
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
                          "stroke 220ms ease, stroke-width 220ms ease",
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
                              ? "#B83214"
                              : isInbound
                                ? "#141413"
                                : "#FAF8F4"
                          }
                          stroke={
                            isOutbound
                              ? "#E84A27"
                              : isInbound
                                ? "#141413"
                                : "#DAD6CC"
                          }
                          strokeWidth="0.9"
                        />
                        <text
                          x={labelX}
                          y={labelY + 3}
                          textAnchor="middle"
                          fill={
                            isOutbound
                              ? "#FAF8F4"
                              : isInbound
                                ? "#C8F135"
                                : "#595751"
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

              {/* Clickable Stage Nodes */}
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
                  ? "#E84A27"
                  : isOut
                    ? "#E84A27"
                    : isIn
                      ? "#141413"
                      : layerStyles[node.layer].stroke;

                const nodeOpacity = layerDimmed
                  ? 0.22
                  : isRelated
                    ? 1
                    : 0.62;

                const firstFile = node.fileRefs?.[0];

                return (
                  <g
                    key={node.id}
                    onClick={() => selectNode(node.id)}
                    style={{
                      cursor: "pointer",
                      opacity: nodeOpacity,
                      transition: "opacity 220ms ease",
                    }}
                  >
                    <rect
                      x={pos.x}
                      y={pos.y}
                      width={pos.w}
                      height={pos.h}
                      rx={3}
                      fill={
                        isSelected
                          ? "#141413"
                          : node.isOptional
                            ? "#EFECE3"
                            : "#FAF8F4"
                      }
                      stroke={strokeColor}
                      strokeWidth={isSelected ? 2.5 : isIn || isOut ? 1.9 : 1.2}
                      strokeDasharray={
                        node.isOptional && !isSelected ? "4 3" : undefined
                      }
                      style={{
                        transition:
                          "fill 200ms ease, stroke 200ms ease, stroke-width 200ms ease",
                      }}
                    />

                    {/* Top metadata line */}
                    <text
                      x={pos.x + 12}
                      y={pos.y + 19}
                      fill={
                        isSelected
                          ? "#C8F135"
                          : layerStyles[node.layer].labelColor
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
                          fill={isOut ? "#B83214" : "#141413"}
                        />
                        <text
                          x={pos.x + pos.w - 26}
                          y={pos.y + 18}
                          textAnchor="middle"
                          fill={isOut ? "#FAF8F4" : "#C8F135"}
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
                      fill={isSelected ? "#FAF8F4" : "#141413"}
                      fontSize="12.5"
                      fontWeight="700"
                    >
                      {truncateText(node.label, 25)}
                    </text>

                    {/* Node Sublabel */}
                    <text
                      x={pos.x + 12}
                      y={pos.y + 57}
                      fill={isSelected ? "#C9C6BE" : "#595751"}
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
                        fill={isSelected ? "#C8F135" : "#595751"}
                        fontSize="8.6"
                        fontFamily="monospace"
                      >
                        {truncateText(firstFile, 33)}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}

      {/* Accessible Accordion View (Primary on mobile, toggleable on desktop) */}
      <div
        className={`mt-3.5 space-y-2 ${
          viewMode === "diagram" ? "md:hidden" : "block"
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
              className={`rounded-sm border transition-colors ${
                isOpen
                  ? "border-[#141413] bg-[#EFECE3]"
                  : "border-[#DAD6CC] bg-[#F6F3EC]"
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
                    <span className="font-semibold text-[#A82E12]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`rounded-xs border px-1.5 py-0.5 uppercase ${layerStyles[node.layer].badge}`}
                    >
                      {node.layer}
                    </span>
                    {node.isOptional && (
                      <span className="rounded-xs border border-dashed border-[#595751] px-1.5 py-0.5 uppercase text-[#595751]">
                        OPT-IN
                      </span>
                    )}
                  </div>
                  <span className="mt-1 block font-sans text-sm font-bold text-[#141413]">
                    {node.label}
                  </span>
                  <span className="block font-mono text-[11px] text-[#595751]">
                    {node.sublabel}
                  </span>
                </div>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-[#141413] transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="space-y-2.5 border-t border-[#DAD6CC] px-3.5 pb-3.5 pt-2.5 text-xs"
                >
                  <p className="leading-relaxed text-[#141413]/90">
                    {node.responsibility}
                  </p>
                  {node.fileRefs && node.fileRefs.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {node.fileRefs.map((ref) => (
                        <span
                          key={ref}
                          className="inline-flex items-center gap-1 rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] px-2 py-0.5 font-mono text-[10px] text-[#141413]"
                        >
                          <FileCode2 className="h-3 w-3 text-[#A82E12]" aria-hidden="true" />
                          {ref}
                        </span>
                      ))}
                    </div>
                  )}
                  {node.note && (
                    <p className="font-mono text-[10px] text-[#A82E12]">
                      Note: {node.note}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-3 border-t border-[#DAD6CC] pt-2 font-mono text-[10px] text-[#595751]">
                    <span>
                      <strong className="text-[#141413]">In:</strong>{" "}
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
                      <strong className="text-[#141413]">Out:</strong>{" "}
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

      {/* Selected Stage Responsibility Inspector (Desktop detail sheet) */}
      {selected && (
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={prefersReducedMotion ? false : { opacity: 0.35, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0.25 }}
            transition={{ duration: 0.18 }}
            className="mt-4 hidden rounded-sm border border-[#DAD6CC] bg-[#EFECE3] p-4 text-xs md:block"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[#141413]">
                  Stage:{" "}
                  <strong className="text-[#A82E12]">{selected.label}</strong>
                </span>
                <span
                  className={`rounded-xs border px-1.5 py-0.5 text-[10px] font-semibold uppercase ${layerStyles[selected.layer].badge}`}
                >
                  {selected.layer}
                </span>
                {selected.isOptional && (
                  <span className="rounded-xs border border-dashed border-[#595751] px-1.5 py-0.5 text-[10px] uppercase text-[#595751]">
                    Opt-In / Disabled by Default
                  </span>
                )}
              </div>
              <span className="text-[11px] font-semibold text-[#595751]">
                {selected.sublabel}
              </span>
            </div>

            <p className="mt-2 leading-relaxed text-[#141413]/90">
              {selected.responsibility}
            </p>

            {selected.fileRefs && selected.fileRefs.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#595751]">
                  Verified Files:
                </span>
                {selected.fileRefs.map((ref) => (
                  <span
                    key={ref}
                    className="inline-flex items-center gap-1 rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] px-2 py-0.5 font-mono text-[10px] text-[#141413]"
                  >
                    <FileCode2 className="h-3 w-3 text-[#A82E12]" aria-hidden="true" />
                    {ref}
                  </span>
                ))}
              </div>
            )}

            {selected.note && (
              <p className="mt-2.5 rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] px-2.5 py-1.5 font-mono text-[11px] text-[#A82E12]">
                {selected.note}
              </p>
            )}

            <div className="mt-3 grid gap-3 border-t border-[#DAD6CC] pt-3 font-mono text-[11px] sm:grid-cols-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-semibold text-[#141413]">Inbound:</span>
                {incoming.length > 0 ? (
                  incoming.map((e, i) => {
                    const fromNode = nodes.find((n) => n.id === e.from);
                    return (
                      <button
                        key={`in-${e.from}-${i}`}
                        type="button"
                        onClick={() => selectNode(e.from)}
                        className="rounded-sm border border-[#141413] bg-[#FAF8F4] px-2 py-0.5 text-[10px] text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#C8F135]"
                      >
                        {fromNode?.label ?? e.from}
                        {e.label ? ` (${e.label})` : ""}
                      </button>
                    );
                  })
                ) : (
                  <span className="text-[#595751]">System Entry</span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-semibold text-[#141413]">Outbound:</span>
                {outgoing.length > 0 ? (
                  outgoing.map((e, i) => {
                    const toNode = nodes.find((n) => n.id === e.to);
                    return (
                      <button
                        key={`out-${e.to}-${i}`}
                        type="button"
                        onClick={() => selectNode(e.to)}
                        className="rounded-sm border border-[#A82E12] bg-[#FAF8F4] px-2 py-0.5 text-[10px] text-[#A82E12] transition-colors hover:border-[#E84A27] hover:bg-[#B83214] hover:text-[#FAF8F4]"
                      >
                        {toNode?.label ?? e.to}
                        {e.label ? ` (${e.label})` : ""}
                      </button>
                    );
                  })
                ) : (
                  <span className="text-[#595751]">Terminal Output / Sink</span>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
