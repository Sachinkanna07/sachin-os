"use client";

import { useState } from "react";
import type { TechnicalDepth } from "@/data/projects";

export function CaseStudyDepthOverview({
  depthDescriptions,
}: {
  depthDescriptions: Record<TechnicalDepth, string>;
}) {
  const [depth, setDepth] = useState<TechnicalDepth>("systems");

  return (
    <div className="rounded-xl border border-[#263449] bg-[#0E1625] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#263449] pb-3">
        <span className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
          Technical Depth Summary
        </span>
        <div
          role="group"
          aria-label="Select technical explanation depth"
          className="inline-flex rounded-lg border border-[#263449] bg-[#080D18] p-0.5 font-mono text-[11px]"
        >
          {(
            [
              ["brief", "Brief Overview"],
              ["systems", "Systems Design"],
              ["deep", "Deep Internals"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setDepth(id)}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                depth === id
                  ? "bg-[#121D2E] text-[#67E8F9]"
                  : "text-[#9AA9BD] hover:text-[#F8FAFC]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
        {depthDescriptions[depth]}
      </p>
    </div>
  );
}
