import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formats a 0–1 value as a whole percentage, e.g. 0.784 → "78%". */
export function formatPercent(value: number) {
  return `${Math.round(value * 100)}%`;
}
