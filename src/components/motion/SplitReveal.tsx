"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
  stagger?: number;
  start?: string;
};

/**
 * Judul yang muncul baris demi baris dari balik mask saat masuk viewport.
 * Teks tetap utuh untuk pembaca layar (SplitText menambahkan aria-label).
 */
export function SplitReveal({ as: Tag = "div", children, className, id, delay = 0, stagger = 0.085, start = "top 86%" }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        let played = false;
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (self) => {
            if (played) return;
            return gsap.from(self.lines, {
              yPercent: 118,
              duration: 1.25,
              ease: "expo.out",
              stagger,
              delay,
              scrollTrigger: { trigger: el, start, once: true },
              onComplete: () => {
                played = true;
              },
            });
          },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
