"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";
import { SectionLabel } from "@/components/ui/SectionLabel";

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Konten tambahan di kolom kanan (misalnya foto atau ringkasan). */
  aside?: ReactNode;
  children?: ReactNode;
  className?: string;
};

/**
 * Pembuka halaman dalam: judul muncul baris demi baris, elemen lain menyusul.
 * Disembunyikan lewat CSS (.intro-pending) sampai animasi siap agar tidak berkedip.
 */
export function PageIntro({ eyebrow, title, lead, aside, children, className }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      el.classList.remove("intro-pending");

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const delay = document.documentElement.dataset.curtain ? 0.75 : 0.1;
        const split = SplitText.create(q("[data-intro-title]"), {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (self) =>
            gsap.fromTo(self.lines, { yPercent: 118 }, { yPercent: 0, duration: 1.4, stagger: 0.1, ease: "expo.out", delay }),
        });
        gsap.fromTo(
          q("[data-intro-fade]"),
          { autoAlpha: 0, y: 22 },
          { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.08, ease: "expo.out", delay: delay + 0.35 },
        );
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className={cn("intro-pending relative overflow-clip bg-night pb-20 pt-36 lg:pb-28 lg:pt-48", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_85%_10%,rgba(194,162,106,0.10),transparent_70%)]"
      />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className={aside ? "lg:col-span-7" : "lg:col-span-10"}>
            <div data-intro-fade>
              <SectionLabel>{eyebrow}</SectionLabel>
            </div>
            <h1 data-intro-title className="mt-8 font-display text-display-xl">
              {title}
            </h1>
            {lead && (
              <div data-intro-fade className="mt-8 max-w-2xl text-lead text-ivory/75">
                {lead}
              </div>
            )}
          </div>
          {aside && (
            <div data-intro-fade className="lg:col-span-4 lg:col-start-9">
              {aside}
            </div>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
