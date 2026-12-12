"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Photo } from "@/content/photos";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Potret berlatar transparan di dalam lengkung: naik perlahan saat digulir, badannya luruh ke gelap. */
export function ArchPortrait({ photo, sizes, className }: { photo: Photo; sizes: string; className?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const figure = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          figure.current,
          { yPercent: 9 },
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
        "arch-clip relative overflow-hidden bg-navy",
        // Jas putih luruh ke warna halaman agar wajah tetap menjadi pusat.
        "mask-[linear-gradient(to_top,transparent_13%,rgb(0_0_0/0.3)_28%,#000_54%)]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(70%_46%_at_62%_40%,rgb(194_162_106/0.34),transparent_75%)]"
      />
      <Image
        ref={figure}
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        quality={90}
        className="object-contain object-bottom brightness-[0.93]"
      />
    </div>
  );
}
