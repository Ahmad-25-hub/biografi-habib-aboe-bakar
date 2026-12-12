"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const FROM = {
  up: "inset(100% 0% 0% 0%)",
  down: "inset(0% 0% 100% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
} as const;

type Props = {
  children: ReactNode;
  className?: string;
  direction?: keyof typeof FROM;
  delay?: number;
  start?: string;
};

/**
 * Membuka konten (biasanya gambar) dengan transisi clip-path.
 * Elemen anak bertanda [data-mask-media] ikut mengecil dari skala 1,25.
 */
export function MaskReveal({ children, className, direction = "up", delay = 0, start = "top 82%" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ delay, scrollTrigger: { trigger: el, start, once: true } });
        tl.fromTo(el, { clipPath: FROM[direction] }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" });
        const media = el.querySelector("[data-mask-media]");
        if (media) tl.fromTo(media, { scale: 1.25 }, { scale: 1, duration: 1.9, ease: "expo.out" }, 0.15);
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
