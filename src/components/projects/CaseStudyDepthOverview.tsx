"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { TechnicalDepth } from "@/data/projects";
import { VariableText } from "@/components/motion/TypographyPrimitives";

export function CaseStudyDepthOverview({
  depthDescriptions,
}: {
  depthDescriptions: Record<TechnicalDepth, string>;
}) {
  const [depth, setDepth] = useState<TechnicalDepth>("systems");
  const prefersReduced = useReducedMotion();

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
          ).map(([id, label]) => {
            const selected = depth === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={selected}
                onClick={() => setDepth(id)}
                className={`relative rounded-sm px-3 py-1.5 transition-colors ${
                  selected
                    ? "text-[#FAF8F4]"
                    : "text-[#5E5C57] hover:text-[#141413]"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="case-depth-tab-pill"
                    transition={{
                      duration: prefersReduced ? 0 : 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0 rounded-sm bg-[#141413]"
                    aria-hidden="true"
                  />
                )}
                <VariableText
                  active={selected}
                  weightShift
                  className="relative z-10"
                >
                  {label}
                </VariableText>
              </button>
            );
          })}
        </div>
      </div>
      <motion.p
        key={depth}
        initial={prefersReduced ? false : { opacity: 0.68, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReduced ? 0 : 0.22,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mt-4 max-w-3xl text-sm leading-relaxed text-[#141413]/90"
      >
        {depthDescriptions[depth]}
      </motion.p>
    </div>
  );
}
