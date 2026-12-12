import { cn } from "@/lib/cn";

/** Monogram berbentuk lengkung (arch) — motif visual utama situs. */
export function ArchMark({ className, strokeWidth = 1.25 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      className={cn("shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M1.5 31.5V12.5a10.5 10.5 0 0 1 21 0v19" />
      <path d="M6.5 31.5V13.5a5.5 5.5 0 0 1 11 0v18" />
      <path d="M12 3.2v3.6" strokeLinecap="round" />
    </svg>
  );
}
