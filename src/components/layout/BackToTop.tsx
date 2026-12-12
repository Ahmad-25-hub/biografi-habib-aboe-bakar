"use client";

import { useLenis } from "lenis/react";

export function BackToTop() {
  const lenis = useLenis();
  return (
    <button
      type="button"
      onClick={() => {
        if (lenis) lenis.scrollTo(0, { duration: 1.6 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      className="label-mono group inline-flex items-center gap-3 text-ivory/70 transition-colors hover:text-ivory"
    >
      Kembali ke atas
      <span
        aria-hidden="true"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/25 transition-all duration-500 ease-cine group-hover:-translate-y-1 group-hover:border-gold group-hover:text-gold"
      >
        ↑
      </span>
    </button>
  );
}
