"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";
import { SectionLabel } from "@/components/ui/SectionLabel";

const ledger = [
  { value: "05", label: "Periode sebagai anggota DPR RI", note: "2004–2029" },
  { value: "1999", label: "Wakil Sekretaris Jenderal DPP Partai Keadilan", note: "Pengurus pusat partai" },
  { value: "2019–2022", label: "Ketua Mahkamah Kehormatan Dewan", note: "DPR RI" },
  { value: "2020–2025", label: "Sekretaris Jenderal DPP PKS", note: "Partai Keadilan Sejahtera" },
];

export function Prologue() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const text = q("[data-words]")[0];
        const split = SplitText.create(text, { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: text, start: "top 78%", end: "bottom 52%", scrub: 0.6 },
          },
        );

        gsap.fromTo(
          q("[data-stat]"),
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 1.4,
            stagger: 0.09,
            ease: "expo.out",
            scrollTrigger: { trigger: q("[data-ledger]")[0], start: "top 86%", once: true },
          },
        );
        gsap.fromTo(
          q("[data-ledger-line]"),
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.6,
            ease: "expo.inOut",
            scrollTrigger: { trigger: q("[data-ledger]")[0], start: "top 90%", once: true },
          },
        );
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section id="prolog" ref={ref} aria-labelledby="prolog-title" className="relative bg-night pb-28 pt-28 lg:pb-40 lg:pt-44">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel index="Prolog">Sekilas perjalanan</SectionLabel>
            <h2 id="prolog-title" className="sr-only">
              Sekilas perjalanan
            </h2>
          </div>
          <p
            data-words
            className="font-display text-[clamp(1.9rem,3.6vw,3.9rem)] leading-[1.12] tracking-[-0.01em] text-ivory lg:col-span-9"
          >
            Lahir di Jakarta pada 1964, ia ditempa organisasi kepanduan dan pelajar sejak remaja, masuk jajaran pengurus
            pusat Partai Keadilan pada 1999, dan sejak 2004 mewakili <em className="text-gold-soft">Kalimantan Selatan</em> di
            Senayan — lima periode berturut-turut.
          </p>
        </div>

        <div data-ledger className="relative mt-24 lg:mt-32">
          <span data-ledger-line aria-hidden="true" className="absolute inset-x-0 top-0 block h-px origin-left bg-ivory/15" />
          <dl className="grid sm:grid-cols-2 lg:grid-cols-4">
            {ledger.map((item, i) => (
              <div
                key={item.label}
                className="flex flex-col border-b border-ivory/10 py-8 sm:px-6 sm:[&:nth-child(odd)]:pl-0 lg:border-b-0 lg:border-r lg:px-6 lg:py-10 lg:first:pl-0 lg:last:border-r-0 xl:px-8"
              >
                <dt className="order-2 mt-5 max-w-[16rem] text-[0.95rem] leading-snug text-ivory/80">{item.label}</dt>
                <dd className="order-1">
                  <span aria-hidden="true" className="label-mono mb-6 block text-[0.6rem] text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="split-line-mask block overflow-hidden">
                    <span data-stat className="block font-display text-[clamp(2.4rem,3.4vw,4rem)] leading-none text-ivory">
                      {item.value}
                    </span>
                  </span>
                </dd>
                <dd className="order-3 label-mono mt-3 text-[0.6rem] text-ivory/45">{item.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
