"use client";

import { useEffect, useState } from "react";
import { bioSections } from "@/content/biography";
import { cn } from "@/lib/cn";

/** Daftar isi dengan penanda bagian yang sedang dibaca (scrollspy). */
export function BioToc() {
  const [active, setActive] = useState<string>(bioSections[0].id);

  useEffect(() => {
    const targets = bioSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[visible.length - 1].target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  const list = (
    <ol className="space-y-0.5 border-l border-night/12">
      {bioSections.map((s, i) => {
        const current = active === s.id;
        return (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={current ? "location" : undefined}
              className={cn(
                "-ml-px flex gap-3 border-l-2 py-1.5 pl-5 text-[0.92rem] leading-snug transition-colors duration-300",
                current ? "border-orange font-medium text-night" : "border-transparent text-night/60 hover:text-night",
              )}
            >
              <span className="label-mono pt-[0.2rem] text-[0.6rem] text-orange-deep">{String(i + 1).padStart(2, "0")}</span>
              {s.label}
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      <details className="group border-y border-night/12 py-4 lg:hidden">
        <summary className="label-mono flex cursor-pointer list-none items-center justify-between text-night/70 [&::-webkit-details-marker]:hidden">
          Daftar isi
          <span aria-hidden="true" className="text-orange-deep transition-transform duration-300 group-open:rotate-45">
            +
          </span>
        </summary>
        <nav aria-label="Daftar isi" className="mt-5">
          {list}
        </nav>
      </details>
      <nav aria-label="Daftar isi" className="hidden lg:sticky lg:top-28 lg:block">
        <p className="label-mono mb-6 text-orange-deep">Daftar isi</p>
        {list}
      </nav>
    </>
  );
}
