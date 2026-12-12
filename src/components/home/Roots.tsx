"use client";

import { useRef } from "react";
import { education } from "@/content/profile";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SourceRefs } from "@/components/ui/SourceRefs";
import { SplitReveal } from "@/components/motion/SplitReveal";

export function Roots() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const list = q("[data-list]")[0];
        gsap.fromTo(
          q("[data-progress]"),
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 70%", end: "bottom 65%", scrub: true } },
        );
        q("[data-row]").forEach((row) => {
          gsap.fromTo(
            row,
            { autoAlpha: 0, y: 48 },
            { autoAlpha: 1, y: 0, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: row, start: "top 86%", once: true } },
          );
        });
        gsap.fromTo(
          q("[data-year]"),
          { yPercent: 100 },
          { yPercent: 0, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 75%", end: "top 15%", scrub: 0.6 } },
        );
        gsap.fromTo(
          q("[data-intro]"),
          { autoAlpha: 0, y: 30 },
          { autoAlpha: 1, y: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: q("[data-intro]")[0], start: "top 85%", once: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section id="akar" ref={ref} aria-labelledby="akar-title" data-surface="light" className="relative bg-white text-night">
      <div className="container-x grid gap-14 py-28 lg:grid-cols-12 lg:gap-8 lg:py-44">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionLabel index="Bab I" tone="light">
              Akar
            </SectionLabel>
            <SplitReveal as="h2" id="akar-title" className="mt-8 font-display text-display-lg">
              Akar di Jakarta
            </SplitReveal>
            <div aria-hidden="true" className="mt-10 overflow-hidden lg:mt-14">
              <p
                data-year
                className="text-outline [--outline:1.25px] lg:[--outline:1.75px] font-display text-[clamp(6.5rem,17vw,16rem)] leading-[0.82] tracking-[-0.03em] text-orange"
              >
                1964
              </p>
            </div>
            <p className="label-mono mt-6 text-night/60">Jakarta · 6°12′ LS · 106°49′ BT</p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-28">
          <p data-intro className="text-lead text-night/80">
            Aboe Bakar Alhabsyi lahir di Jakarta pada 15 Oktober 1964. Di kota inilah ia menamatkan sekolah menengah —
            SMP Negeri 18 dan SMA Negeri 7 Jakarta — sekaligus mulai belajar memimpin lewat organisasi pelajar.
          </p>

          <div data-list className="relative mt-16 pl-8 sm:pl-12">
            <span aria-hidden="true" className="absolute bottom-3 left-0 top-3 w-px bg-night/12" />
            <span data-progress aria-hidden="true" className="absolute bottom-3 left-0 top-3 w-px origin-top bg-orange" />
            <ol aria-label="Riwayat pendidikan">
            {education.map((item) => (
              <li key={item.school} data-row className="border-t border-night/12 py-9 first:border-t-0 first:pt-0">
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange bg-white sm:-left-12"
                  />
                  <p className="font-display text-[2.6rem] leading-none text-orange">{item.year}</p>
                </div>
                <h3 className="mt-4 font-display text-[1.75rem] leading-tight">{item.school}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-night/70">{item.detail}</p>
              </li>
            ))}
            </ol>
          </div>

          <SourceRefs ids={["mpr-drh", "fpks-profil"]} tone="light" className="mt-10 sm:pl-12" />
        </div>
      </div>
    </section>
  );
}
