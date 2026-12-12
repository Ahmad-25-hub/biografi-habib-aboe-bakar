"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { categories, decadeOf, timeline, type TimelineCategory, type TimelineEvent } from "@/content/timeline";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { SourceRefs } from "@/components/ui/SourceRefs";

type Filter = TimelineCategory | "semua";

const labelOf = Object.fromEntries(categories.map((c) => [c.id, c.label])) as Record<TimelineCategory, string>;
const sorted = [...timeline].sort((a, b) => a.sort - b.sort);
const counts: Record<string, number> = {
  semua: timeline.length,
  ...Object.fromEntries(categories.map((c) => [c.id, timeline.filter((e) => e.category === c.id).length])),
};

function groupByDecade(events: TimelineEvent[]) {
  const map = new Map<string, TimelineEvent[]>();
  for (const event of events) {
    const key = decadeOf(event.sort);
    map.set(key, [...(map.get(key) ?? []), event]);
  }
  return [...map.entries()];
}

/** Lini masa yang dapat disaring per kategori, dikelompokkan per dekade. */
export function TimelineExplorer() {
  const ref = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<Filter>("semua");
  const lenis = useLenis();

  const visible = filter === "semua" ? sorted : sorted.filter((e) => e.category === filter);
  const groups = groupByDecade(visible);

  // Tinggi halaman berubah saat filter diganti: hitung ulang posisi ScrollTrigger,
  // dan bila daftar sudah tergulir melewati layar, kembalikan ke awal daftar.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      const el = ref.current;
      if (el && el.getBoundingClientRect().top < 0) lenis?.scrollTo(el, { offset: -100, duration: 0.9 });
    });
    return () => cancelAnimationFrame(id);
  }, [filter, lenis]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-line-fill]",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-line]", start: "top 65%", end: "bottom 65%", scrub: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const options: { id: Filter; label: string }[] = [{ id: "semua", label: "Semua" }, ...categories];
  const current = options.find((o) => o.id === filter)?.label ?? "Semua";

  return (
    <div ref={ref}>
      <div className="sticky-under-header sticky z-30 -mx-(--pad-x) border-b border-night/12 bg-white/95 px-(--pad-x) pb-5 pt-4 backdrop-blur-sm">
        {/* Bantalan 6px memberi ruang bagi cincin fokus, yang kalau tidak akan terpotong area gulir. */}
        <div
          role="group"
          aria-label="Saring menurut kategori"
          className="-m-1.5 flex gap-2 overflow-x-auto p-1.5 [scrollbar-width:none]"
        >
          {options.map((o) => {
            const active = filter === o.id;
            return (
              <button
                key={o.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(o.id)}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[0.88rem] transition-colors duration-300",
                  active ? "border-orange bg-orange text-night" : "border-night/20 text-night/70 hover:border-night/50 hover:text-night",
                )}
              >
                {o.label}
                <span className={cn("font-mono text-[0.7rem]", active ? "text-night" : "text-orange-deep")}>{counts[o.id]}</span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        Menampilkan {visible.length} peristiwa{filter === "semua" ? "" : ` kategori ${current}`}.
      </p>

      <div data-line className="relative mt-14 lg:mt-20">
        <span aria-hidden="true" className="absolute bottom-0 left-[0.3rem] top-0 w-px bg-night/12 lg:left-[calc(25%+0.3rem)]" />
        <span
          data-line-fill
          aria-hidden="true"
          className="absolute bottom-0 left-[0.3rem] top-0 w-px origin-top bg-orange lg:left-[calc(25%+0.3rem)]"
        />

        <div key={filter} className="space-y-16 lg:space-y-24">
          {groups.map(([decade, events]) => (
            <section key={decade} aria-label={`Dekade ${decade}`} className="grid gap-6 lg:grid-cols-4 lg:gap-0">
              <div className="pl-8 lg:pl-0 lg:pr-10">
                <h2 className="sticky-below-bar font-display text-display-md text-night lg:sticky">{decade}</h2>
              </div>
              <ol className="space-y-12 lg:col-span-3">
                {events.map((event, i) => (
                  <li
                    key={event.id}
                    className="animate-fade-up relative pl-8 lg:pl-12"
                    style={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-[0.3rem] top-2 size-2.5 -translate-x-1/2 rounded-full border border-orange bg-white"
                    />
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <p className="label-mono text-orange-deep">{event.when}</p>
                      <span className="rounded-full border border-night/15 px-2.5 py-0.5 text-[0.72rem] text-night/60">
                        {labelOf[event.category]}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-[1.75rem] leading-tight text-night">{event.title}</h3>
                    <p className="mt-3 max-w-2xl leading-relaxed text-night/75">{event.description}</p>
                    <SourceRefs ids={event.sources} tone="light" className="mt-4" />
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
