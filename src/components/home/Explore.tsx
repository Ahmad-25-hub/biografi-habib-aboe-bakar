"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { photos, type Photo } from "@/content/photos";
import { cn } from "@/lib/cn";
import { gsap, useGSAP } from "@/lib/gsap";
import { TransitionLink } from "@/components/providers/PageTransition";
import { Marquee } from "@/components/ui/Marquee";
import { SectionLabel } from "@/components/ui/SectionLabel";

type Item = { href: string; label: string; description: string; photo: Photo };

const items: Item[] = [
  {
    href: "/biografi",
    label: "Biografi",
    description: "Narasi lengkap perjalanan hidupnya, dengan catatan sumber untuk setiap fakta.",
    photo: photos.potret2014,
  },
  {
    href: "/lini-masa",
    label: "Lini Masa",
    description: "Peristiwa penting dari 1964 hingga 2025, dapat disaring menurut kategori.",
    photo: photos.paripurna2015,
  },
  {
    href: "/galeri",
    label: "Galeri",
    description: "Dokumentasi visual berlisensi terbuka, lengkap dengan kredit.",
    photo: photos.kedubes2023,
  },
  {
    href: "/sumber",
    label: "Sumber",
    description: "Metodologi verifikasi, daftar rujukan, dan informasi yang sengaja tidak dimuat.",
    photo: photos.gedungNusantara,
  },
];

const themes = [
  "Jakarta",
  "Senayan",
  "Kalimantan Selatan",
  "Komisi III",
  "Mahkamah Kehormatan Dewan",
  "Partai Keadilan Sejahtera",
];

/** Penutup beranda: tautan tipografis ke halaman lain, dengan pratinjau foto yang mengikuti kursor. */
export function Explore() {
  const ref = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  useGSAP(
    () => {
      const list = listRef.current;
      const preview = previewRef.current;
      if (!list || !preview) return;
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        gsap.set(preview, { xPercent: -50, yPercent: -50 });
        const xTo = gsap.quickTo(preview, "x", { duration: 0.7, ease: "power3" });
        const yTo = gsap.quickTo(preview, "y", { duration: 0.7, ease: "power3" });
        const onMove = (event: PointerEvent) => {
          const box = list.getBoundingClientRect();
          xTo(event.clientX - box.left);
          yTo(event.clientY - box.top);
        };
        // Saat kursor pertama kali masuk, pratinjau langsung diletakkan di posisi kursor.
        const onEnter = (event: PointerEvent) => {
          const box = list.getBoundingClientRect();
          gsap.set(preview, { x: event.clientX - box.left, y: event.clientY - box.top });
        };
        list.addEventListener("pointerenter", onEnter);
        list.addEventListener("pointermove", onMove);
        return () => {
          list.removeEventListener("pointerenter", onEnter);
          list.removeEventListener("pointermove", onMove);
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="jelajahi-title" className="relative overflow-clip bg-night pb-28 lg:pb-40">
      <Marquee
        items={themes}
        className="border-y border-ivory/10 py-5 font-display text-[clamp(1.6rem,3vw,2.6rem)] italic text-ivory/70"
      />

      <div className="container-x pt-24 lg:pt-36">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel index="Epilog">Lanjutkan</SectionLabel>
          </div>
          <h2 id="jelajahi-title" className="font-display text-display-md lg:col-span-8">
            Telusuri kisahnya lebih jauh — dari biografi lengkap hingga sumber setiap fakta.
          </h2>
        </div>

        <div ref={listRef} className="relative mt-16 lg:mt-24" onPointerLeave={() => setHovered(null)}>
        <ul className="border-t border-ivory/12">
          {items.map((item, i) => (
            <li key={item.href} className="border-b border-ivory/12">
              <TransitionLink
                href={item.href}
                label={item.label}
                onPointerEnter={() => setHovered(i)}
                className="group relative z-10 grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-7 lg:grid-cols-[5rem_minmax(0,1fr)_minmax(0,24rem)_4rem] lg:gap-8 lg:py-10"
              >
                <span className="label-mono text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-[clamp(2.4rem,6vw,5.5rem)] leading-none transition-[transform,color] duration-700 ease-cine group-hover:translate-x-3 group-hover:italic group-hover:text-gold-soft group-focus-visible:italic">
                  {item.label}
                </span>
                <span className="hidden text-[0.95rem] leading-relaxed text-ivory/60 lg:block">{item.description}</span>
                <span
                  aria-hidden="true"
                  className="flex size-11 items-center justify-center justify-self-end rounded-full border border-ivory/20 transition-all duration-500 ease-cine group-hover:border-gold group-hover:bg-gold group-hover:text-night lg:size-14"
                >
                  →
                </span>
              </TransitionLink>
            </li>
          ))}
        </ul>

          <div
            ref={previewRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-0 hidden aspect-[4/5] w-[17rem] overflow-hidden [@media(hover:hover)_and_(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:block"
          >
            {items.map((item, i) => (
              <Image
                key={item.href}
                src={item.photo.src}
                alt=""
                fill
                sizes="17rem"
                quality={70}
                className={cn(
                  "object-cover transition-[opacity,transform] duration-700 ease-cine",
                  hovered === i ? "scale-100 opacity-100" : "scale-110 opacity-0",
                )}
                style={item.photo.focus ? { objectPosition: item.photo.focus } : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
