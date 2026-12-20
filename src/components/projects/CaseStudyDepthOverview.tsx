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
    <div className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DAD6CC] pb-3.5">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
          Technical Depth Summary
        </span>
        <div
          role="group"
          aria-label="Select technical explanation depth"
          className="inline-flex rounded-sm border border-[#DAD6CC] bg-[#EFECE3] p-0.5 font-mono text-[11px]"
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
              className={`rounded-sm px-3 py-1.5 transition-colors ${
                depth === id
                  ? "bg-[#141413] text-[#FAF8F4]"
                  : "text-[#5E5C57] hover:text-[#141413]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#141413]/90">
        {depthDescriptions[depth]}
      </p>
    </div>
  );
}
