"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Bilah tipis di tepi atas layar yang menunjukkan kemajuan membaca artikel. */
export function ReadingProgress({ target }: { target: string }) {
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = document.getElementById(target);
    if (!el || !bar.current) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 60%",
      end: "bottom bottom",
      onUpdate: (self) => gsap.set(bar.current, { scaleX: self.progress }),
    });
    return () => st.kill();
  });

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-orange" />
    </div>
  );
}
