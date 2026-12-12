"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { nav } from "@/content/site";
import { cn } from "@/lib/cn";
import { TransitionLink } from "@/components/providers/PageTransition";
import { ArchMark } from "@/components/ui/ArchMark";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [hidden, setHidden] = useState(false);
  // Menu seluler terikat pada halaman tempat ia dibuka: begitu rute berganti
  // (termasuk lewat tombol Kembali browser), menu otomatis tertutup.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Header bersembunyi saat menggulir ke bawah dan muncul kembali saat menggulir ke atas.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      const next = y > last && y > 160;
      setHidden(next);
      document.documentElement.dataset.header = next ? "hidden" : "shown";
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Kunci gulir halaman ketika menu seluler terbuka.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      lenis?.start();
      root.style.overflow = previous;
    };
  }, [open, lenis]);

  const close = useCallback(() => setOpenedAt(null), []);

  return (
    <>
      <a
        href="#konten"
        className="label-mono fixed left-4 top-4 z-[90] -translate-y-24 bg-ivory px-4 py-3 text-night transition-transform focus:translate-y-0"
      >
        Lewati ke konten
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 text-ivory mix-blend-difference transition-transform duration-700 ease-cine",
          hidden && !open && "-translate-y-full",
        )}
      >
        <div className="container-x flex h-20 items-center justify-between gap-6 lg:h-24">
          <TransitionLink
            href="/"
            label="Beranda"
            onClick={close}
            className="group flex items-center gap-3"
            aria-label="Beranda — Habib Aboe Bakar Alhabsyi"
          >
            <ArchMark className="h-8 w-6 transition-transform duration-700 ease-cine group-hover:-translate-y-0.5" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.35rem] tracking-tight">Aboe Bakar Alhabsyi</span>
              <span className="label-mono mt-1 hidden text-[0.6rem] opacity-70 sm:block">Profil &amp; Biografi</span>
            </span>
          </TransitionLink>

          <nav aria-label="Navigasi utama" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav.slice(1).map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <TransitionLink
                      href={item.href}
                      label={item.label}
                      aria-current={active ? "page" : undefined}
                      className="link-underline pb-1 text-[0.9rem] tracking-wide"
                    >
                      {item.label}
                    </TransitionLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpenedAt(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="menu-seluler"
            className="label-mono flex items-center gap-3 py-2 lg:hidden"
          >
            <span>{open ? "Tutup" : "Menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-6">
              <span
                className={cn(
                  "absolute left-0 top-0 h-px w-full bg-current transition-transform duration-500 ease-cine",
                  open && "translate-y-1.5 rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-500 ease-cine",
                  open && "-translate-y-1.5 -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </header>

      <MobileMenu open={open} onClose={close} returnFocusRef={toggleRef} pathname={pathname} />
    </>
  );
}
