"use client";

import Image from "next/image";
import { useRef } from "react";
import { heroPortrait } from "@/content/photos";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { NameArt } from "./hero/NameArt";
import { createHeroScene, type HeroLight, type HeroScene } from "./hero/scene";

/** Batas menunggu adegan WebGL sebelum pembuka berjalan dengan foto biasa. */
const SCENE_TIMEOUT = 2600;

/** Lebih panjang dari kontur huruf mana pun, agar garis luar bisa digambar dari nol. */
const OUTLINE_LENGTH = 560;

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const photo = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const img = photo.current;
      if (!el || !img) return;
      const q = gsap.utils.selector(el);
      const [stage] = q<HTMLElement>("[data-stage]");
      const [host] = q<HTMLElement>("[data-scene]");

      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION_OK, still: "(prefers-reduced-motion: reduce)" }, (context) => {
        const motion = Boolean(context.conditions?.motion);
        const from = motion ? 0 : 1;
        const light: HeroLight = { back: from, rim: from, key: from, threads: from, scroll: 0 };

        // Pembuka: cahaya naik dari gelap, siluet dulu, lalu wajah; nama digambar
        // sebagai garis luar sebelum terisi.
        const intro = gsap.timeline({ paused: true });
        if (motion) {
          intro
            .to(light, { back: 1, duration: 2.6, ease: "power1.inOut" }, 0)
            .fromTo(q("[data-backdrop]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.6, ease: "power1.inOut" }, 0)
            .to(light, { threads: 1, duration: 3.4, ease: "power2.inOut" }, 0)
            .to(light, { rim: 1, duration: 2, ease: "power2.inOut" }, 0.1)
            .to(light, { key: 1, duration: 2.4, ease: "power2.inOut" }, 0.7)
            .fromTo(q("[data-photo]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.8, ease: "power2.out" }, 0.3)
            .fromTo(
              q("[data-outline] text"),
              { strokeDasharray: OUTLINE_LENGTH, strokeDashoffset: OUTLINE_LENGTH },
              { strokeDashoffset: 0, duration: 2.4, ease: "power2.inOut", stagger: 0.18 },
              0.35,
            )
            .fromTo(q("[data-fill]"), { "--wipe": 0 }, { "--wipe": 1, duration: 1.7, ease: "power2.inOut" }, 1.7)
            .fromTo(q("[data-outline]"), { "--filled": 0 }, { "--filled": 1, duration: 0.8, ease: "none" }, 3)
            .fromTo(
              q("[data-fade]"),
              { autoAlpha: 0, y: 14 },
              { autoAlpha: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.12 },
              2.35,
            );

          // Gulir keluar: isi huruf luruh menjadi garis, kamera mendekat ke benang batik.
          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: true },
            })
            .to(light, { scroll: 1, duration: 1 }, 0)
            .to(q("[data-depth='foot']"), { autoAlpha: 0, y: -28, duration: 0.28 }, 0)
            .to(q("[data-depth='name']"), { scale: 1.26, duration: 0.95, ease: "power1.in" }, 0)
            .fromTo(q("[data-depth='outline']"), { "--leaving": 0 }, { "--leaving": 1, duration: 0.06 }, 0)
            .to(q("[data-depth='fill']"), { opacity: 0, duration: 0.36 }, 0.06)
            .to(q("[data-depth='outline']"), { opacity: 0, duration: 0.34 }, 0.56);
        }
        el.classList.remove("hero-pending");

        let scene: HeroScene | null = null;
        let started = false;
        let disposed = false;
        const begin = () => {
          if (started || disposed) return;
          started = true;
          // Bila datang lewat transisi halaman, tunggu tirai terangkat lebih dulu.
          intro.delay(document.documentElement.dataset.curtain ? 0.7 : 0).play();
        };
        // Tanpa animasi tidak ada pembuka yang perlu diselaraskan dengan adegannya.
        const timeout = window.setTimeout(begin, motion ? SCENE_TIMEOUT : 0);
        createHeroScene({ stage, host, photo: img, reliefUrl: heroPortrait.relief.src, light, animate: motion })
          .catch(() => null)
          .then((created) => {
            if (disposed) {
              created?.destroy();
              return;
            }
            scene = created;
            // Datang setelah pembuka berjalan (jaringan lambat): melebur di atas foto biasa.
            if (started && created) gsap.fromTo(host, { opacity: 0 }, { opacity: 1, duration: 1.4, ease: "power1.inOut" });
            begin();
          });

        return () => {
          disposed = true;
          window.clearTimeout(timeout);
          scene?.destroy();
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="hero-title" data-surface="clear" className="hero-pending hero-track relative bg-night">
      <div data-stage className="hero-stage sticky top-0 isolate h-svh overflow-clip bg-ink">
        <div aria-hidden="true" data-hero data-backdrop className="hero-backdrop absolute inset-0" />
        <figure>
          <Image
            ref={photo}
            src={heroPortrait.src}
            alt={heroPortrait.alt}
            sizes="(max-aspect-ratio: 4/5) 150vw, 126vh"
            quality={90}
            preload
            loading="eager"
            data-hero
            data-photo
            className="hero-figure"
          />
          <figcaption className="sr-only">
            Foto: {heroPortrait.origin.author}, {heroPortrait.origin.year}, {heroPortrait.origin.license}. Latar belakang
            dihapus dan pencahayaan diolah secara digital.
          </figcaption>
        </figure>
        <div data-scene aria-hidden="true" className="absolute inset-0" />
        <div aria-hidden="true" className="hero-shade absolute inset-0" />

        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
          {/* Seni hurufnya di luar h1 supaya judul halaman tetap satu kalimat yang bersih. */}
          <h1 id="hero-title" className="sr-only">
            Habib Aboe Bakar Alhabsyi, S.E.
          </h1>
          <div className="w-(--name-w)">
            <NameArt />
          </div>

          <div data-depth="foot" className="flex h-(--foot) flex-col items-center px-(--pad-x) pb-5 text-center lg:pb-7">
            <p data-hero data-fade className="hero-lead text-white/80">
              Anggota DPR RI Fraksi PKS dari Kalimantan Selatan, lima periode{" "}
              <span className="whitespace-nowrap">berturut-turut</span> sejak Pemilu 2004. Kini bertugas di Komisi III.
            </p>
            <a
              data-hero
              data-fade
              href="#prolog"
              className="hero-cue label-mono mt-auto flex flex-col items-center gap-3 px-3 pt-1.5 text-[0.62rem] text-white/70 transition-colors hover:text-white"
            >
              Gulir untuk menjelajah
              <span aria-hidden="true" className="relative block h-8 w-px overflow-hidden bg-white/15">
                <span className="animate-scroll-cue absolute inset-0 bg-orange" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
