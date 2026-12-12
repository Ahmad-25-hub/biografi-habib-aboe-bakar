"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type Props = {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
  imageClassName?: string;
  /** Besar pergeseran parallax dalam persen tinggi bingkai. */
  amount?: number;
  quality?: 70 | 80 | 90;
  preload?: boolean;
  position?: string;
};

/** Gambar dalam bingkai yang bergeser lebih lambat dari scroll (parallax). */
export function ParallaxImage({ src, alt, sizes, className, imageClassName, amount = 12, quality = 80, preload, position }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          inner.current,
          { yPercent: -amount / 2 },
          {
            yPercent: amount / 2,
            ease: "none",
            scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} className={cn("relative overflow-hidden", className)}>
      <div ref={inner} className="absolute inset-x-0 will-change-transform" style={{ top: `-${amount}%`, bottom: `-${amount}%` }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={quality}
          placeholder="blur"
          preload={preload}
          loading={preload ? "eager" : undefined}
          className={cn("object-cover", imageClassName)}
          style={position ? { objectPosition: position } : undefined}
        />
      </div>
    </div>
  );
}
