"use client";

import { useState } from "react";
import type { ArchitectureEdge, ArchitectureNode } from "@/data/projects";

const layerColors: Record<
  ArchitectureNode["layer"],
  { border: string; badge: string; dot: string }
> = {
  client: {
    border: "border-[#67E8F9]/45",
    badge: "text-[#67E8F9]",
    dot: "bg-[#67E8F9]",
  },
  core: {
    border: "border-[#8B5CF6]/45",
    badge: "text-[#C4B5FD]",
    dot: "bg-[#8B5CF6]",
  },
  data: {
    border: "border-emerald-400/40",
    badge: "text-emerald-300",
    dot: "bg-emerald-400",
  },
  external: {
    border: "border-amber-400/40",
    badge: "text-amber-300",
    dot: "bg-amber-400",
  },
};

export function ArchitectureDiagram({
  title,
  nodes,
  edges,
}: {
  title: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? "");
  const selected = nodes.find((n) => n.id === selectedId) ?? nodes[0];
  const outgoing = edges.filter((e) => e.from === selected?.id);
  const incoming = edges.filter((e) => e.to === selected?.id);

  return (
    <div className="rounded-xl border border-[#253247] bg-[#080D18]/90 p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#253247] pb-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#67E8F9]">
            Interactive Architecture Map
          </p>
          <p className="text-sm font-medium text-[#F8FAFC]">{title}</p>
        </div>
        <div className="flex flex-wrap gap-3 font-mono text-[10px] uppercase text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#67E8F9]" /> Entry / Client
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" /> Core Engine
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> Storage
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-400" /> Provider / External
          </span>
        </div>
      </div>

      {/* Responsive node pipeline flow */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {nodes.map((node, idx) => {
          const style = layerColors[node.layer];
          const isSelected = node.id === selected?.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={`group text-left rounded-lg border p-3 transition-all ${
                isSelected
                  ? "border-[#67E8F9] bg-[#152238] shadow-[0_0_0_1px_rgba(103,232,249,0.25)]"
                  : `${style.border} bg-[#111B2C]/70 hover:bg-[#111B2C]`
              }`}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase">
                <span className={style.badge}>
                  0{idx + 1} · {node.layer}
                </span>
                <span className={`h-2 w-2 rounded-full ${style.dot}`} />
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#F8FAFC]">
                {node.label}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-[#94A3B8]">
                {node.sublabel}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected node flow inspector */}
      {selected && (
        <div className="mt-4 rounded-lg border border-[#253247] bg-[#111B2C]/80 p-3.5 font-mono text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[#F8FAFC]">
              Selected Node:{" "}
              <strong className="text-[#67E8F9]">{selected.label}</strong>
            </span>
            <span className="text-[#94A3B8]">{selected.sublabel}</span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-4 text-[11px] text-[#94A3B8]">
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
        </div>
      )}
    </div>
  );
}
