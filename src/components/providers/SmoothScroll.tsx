"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Smooth scrolling dengan Lenis yang disinkronkan ke ticker GSAP,
 * sehingga ScrollTrigger dan Lenis bergerak dalam satu frame yang sama.
 * Lenis otomatis menonaktifkan efek halus bila pengguna memilih
 * "kurangi gerakan" (respectReducedMotion bawaan bernilai true).
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    // Hitung ulang posisi trigger setelah font termuat (tinggi teks bisa berubah).
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => gsap.ticker.remove(update);
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ autoRaf: false, lerp: 0.1, smoothWheel: true, anchors: { offset: -96 } }}
    >
      <ScrollSync />
      {children}
    </ReactLenis>
  );
}

function ScrollSync() {
  const pathname = usePathname();
  const lenis = useLenis(() => ScrollTrigger.update());
  const previous = useRef(pathname);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    // Setiap pindah halaman: kembali ke atas (atau ke #anchor bila ada), lalu hitung ulang trigger.
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      // Dimensi Lenis diperbarui dengan jeda (debounce); perbarui sekarang agar
      // batas gulir sudah mengikuti tinggi halaman baru sebelum menuju #anchor.
      lenis?.resize();
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const target = hash ? document.getElementById(hash) : null;
      if (target) lenis?.scrollTo(target, { immediate: true, force: true, offset: -96 });
      else {
        lenis?.scrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
      }
    });
    return () => cancelAnimationFrame(id);
  }, [pathname, lenis]);

  return null;
}
