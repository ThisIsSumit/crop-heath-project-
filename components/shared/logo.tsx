import { cn } from "@/lib/utils";

/** Brand mark: a leaf inside a fruit outline. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-10", className)} aria-hidden focusable="false">
      <rect width="40" height="40" rx="12" fill="#174D35" />
      <path d="M20 13.5c-1-2.6-3.1-4-5.6-4.2" stroke="#E8C66A" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path
        d="M20 14.2c2.4-1.6 5.6-1.6 7.8.4 2.6 2.4 2.8 6.6 1 10.4-1.8 3.8-4.8 6.4-8.8 6.4s-7-2.6-8.8-6.4c-1.8-3.8-1.6-8 1-10.4 2.2-2 5.4-2 7.8-.4Z"
        fill="#6D9F58"
      />
      <path d="M20 17v10.5M20 21.5l3.2-2.6M20 24.6l-3-2.4" stroke="#F8F8F1" strokeWidth="1.7" strokeLinecap="round" fill="none" />
    </svg>
  );
}
