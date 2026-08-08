"use client";

import { useReducedMotion } from "framer-motion";

/** Shared motion helpers that respect prefers-reduced-motion */
export function useMotionSafe() {
  const reduce = useReducedMotion();
  return {
    reduce: !!reduce,
    fadeUp: (delay = 0) =>
      reduce
        ? { initial: false as const, animate: { opacity: 1 }, transition: { duration: 0 } }
        : {
            initial: { opacity: 0, y: 24 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.55, delay },
          },
    fadeInView: (delay = 0) =>
      reduce
        ? {
            initial: false as const,
            whileInView: { opacity: 1 },
            viewport: { once: true },
            transition: { duration: 0 },
          }
        : {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, margin: "-60px" },
            transition: { duration: 0.5, delay },
          },
  };
}
