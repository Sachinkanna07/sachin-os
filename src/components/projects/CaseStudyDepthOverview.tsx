"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { TechnicalDepth } from "@/data/projects";
import { useSafeReducedMotion } from "@/components/motion/MotionPrimitives";
import { VariableText } from "@/components/motion/TypographyPrimitives";

export function CaseStudyDepthOverview({
  depthDescriptions,
}: {
  depthDescriptions: Record<TechnicalDepth, string>;
}) {
  const [depth, setDepth] = useState<TechnicalDepth>("systems");
  const prefersReduced = useSafeReducedMotion();

  return (
    <div className="swiss-surface-paper p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CBD2DF] pb-3.5">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
          Technical Depth Summary
        </span>
        <div
          role="group"
          aria-label="Select technical explanation depth"
          className="inline-flex rounded border border-[#CBD2DF] bg-[#E8ECF2] p-0.5 font-mono text-[11px]"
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
                className={`relative min-h-[34px] rounded px-3 py-1.5 transition-colors ${
                  selected
                    ? "text-[#FFFFFF]"
                    : "text-[#46505E] hover:text-[#0F141C]"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="case-depth-tab-pill"
                    transition={{
                      duration: prefersReduced ? 0 : 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0 rounded bg-[#0F141C]"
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
        initial={prefersReduced ? false : { opacity: 0.72, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReduced ? 0 : 0.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mt-4 max-w-3xl text-sm leading-relaxed text-[#0F141C]"
      >
        {depthDescriptions[depth]}
      </motion.p>
    </div>
  );
}
