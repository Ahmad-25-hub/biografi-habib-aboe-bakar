"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Photo } from "@/content/photos";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Potret berlatar transparan di dalam lengkung oranye: naik perlahan saat digulir, jas putihnya luruh ke halaman. */
export function ArchPortrait({ photo, sizes, className }: { photo: Photo; sizes: string; className?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const figure = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          figure.current,
          { yPercent: 5 },
          { yPercent: 0, ease: "none", scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom 70%", scrub: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: frame },
  );

  return (
    <div
      ref={frame}
      className={cn(
        "arch-clip relative overflow-hidden bg-orange",
        // Bingkai berhenti di jas, sebelum lambang di dada yang terpotong tepi foto.
        "mask-[linear-gradient(to_top,transparent,#000_15%)]",
        className,
      )}
    >
      <Image
        ref={figure}
        src={photo.src}
        alt={photo.alt}
        sizes={sizes}
        quality={90}
        className="absolute inset-x-0 top-[11%] h-auto w-full"
      />
    </div>
  );
}
