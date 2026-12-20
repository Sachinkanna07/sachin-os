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
        transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[1.5px] origin-left bg-[#E84A27] motion-reduce:hidden print:hidden"
      />
      {/* Blur-fade route entrance; clears transform/filter at rest for sticky & GSAP pin safety */}
      <motion.div
        initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
        animate={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transitionEnd: { filter: "none", transform: "none" },
        }}
        transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
