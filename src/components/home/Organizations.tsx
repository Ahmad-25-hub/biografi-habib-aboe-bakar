"use client";

import { useRef } from "react";
import { studentOrganizations } from "@/content/profile";
import { DESKTOP_MOTION, gsap, useGSAP } from "@/lib/gsap";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SourceRefs } from "@/components/ui/SourceRefs";

/**
 * Bab II: tiga organisasi masa remaja. Di desktop, panel bergeser horizontal
 * mengikuti gulir (section di-pin); di layar kecil atau bila gerak dikurangi,
 * panel tersusun vertikal biasa.
 */
export function Organizations() {
  const ref = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      const pin = pinRef.current;
      const track = trackRef.current;
      if (!el || !pin || !track) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add(DESKTOP_MOTION, () => {
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const scroll = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            pin: true,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        q("[data-panel-year]").forEach((year) => {
          gsap.fromTo(
            year,
            { xPercent: 14 },
            {
              xPercent: -6,
              ease: "none",
              scrollTrigger: { trigger: year, containerAnimation: scroll, start: "left right", end: "right left", scrub: true },
            },
          );
        });

        gsap.fromTo(
          q("[data-org-progress]"),
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: pin, start: "top top", end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
          },
        );

        // Navigasi keyboard: saat tautan di panel yang belum terlihat mendapat fokus,
        // gulir halaman ke posisi di mana panel tersebut tampil.
        const onFocus = (event: FocusEvent) => {
          const st = scroll.scrollTrigger;
          const panel = (event.target as HTMLElement).closest<HTMLElement>("[data-panel]");
          if (!st || !panel) return;
          const max = distance();
          const x = Math.min(max, Math.max(0, panel.offsetLeft - window.innerWidth * 0.12));
          const y = st.start + (st.end - st.start) * (max ? x / max : 0);
          window.scrollTo({ top: y, behavior: "instant" });
        };
        track.addEventListener("focusin", onFocus);
        return () => track.removeEventListener("focusin", onFocus);
      });

      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        q("[data-panel]").forEach((panel) => {
          gsap.fromTo(
            panel,
            { autoAlpha: 0, y: 40 },
            { autoAlpha: 1, y: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: panel, start: "top 86%", once: true } },
          );
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section id="organisasi" ref={ref} aria-labelledby="organisasi-title" data-surface="light" className="relative overflow-clip bg-paper text-night">
      <div ref={pinRef} className="relative lg:motion-safe:flex lg:motion-safe:h-svh lg:motion-safe:items-center">
        <div
          ref={trackRef}
          className="mx-auto flex max-w-[92rem] flex-col px-(--pad-x) py-28 lg:motion-safe:mx-0 lg:motion-safe:w-max lg:motion-safe:max-w-none lg:motion-safe:flex-row lg:motion-safe:items-stretch lg:motion-safe:py-0"
        >
          <div data-panel className="flex flex-col justify-center pb-14 lg:motion-safe:w-[40vw] lg:motion-safe:pb-0 lg:motion-safe:pr-[6vw]">
            <SectionLabel index="Bab II" tone="light">
              Organisasi
            </SectionLabel>
            <h2 id="organisasi-title" className="mt-8 font-display text-display-lg">
              Ditempa Organisasi
            </h2>
            <p className="mt-8 max-w-md text-lead text-night/75">
              Sebelum dikenal di panggung politik, ia lebih dulu belajar memimpin di organisasi. Antara 1980 dan 1988,
              namanya tercatat di tiga organisasi kepanduan dan pelajar di Jakarta.
            </p>
            <p aria-hidden="true" className="label-mono mt-12 hidden items-center gap-3 text-night/60 lg:motion-safe:flex">
              Gulir untuk menelusuri <span className="text-orange-deep">→</span>
            </p>
          </div>

          {studentOrganizations.map((org, i) => (
            <article
              key={org.name}
              data-panel
              className="flex flex-col justify-between gap-10 border-t border-night/15 py-12 lg:motion-safe:h-[64svh] lg:motion-safe:w-[min(34rem,38vw)] lg:motion-safe:border-l lg:motion-safe:border-t-0 lg:motion-safe:px-12 lg:motion-safe:py-1"
            >
              <div aria-hidden="true" className="overflow-hidden">
                <p
                  data-panel-year
                  className="text-outline lg:[--outline:1.25px] whitespace-nowrap font-display text-[clamp(3.4rem,6.2vw,7rem)] leading-none tracking-[-0.02em] text-orange"
                >
                  {org.years}
                </p>
              </div>
              <div>
                <p className="label-mono text-orange-deep">
                  {String(i + 1).padStart(2, "0")} — {org.years}
                </p>
                <h3 className="mt-4 font-display text-display-sm">{org.name}</h3>
                <p className="mt-2 text-[1.05rem] text-night/85">{org.role}</p>
                <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-night/65">{org.note}</p>
                <SourceRefs ids={org.sources} tone="light" className="mt-6" />
              </div>
            </article>
          ))}

          <div
            data-panel
            className="flex flex-col justify-center border-t border-night/15 pt-12 lg:motion-safe:w-[min(30rem,34vw)] lg:motion-safe:border-l lg:motion-safe:border-t-0 lg:motion-safe:pl-12 lg:motion-safe:pt-0"
          >
            <p className="font-display text-display-sm text-night/90">
              Di luar organisasi pelajar, riwayat resminya juga mencatat perannya sebagai Direktur Yayasan Haji Ummul Quro.
            </p>
            <SourceRefs ids={["mpr-drh", "fpks-profil"]} tone="light" className="mt-6" />
            <ArrowLink href="/biografi#organisasi" label="Biografi" className="mt-10 text-[0.95rem]">
              Riwayat organisasi selengkapnya
            </ArrowLink>
          </div>
        </div>

        <div aria-hidden="true" className="absolute inset-x-(--pad-x) bottom-10 hidden lg:motion-safe:block">
          <div className="h-px w-full bg-night/12">
            <span data-org-progress className="block h-px w-full origin-left bg-orange" />
          </div>
        </div>
      </div>
    </section>
  );
}
