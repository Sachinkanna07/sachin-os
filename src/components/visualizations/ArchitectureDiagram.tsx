"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Play, RotateCcw } from "lucide-react";
import type { ArchitectureEdge, ArchitectureNode } from "@/data/projects";

const LAYERS: ("all" | ArchitectureNode["layer"])[] = [
  "all",
  "client",
  "core",
  "data",
  "external",
];

const layerColors: Record<
  ArchitectureNode["layer"],
  { stroke: string; badge: string; dot: string }
> = {
  client: { stroke: "#67E8F9", badge: "text-[#67E8F9]", dot: "bg-[#67E8F9]" },
  core: { stroke: "#A78BFA", badge: "text-[#EDE9FE]", dot: "bg-[#A78BFA]" },
  data: { stroke: "#4ADE80", badge: "text-[#4ADE80]", dot: "bg-[#4ADE80]" },
  external: { stroke: "#FBBF24", badge: "text-amber-300", dot: "bg-amber-400" },
};

export function ArchitectureDiagram({
  title,
  nodes,
  edges,
  dataFlow = [],
}: {
  title: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  dataFlow?: string[];
}) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? "");
  const [traceStep, setTraceStep] = useState<number>(-1);
  const [layerFilter, setLayerFilter] = useState<"all" | ArchitectureNode["layer"]>("all");

  const activeNodeId =
    traceStep >= 0 && traceStep < nodes.length ? nodes[traceStep].id : selectedId;

  const selected = nodes.find((n) => n.id === activeNodeId) ?? nodes[0];
  const outgoing = edges.filter((e) => e.from === selected?.id);
  const incoming = edges.filter((e) => e.to === selected?.id);

  // Compute deterministic grid coordinates for an interactive SVG diagram
  const cols = Math.min(3, Math.max(2, Math.ceil(nodes.length / 2)));
  const boxW = 210;
  const boxH = 74;
  const gapX = 48;
  const gapY = 56;
  const padX = 20;
  const padY = 20;
  const rows = Math.ceil(nodes.length / cols);
  const svgW = padX * 2 + cols * boxW + (cols - 1) * gapX;
  const svgH = padY * 2 + rows * boxH + (rows - 1) * gapY;

  const coords = new Map<string, { x: number; y: number; cx: number; cy: number }>();
  nodes.forEach((n, idx) => {
    const r = Math.floor(idx / cols);
    const c = idx % cols;
    const x = padX + c * (boxW + gapX);
    const y = padY + r * (boxH + gapY);
    coords.set(n.id, { x, y, cx: x + boxW / 2, cy: y + boxH / 2 });
  });

  const advanceTrace = () => {
    setTraceStep((prev) => (prev + 1 >= nodes.length ? 0 : prev + 1));
  };

  return (
    <div className="rounded-xl border border-[#263449] bg-[#080D18]/95 p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#263449] pb-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#67E8F9]">
            Interactive System Architecture (Click any stage)
          </p>
          <p className="text-sm font-medium text-[#F8FAFC]">{title}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {LAYERS.filter(
            (l) => l === "all" || nodes.some((n) => n.layer === l)
          ).map((layer) => (
            <button
              key={layer}
              type="button"
              onClick={() => setLayerFilter(layer)}
              className={`rounded-md border px-2 py-1 font-mono text-[10px] uppercase transition-colors ${
                layerFilter === layer
                  ? "border-[#67E8F9]/60 bg-[#101B2E] text-[#67E8F9]"
                  : "border-[#1F2D42] bg-[#0C1424] text-[#9AA9BD] hover:text-[#F8FAFC]"
              }`}
            >
              {layer}
            </button>
          ))}
          <button
            type="button"
            onClick={advanceTrace}
            className="ml-1 inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-[#67E8F9]/50 bg-[#67E8F9]/10 px-2.5 py-1 font-mono text-[11px] text-[#67E8F9] hover:bg-[#67E8F9]/20"
          >
            <Play className="h-3 w-3" />
            <span>
              {traceStep >= 0
                ? `Next Stage (${traceStep + 1}/${nodes.length})`
                : "Trace Data Flow"}
            </span>
          </button>
          {traceStep >= 0 && (
            <button
              type="button"
              onClick={() => setTraceStep(-1)}
              aria-label="Reset pipeline trace"
              className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-[#263449] bg-[#0E1625] px-2 py-1 font-mono text-[11px] text-[#9AA9BD] hover:text-[#F8FAFC]"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Original Interactive SVG Graph */}
      <div className="overflow-x-auto rounded-lg border border-[#263449]/70 bg-[#0E1625]/70 p-2">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="h-auto w-full min-w-[540px]"
          role="img"
          aria-label={`Interactive SVG architecture diagram for ${title}`}
        >
          <defs>
            <marker
              id="arch-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#67E8F9" opacity="0.8" />
            </marker>
          </defs>

          {/* Edges */}
          {edges.map((edge, idx) => {
            const from = coords.get(edge.from);
            const to = coords.get(edge.to);
            if (!from || !to) return null;
            const isActiveEdge =
              edge.from === selected?.id || edge.to === selected?.id;
            const midX = (from.cx + to.cx) / 2;
            const midY = (from.cy + to.cy) / 2;
            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <line
                  x1={from.cx}
                  y1={from.cy}
                  x2={to.cx}
                  y2={to.cy}
                  stroke={isActiveEdge ? "#67E8F9" : "#334766"}
                  strokeWidth={isActiveEdge ? 2.2 : 1.2}
                  strokeDasharray={isActiveEdge ? "6 4" : "4 3"}
                  className={isActiveEdge ? "svg-flow-line" : undefined}
                  markerEnd="url(#arch-arrow)"
                />
                {edge.label && (
                  <text
                    x={midX}
                    y={midY - 6}
                    textAnchor="middle"
                    fill="#9AA9BD"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {edge.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Clickable Stage Nodes */}
          {nodes.map((node, idx) => {
            const pos = coords.get(node.id);
            if (!pos) return null;
            const isSelected = node.id === selected?.id;
            const dimmed = layerFilter !== "all" && node.layer !== layerFilter;
            const strokeColor = isSelected
              ? "#67E8F9"
              : layerColors[node.layer].stroke;
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                opacity={dimmed ? 0.32 : 1}
                onClick={() => {
                  setTraceStep(-1);
                  setSelectedId(node.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setTraceStep(-1);
                    setSelectedId(node.id);
                  }
                }}
                style={{ cursor: "pointer" }}
                aria-label={`Inspect ${node.label}`}
              >
                <rect
                  x={pos.x}
                  y={pos.y}
                  width={boxW}
                  height={boxH}
                  rx={10}
                  fill={isSelected ? "#16243A" : "#121D2E"}
                  stroke={strokeColor}
                  strokeWidth={isSelected ? 2.2 : 1.2}
                />
                <text
                  x={pos.x + 12}
                  y={pos.y + 20}
                  fill={strokeColor}
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {`0${idx + 1} · ${node.layer.toUpperCase()}`}
                </text>
                <text
                  x={pos.x + 12}
                  y={pos.y + 41}
                  fill="#F8FAFC"
                  fontSize="13"
                  fontWeight="700"
                >
                  {node.label}
                </text>
                <text
                  x={pos.x + 12}
                  y={pos.y + 59}
                  fill="#9AA9BD"
                  fontSize="10.5"
                  fontFamily="monospace"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Stage Responsibility Inspector */}
      {selected && (
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0.25, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.2 }}
            className="mt-4 rounded-lg border border-[#263449] bg-[#121D2E]/90 p-3.5 text-xs"
          >
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
            <span className="text-[#F8FAFC]">
              Stage:{" "}
              <strong className="text-[#67E8F9]">{selected.label}</strong>
            </span>
            <span className={layerColors[selected.layer].badge}>
              {selected.sublabel}
            </span>
          </div>
          <p className="mt-2 leading-relaxed text-[#CBD5E1]">
            {selected.responsibility}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-4 border-t border-[#263449]/70 pt-2 font-mono text-[11px] text-[#9AA9BD]">
            <div>
              <span className="text-[#F8FAFC]">Inbound:</span>{" "}
              {incoming.length > 0
                ? incoming
                    .map(
                      (e) =>
                        `${nodes.find((n) => n.id === e.from)?.label ?? e.from}${e.label ? ` (${e.label})` : ""}`
                    )
                    .join(", ")
                : "System Entry"}
            </div>
            <div>
              <span className="text-[#F8FAFC]">Outbound:</span>{" "}
              {outgoing.length > 0
                ? outgoing
                    .map(
                      (e) =>
                        `${nodes.find((n) => n.id === e.to)?.label ?? e.to}${e.label ? ` (${e.label})` : ""}`
                    )
                    .join(", ")
                : "Terminal Output / Sink"}
            </div>
          </div>
          </motion.div>
        </AnimatePresence>
      )}

      {dataFlow.length > 0 && traceStep >= 0 && (
        <div className="mt-3 rounded-lg border border-[#67E8F9]/30 bg-[#0E1625] px-3.5 py-2.5 font-mono text-[11px] text-[#67E8F9]">
          {dataFlow[Math.min(traceStep, dataFlow.length - 1)]}
        </div>
      )}
    </div>
  );
}
