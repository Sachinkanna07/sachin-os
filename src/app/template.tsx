"use client";

import { type ReactNode } from "react";
import { motion } from "motion/react";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export default function Template({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      {/* Hairline editorial wipe on route entry (CSS-hidden under reduced motion) */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0.9 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[1.5px] origin-left bg-[#E84A27] motion-reduce:hidden print:hidden"
      />
      {/* Identical SSR/Client DOM tree using GPU-only transform+opacity; <MotionConfig reducedMotion="user"> handles reduced motion without hydration mismatch */}
      <motion.div
        initial={{ opacity: 0.92, y: 6 }}
        animate={{
          opacity: 1,
          y: 0,
          transitionEnd: { transform: "none" },
        }}
        transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
