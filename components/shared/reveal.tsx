"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

const EASE = [0.32, 0.72, 0, 1] as const;

/** Gentle fade up as content enters the viewport (respects reduced motion via MotionConfig). */
export function Reveal({ delay = 0, y = 28, ...props }: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      {...props}
    />
  );
}

/** Same reveal for list items, so lists keep valid <ul>/<ol> markup. */
export function RevealLi({ delay = 0, y = 28, ...props }: HTMLMotionProps<"li"> & { delay?: number; y?: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      {...props}
    />
  );
}
