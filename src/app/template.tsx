"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

let hasInitialHydrated = false;

export default function Template({ children }: { children: ReactNode }) {
  const [animateEntry] = useState(() => hasInitialHydrated);

  useEffect(() => {
    hasInitialHydrated = true;
  }, []);

  if (!animateEntry) {
    return <div className="relative">{children}</div>;
  }

  return (
    <div className="relative">
      {/* Hairline vermilion ink-line wipe on client route entry (zero initial hydration cost) */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0.9 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left bg-[#E84A27] motion-reduce:hidden print:hidden"
      />
      <motion.div
        initial={{ opacity: 0.94, y: 5 }}
        animate={{
          opacity: 1,
          y: 0,
          transitionEnd: { transform: "none" },
        }}
        transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
