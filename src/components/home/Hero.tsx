"use client";

import Image from "next/image";
import { useRef } from "react";
import { photos } from "@/content/photos";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const ARCH_OPEN = "inset(0% 0% 0% 0% round 9999px 9999px 0px 0px)";
const ARCH_CLOSED = "inset(100% 0% 0% 0% round 9999px 9999px 0px 0px)";

const meta = [
  { label: "Lahir", value: "Jakarta, 15 Oktober 1964" },
  { label: "Dilantik ke DPR RI", value: "1 Oktober 2004" },
  { label: "Fraksi", value: "Partai Keadilan Sejahtera" },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const portrait = photos.potret2023;

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      el.classList.remove("hero-pending");

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Bila datang lewat transisi halaman, tunggu tirai terangkat lebih dulu.
        const delay = document.documentElement.dataset.curtain ? 0.85 : 0.15;

        gsap
          .timeline({ delay, defaults: { ease: "expo.out" } })
          .fromTo(q("[data-window]"), { clipPath: ARCH_CLOSED }, { clipPath: ARCH_OPEN, duration: 2, ease: "expo.inOut" }, 0)
          .fromTo(q("[data-figure]"), { yPercent: 16, scale: 1.1 }, { yPercent: 0, scale: 1, duration: 2.4 }, 0.4)
          .fromTo(q("[data-outline]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.6, ease: "power3.inOut" }, 0.15)
          .fromTo(q("[data-line]"), { yPercent: 118 }, { yPercent: 0, duration: 1.6, stagger: 0.11 }, 0.9)
          .fromTo(q("[data-fade]"), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1.3, stagger: 0.07 }, 1.4);

        // Saat hero digulir keluar: potret, nama, dan keterangan bergerak dengan kecepatan berbeda.
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } })
          .to(q("[data-depth='figure']"), { yPercent: 8, ease: "none" }, 0)
          .to(q("[data-depth='name']"), { yPercent: -30, ease: "none" }, 0)
          .to(q("[data-depth='meta']"), { autoAlpha: 0, y: -60, ease: "none" }, 0);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="hero-title" className="hero-pending relative isolate overflow-clip bg-night">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_45%_at_50%_28%,rgba(194,162,106,0.16),transparent_70%)] lg:bg-[radial-gradient(42%_62%_at_76%_48%,rgba(194,162,106,0.15),transparent_72%)]"
      />

      <div className="container-x relative min-h-svh">
        {/* Potret resmi dalam bingkai lengkung */}
        <div className="absolute left-1/2 top-[5.75rem] aspect-[0.551] w-[min(72vw,calc(52svh*0.551))] -translate-x-1/2 lg:top-auto lg:right-(--pad-x) lg:bottom-0 lg:left-auto lg:w-[min(34vw,calc(87svh*0.551))] lg:translate-x-0">
          <div data-depth="figure" className="absolute inset-0">
            <svg
              data-hero
              aria-hidden="true"
              viewBox="0 0 108 185.49"
              preserveAspectRatio="none"
              className="absolute overflow-visible text-gold/70"
              style={{ left: "-4%", top: "-2.204%", width: "108%", height: "102.204%" }}
            >
              <path
                data-outline
                d="M0 185.49V54A54 54 0 0 1 108 54V185.49"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.3"
                pathLength={1}
                strokeDasharray="1"
              />
            </svg>

            <figure
              data-hero
              data-window
              className="absolute inset-0 overflow-hidden bg-[linear-gradient(180deg,#1d2a45_0%,#111b30_58%,#0b1220_100%)]"
              style={{ clipPath: ARCH_OPEN }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-[4%] mx-auto aspect-square w-[92%] rounded-full bg-[radial-gradient(circle,rgba(220,196,147,0.26),transparent_66%)]"
              />
              <Image
                data-figure
                src={portrait.src}
                alt={portrait.alt}
                sizes="(min-width: 1024px) 34vw, 82vw"
                quality={90}
                preload
                loading="eager"
                className="absolute bottom-0 left-[-5.55%] h-auto w-[111.1%] max-w-none origin-bottom"
              />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-night via-night/80 to-transparent lg:h-[46%] lg:via-night/75" />
              <figcaption className="sr-only">
                {portrait.caption} Foto: {portrait.author}, {portrait.license}.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Teks */}
        <div className="relative z-10 flex min-h-svh flex-col justify-end pb-8 pt-28 sm:pb-12 lg:max-w-[60%] lg:pb-14">
          <div data-depth="meta">
            <p data-fade data-hero className="label-mono flex items-center gap-3 text-gold">
              <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
              Profil &amp; Biografi
            </p>
          </div>

          <div data-depth="name" className="mt-5 lg:mt-8">
            <h1
              id="hero-title"
              data-hero
              className="font-display text-[clamp(3.1rem,min(15vw,9.6svh),6rem)] leading-[0.86] tracking-[-0.025em] text-ivory lg:text-[clamp(4rem,min(10.2vw,16.5svh),13.5rem)]"
            >
              <span className="split-line-mask block overflow-hidden">
                <span data-line className="block text-[0.5em] italic leading-[1.05] text-gold-soft">
                  Habib
                </span>
              </span>{" "}
              <span className="split-line-mask block overflow-hidden">
                <span data-line className="block">
                  Aboe Bakar
                </span>
              </span>{" "}
              <span className="split-line-mask block overflow-hidden">
                <span data-line className="block">
                  Alhabsyi<span className="sr-only">,</span>{" "}
                  <span className="ml-[0.04em] inline-block align-top font-sans text-[0.15em] font-medium leading-none tracking-[0.18em] text-ivory/60">
                    S.E.
                  </span>
                </span>
              </span>
            </h1>
          </div>

          <div data-depth="meta" className="mt-7 lg:mt-10">
            <p data-fade data-hero className="max-w-[27rem] text-[0.98rem] leading-relaxed text-ivory/75 lg:text-[1.05rem]">
              Anggota DPR RI dari Kalimantan Selatan, lima periode berturut-turut sejak Pemilu 2004. Kini bertugas di
              Komisi III.
            </p>

            <div className="mt-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-t border-ivory/12 pt-6">
              <dl className="hidden flex-wrap gap-x-10 gap-y-4 sm:flex">
                {meta.map((item) => (
                  <div key={item.label} data-fade data-hero>
                    <dt className="label-mono text-[0.6rem] text-ivory/45">{item.label}</dt>
                    <dd className="mt-1.5 text-[0.9rem] text-ivory/85">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href="#prolog"
                data-fade
                data-hero
                className="label-mono group inline-flex items-center gap-4 text-ivory/55 transition-colors hover:text-ivory"
              >
                <span aria-hidden="true" className="relative block h-9 w-px overflow-hidden bg-ivory/15">
                  <span className="animate-scroll-cue absolute inset-0 bg-gold" />
                </span>
                Gulir untuk membaca
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
