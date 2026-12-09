"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Honour the operating system's "reduce motion" setting for every animation. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
