"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { photos } from "@/content/photos";
import { terms } from "@/content/profile";
import { cn } from "@/lib/cn";
import { DESKTOP_MOTION, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SourceRefs } from "@/components/ui/SourceRefs";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Bab IV: lima periode di DPR RI. Desktop: panggung di-pin dan periode berganti
 * mengikuti gulir; tombol periode bisa diklik untuk melompat. Layar kecil: daftar biasa.
 */
export function Terms() {
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const lenis = useLenis();
  const reduce = useReducedMotion();
  const photo = photos.paripurna2015;
  const term = terms[active];

  useGSAP(
    () => {
      const stage = stageRef.current;
      if (!stage) return;
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        const length = () => window.innerHeight * 3.2;
        triggerRef.current = ScrollTrigger.create({
          trigger: stage,
          pin: true,
          start: "top top",
          end: () => `+=${length()}`,
          anticipatePin: 1,
          onUpdate: (self) => {
            const index = Math.min(terms.length - 1, Math.floor(self.progress * terms.length));
            setActive(index);
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
          },
        });
        gsap.fromTo(
          "[data-terms-bg]",
          { scale: 1.2 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: stage, start: "top top", end: () => `+=${length()}`, scrub: true } },
        );
        return () => {
          triggerRef.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const select = (index: number) => {
    const st = triggerRef.current;
    if (!st) {
      setActive(index);
      return;
    }
    const y = st.start + (st.end - st.start) * ((index + 0.5) / terms.length);
    if (lenis) lenis.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y });
  };

  const t = reduce ? { duration: 0 } : { duration: 0.9, ease };

  return (
    <section id="parlemen" ref={ref} aria-labelledby="parlemen-title" className="relative bg-ink">
      {/* Desktop: panggung interaktif */}
      <div ref={stageRef} className="relative hidden h-svh overflow-clip lg:block">
        <div data-terms-bg className="absolute inset-0">
          <Image src={photo.src} alt="" fill sizes="100vw" quality={70} placeholder="blur" className="object-cover opacity-[0.22]" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />

        <div className="container-x relative flex h-full flex-col pb-10 pt-28">
          <div className="flex items-start justify-between gap-10">
            <div>
              <SectionLabel index="Bab IV">Parlemen</SectionLabel>
              <h2 id="parlemen-title" className="mt-6 font-display text-display-md">
                Lima Periode di Senayan
              </h2>
            </div>
            <div className="max-w-xs">
              <p className="text-[0.95rem] leading-relaxed text-white/65">
                Sejak 2004, ia lima kali dilantik sebagai anggota DPR RI — seluruhnya mewakili Kalimantan Selatan.
              </p>
              <PhotoCredit />
            </div>
          </div>

          <div className="grid flex-1 grid-cols-12 items-center gap-8">
            <div className="col-span-7">
              <p className="label-mono text-orange">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={term.ordinal}
                    className="inline-block"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={reduce ? { duration: 0 } : { duration: 0.35 }}
                  >
                    {term.ordinal}
                  </motion.span>
                </AnimatePresence>
              </p>
              <p className="mt-4 flex items-end gap-6 font-display leading-[0.8]" aria-hidden="true">
                <span className="relative inline-block overflow-hidden pb-[0.06em] text-[clamp(7rem,15vw,15rem)] tracking-[-0.03em] text-white">
                  <span className="invisible">0000</span>
                  <AnimatePresence initial={false}>
                    <motion.span
                      key={term.start}
                      className="absolute inset-0"
                      initial={{ y: "105%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "-105%" }}
                      transition={t}
                    >
                      {term.start}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="relative mb-[0.15em] inline-block overflow-hidden text-[clamp(2.4rem,4.4vw,4.5rem)] italic text-orange">
                  <span className="invisible">–0000</span>
                  <AnimatePresence initial={false}>
                    <motion.span
                      key={term.end}
                      className="absolute inset-0"
                      initial={{ y: "105%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "-105%" }}
                      transition={reduce ? { duration: 0 } : { ...t, delay: 0.06 }}
                    >
                      –{term.end}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </p>
            </div>

            <div className="col-span-4 col-start-9" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={term.start}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={reduce ? { duration: 0 } : { duration: 0.5, ease }}
                >
                  <p className="sr-only">
                    {term.ordinal}, {term.start}–{term.end}.
                  </p>
                  <p className="label-mono text-white/50">Daerah pemilihan</p>
                  <p className="mt-2 font-display text-display-sm">{term.district}</p>
                  <ul className="mt-8 space-y-4 border-t border-white/12 pt-6">
                    {term.highlights.map((h) => (
                      <li key={h} className="flex gap-4 text-[0.98rem] leading-relaxed text-white/80">
                        <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-orange" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <SourceRefs ids={term.sources} className="mt-8" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div>
            <div className="relative h-px bg-white/12">
              <span ref={barRef} aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-orange" />
            </div>
            <ul className="grid grid-cols-5" aria-label="Pilih periode">
              {terms.map((item, i) => (
                <li key={item.start}>
                  <button
                    type="button"
                    onClick={() => select(i)}
                    aria-current={i === active ? "true" : undefined}
                    className={cn(
                      "group flex w-full items-baseline gap-3 pt-5 text-left transition-colors duration-500",
                      i === active ? "text-white" : "text-white/55 hover:text-white/80",
                    )}
                  >
                    <span className="label-mono text-[0.6rem] text-orange">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-[1.6rem] leading-none">
                      {item.start}–{String(item.end).slice(2)}
                    </span>
                    <span className="sr-only">, {item.ordinal}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Layar kecil: daftar periode */}
      <div className="lg:hidden">
        <div className="relative h-[52svh] min-h-[22rem] overflow-hidden">
          <Image src={photo.src} alt={photo.alt} fill sizes="100vw" quality={70} placeholder="blur" className="object-cover opacity-50" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/40 to-ink" />
          <div className="container-x absolute inset-x-0 bottom-0 pb-6">
            <SectionLabel index="Bab IV" tone="photo">
              Parlemen
            </SectionLabel>
            <h2 className="mt-5 font-display text-display-lg">Lima Periode di Senayan</h2>
          </div>
        </div>
        <div className="container-x pb-24 pt-8">
          <p className="text-[1rem] leading-relaxed text-white/70">
            Sejak 2004, ia lima kali dilantik sebagai anggota DPR RI — seluruhnya mewakili Kalimantan Selatan.
          </p>
          <ol className="mt-10">
            {terms.map((item) => (
              <li key={item.start} className="border-t border-white/12 py-8">
                <p className="label-mono text-orange">{item.ordinal}</p>
                <p className="mt-3 font-display text-display-md">
                  {item.start}
                  <span className="italic text-orange">–{item.end}</span>
                </p>
                <p className="mt-2 text-white/60">Dapil {item.district}</p>
                <ul className="mt-5 space-y-3">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex gap-4 text-[0.95rem] leading-relaxed text-white/80">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-orange" />
                      {h}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <PhotoCredit />
        </div>
      </div>
    </section>
  );
}

function PhotoCredit() {
  const p = photos.paripurna2015;
  return (
    <p className="label-mono mt-6 text-[0.6rem] text-white/55">
      Foto latar: {p.caption} {p.author} · {p.license}
    </p>
  );
}
