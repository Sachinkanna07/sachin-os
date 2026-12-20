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

const layerStyles: Record<
  ArchitectureNode["layer"],
  { stroke: string; badge: string; labelColor: string }
> = {
  client: { stroke: "#E84A27", badge: "text-[#C93818]", labelColor: "#C93818" },
  core: { stroke: "#141413", badge: "text-[#141413]", labelColor: "#141413" },
  data: { stroke: "#5E5C57", badge: "text-[#5E5C57]", labelColor: "#5E5C57" },
  external: { stroke: "#8A6D1D", badge: "text-[#7A5E14]", labelColor: "#7A5E14" },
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
    <div className="rounded-sm border border-[#141413] bg-[#FAF8F4] p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#DAD6CC] pb-3.5">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C93818]">
            Interactive System Architecture · Click Any Stage
          </p>
          <p className="mt-0.5 font-sans text-sm font-bold text-[#141413]">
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
              className={`rounded-sm border px-2 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                layerFilter === layer
                  ? "border-[#141413] bg-[#141413] text-[#FAF8F4]"
                  : "border-[#DAD6CC] bg-[#F6F3EC] text-[#5E5C57] hover:border-[#141413] hover:text-[#141413]"
              }`}
            >
              {layer}
            </button>
          ))}
          <button
            type="button"
            onClick={advanceTrace}
            className="ml-1 inline-flex min-h-[32px] items-center gap-1.5 rounded-sm border border-[#C93818] bg-[#E84A27] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#FAF8F4] transition-colors hover:bg-[#C93818]"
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
              className="inline-flex min-h-[32px] items-center gap-1 rounded-sm border border-[#DAD6CC] bg-[#EFECE3] px-2 py-1 font-mono text-[11px] text-[#5E5C57] hover:border-[#141413] hover:text-[#141413]"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Original Interactive SVG Graph on Drafting Paper Canvas */}
      <div className="overflow-x-auto rounded-sm border border-[#DAD6CC] bg-[#F6F3EC] p-2">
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
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#E84A27" opacity="0.9" />
            </marker>
            <marker
              id="arch-arrow-muted"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#77756F" opacity="0.7" />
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
                  stroke={isActiveEdge ? "#E84A27" : "#A39F96"}
                  strokeWidth={isActiveEdge ? 2.4 : 1.2}
                  strokeDasharray={isActiveEdge ? "6 4" : "4 3"}
                  className={isActiveEdge ? "svg-flow-line" : undefined}
                  markerEnd={
                    isActiveEdge ? "url(#arch-arrow)" : "url(#arch-arrow-muted)"
                  }
                />
                {edge.label && (
                  <g>
                    <rect
                      x={midX - edge.label.length * 3.1 - 5}
                      y={midY - 14}
                      width={edge.label.length * 6.2 + 10}
                      height={14}
                      rx={2}
                      fill="#FAF8F4"
                      stroke="#DAD6CC"
                      strokeWidth="0.8"
                    />
                    <text
                      x={midX}
                      y={midY - 4}
                      textAnchor="middle"
                      fill={isActiveEdge ? "#C93818" : "#5E5C57"}
                      fontSize="9.5"
                      fontFamily="monospace"
                      fontWeight={isActiveEdge ? "600" : "400"}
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
            const dimmed = layerFilter !== "all" && node.layer !== layerFilter;
            const strokeColor = isSelected
              ? "#E84A27"
              : layerStyles[node.layer].stroke;
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                opacity={dimmed ? 0.28 : 1}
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
                  rx={3}
                  fill={isSelected ? "#141413" : "#FAF8F4"}
                  stroke={strokeColor}
                  strokeWidth={isSelected ? 2.4 : 1.2}
                />
                <text
                  x={pos.x + 12}
                  y={pos.y + 20}
                  fill={isSelected ? "#C8F135" : layerStyles[node.layer].labelColor}
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  {`0${idx + 1} · ${node.layer.toUpperCase()}`}
                </text>
                <text
                  x={pos.x + 12}
                  y={pos.y + 41}
                  fill={isSelected ? "#FAF8F4" : "#141413"}
                  fontSize="13"
                  fontWeight="700"
                >
                  {node.label}
                </text>
                <text
                  x={pos.x + 12}
                  y={pos.y + 59}
                  fill={isSelected ? "#C9C6BE" : "#5E5C57"}
                  fontSize="10"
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
            transition={{ duration: 0.18 }}
            className="mt-4 rounded-sm border border-[#DAD6CC] bg-[#EFECE3] p-4 text-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
              <span className="text-[#141413]">
                Stage:{" "}
                <strong className="text-[#C93818]">{selected.label}</strong>
              </span>
              <span className={`font-semibold ${layerStyles[selected.layer].badge}`}>
                {selected.sublabel}
              </span>
            </div>
            <p className="mt-2 leading-relaxed text-[#141413]/90">
              {selected.responsibility}
            </p>
            <div className="mt-3 flex flex-wrap gap-5 border-t border-[#DAD6CC] pt-2.5 font-mono text-[11px] text-[#5E5C57]">
              <div>
                <span className="font-semibold text-[#141413]">Inbound:</span>{" "}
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
                <span className="font-semibold text-[#141413]">Outbound:</span>{" "}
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
        <div className="mt-3 rounded-sm border border-[#141413] bg-[#141413] px-3.5 py-2.5 font-mono text-[11px] text-[#C8F135]">
          {dataFlow[Math.min(traceStep, dataFlow.length - 1)]}
        </div>
      )}
    </div>
  );
}
