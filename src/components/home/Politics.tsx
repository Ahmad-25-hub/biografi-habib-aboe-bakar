"use client";

import Image from "next/image";
import { useRef } from "react";
import { photos } from "@/content/photos";
import { DESKTOP_MOTION, gsap, useGSAP } from "@/lib/gsap";
import { FadeIn } from "@/components/motion/FadeIn";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { PhotoCaption } from "@/components/ui/PhotoCaption";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SourceRefs } from "@/components/ui/SourceRefs";

const OPEN = "inset(0% 0% 0% 0% round 0px 0px 0px 0px)";

/** Bab III: dari pengurus pusat partai (1999) ke Senayan (2004), ditutup reveal gedung parlemen. */
export function Politics() {
  const ref = useRef<HTMLElement>(null);
  const building = photos.gedungNusantara;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const stage = q("[data-stage]")[0];
      const mm = gsap.matchMedia();

      const build = (desktop: boolean) => {
        const closed = desktop
          ? "inset(14% 36% 8% 36% round 9999px 9999px 0px 0px)"
          : "inset(18% 14% 10% 14% round 9999px 9999px 0px 0px)";
        const tl = gsap.timeline({
          scrollTrigger: desktop
            ? { trigger: stage, start: "top top", end: "+=160%", pin: true, scrub: true, anticipatePin: 1 }
            : { trigger: stage, start: "top 80%", end: "bottom 30%", scrub: true },
        });
        tl.fromTo(q("[data-window]"), { clipPath: closed }, { clipPath: OPEN, ease: "power2.inOut", duration: 1 }, 0)
          .fromTo(q("[data-stage-img]"), { scale: 1.35 }, { scale: 1, ease: "none", duration: 1 }, 0)
          .fromTo(q("[data-stage-word]"), { scale: 0.9, autoAlpha: 1 }, { scale: 1.3, autoAlpha: 0, ease: "power1.in", duration: 0.7 }, 0)
          .fromTo(q("[data-stage-caption]"), { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, ease: "power2.out", duration: 0.24 }, 0.74);
      };

      mm.add(DESKTOP_MOTION, () => build(true));
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => build(false));
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section id="politik" ref={ref} aria-labelledby="politik-title" className="relative bg-night">
      <div className="container-x grid gap-12 pb-24 pt-28 lg:grid-cols-12 lg:pb-36 lg:pt-44">
        <div className="lg:col-span-6">
          <SectionLabel index="Bab III">Politik</SectionLabel>
          <SplitReveal as="h2" id="politik-title" className="mt-8 font-display text-display-lg">
            Memasuki Gelanggang Politik
          </SplitReveal>
        </div>
        <FadeIn className="space-y-12 lg:col-span-5 lg:col-start-8 lg:pt-28">
          <div data-fade className="grid grid-cols-[4.5rem_1fr] gap-6 border-t border-white/12 pt-6">
            <p className="label-mono pt-1.5 text-orange">1999</p>
            <p className="text-lead text-white/80">
              Pada tahun pemilu pertama era Reformasi, ia tercatat sebagai Wakil Sekretaris Jenderal DPP Partai Keadilan —
              partai yang kemudian berlanjut sebagai Partai Keadilan Sejahtera.
            </p>
          </div>
          <div data-fade className="grid grid-cols-[4.5rem_1fr] gap-6 border-t border-white/12 pt-6">
            <p className="label-mono pt-1.5 text-orange">2004</p>
            <p className="text-lead text-white/80">
              Lima tahun kemudian, Pemilu 2004 mengantarnya ke Senayan sebagai wakil rakyat dari daerah pemilihan
              Kalimantan Selatan.
            </p>
          </div>
          <div data-fade className="pl-[6rem]">
            <SourceRefs ids={["mpr-drh", "fpks-profil", "wiki-id"]} />
          </div>
        </FadeIn>
      </div>

      {/* Reveal Senayan: jendela lengkung melebar hingga memenuhi layar */}
      <div data-stage className="relative h-svh overflow-clip bg-night">
        <p
          data-stage-word
          aria-hidden="true"
          className="text-outline pointer-events-none absolute inset-0 flex select-none items-center justify-center font-display text-[23vw] leading-none tracking-[-0.03em] text-white/25"
        >
          Senayan
        </p>
        <figure data-window className="absolute inset-0 overflow-clip">
          <Image
            data-stage-img
            src={building.src}
            alt={building.alt}
            fill
            sizes="100vw"
            quality={80}
            placeholder="blur"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-night from-[4%] via-night/55 via-[38%] to-night/25"
          />
          <div data-stage-caption className="absolute inset-x-0 bottom-0">
            <div className="container-x flex flex-col gap-8 pb-10 lg:flex-row lg:items-end lg:justify-between lg:pb-14">
              <div>
                <SectionLabel tone="photo">Senayan, Jakarta</SectionLabel>
                <p className="mt-4 font-display text-display-xl text-white">1 Oktober 2004</p>
                <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed text-white/80">
                  Dilantik sebagai anggota Dewan Perwakilan Rakyat Republik Indonesia untuk periode 2004–2009.
                </p>
              </div>
              <PhotoCaption as="div" photo={building} className="max-w-xs lg:items-end lg:text-right" />
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
