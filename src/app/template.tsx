"use client";

import { useEffect, useState, type ReactNode } from "react";
import { m } from "motion/react";
import { useSafeReducedMotion } from "@/components/motion/MotionPrimitives";

const SWISS_EASE = [0.22, 1, 0.36, 1] as const;

let hasInitialHydrated = false;

export default function Template({ children }: { children: ReactNode }) {
  const [animateEntry] = useState(() => hasInitialHydrated);
  const prefersReduced = useSafeReducedMotion();

  useEffect(() => {
    hasInitialHydrated = true;
  }, []);

  if (!animateEntry || prefersReduced) {
    return <div className="relative">{children}</div>;
  }

  return (
    <div className="relative">
      {/* Fast 280ms non-blocking 4-column Swiss shutter wipe + 2px Cobalt top line */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[85] motion-reduce:hidden print:hidden"
      >
        <m.div
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{ duration: 0.28, ease: SWISS_EASE }}
          className="h-[2px] w-full origin-left bg-[#0047FF]"
        />
        <div className="grid h-1.5 grid-cols-4 overflow-hidden">
          {[0, 1, 2, 3].map((colIdx) => (
            <m.span
              key={colIdx}
              initial={{ scaleX: 1, opacity: 0.95 }}
              animate={{ scaleX: 0, opacity: 0 }}
              transition={{
                duration: 0.28,
                delay: colIdx * 0.025,
                ease: SWISS_EASE,
              }}
              className={`origin-right ${
                colIdx % 2 === 0 ? "bg-[#0047FF]" : "bg-[#0F141C]"
              }`}
            />
          ))}
        </div>
      </div>

      <m.div
        initial={{ opacity: 0.94, y: 4 }}
        animate={{
          opacity: 1,
          y: 0,
          transitionEnd: { transform: "none" },
        }}
        transition={{ duration: 0.26, ease: SWISS_EASE }}
      >
        {children}
      </m.div>
    </div>
  );
}
