"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  y?: number;
  stagger?: number;
  delay?: number;
  start?: string;
};

/**
 * Memunculkan elemen bertanda [data-fade] secara berurutan (stagger) saat
 * masuk viewport. Tanpa [data-fade], pembungkusnya sendiri yang dianimasikan.
 */
export function FadeIn({ as: Tag = "div", children, className, id, y = 36, stagger = 0.1, delay = 0, start = "top 86%" }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const marked = Array.from(el.querySelectorAll<HTMLElement>("[data-fade]"));
        const targets = marked.length ? marked : [el];
        gsap.from(targets, {
          y,
          autoAlpha: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger,
          delay,
          scrollTrigger: { trigger: el, start, once: true },
        });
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
