"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { photoList, type Photo } from "@/content/photos";
import { cn } from "@/lib/cn";
import { ScrollTrigger } from "@/lib/gsap";

type Filter = "semua" | Photo["category"];

const filters: { id: Filter; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "tokoh", label: "Dokumentasi tokoh" },
  { id: "konteks", label: "Tempat & suasana" },
];

// Urutan kuratorial: dokumentasi tokoh diselingi foto suasana.
const order = [
  "potret-2023",
  "gedung-nusantara-2008",
  "komisi-iii-2017",
  "kedubes-as-2023",
  "paripurna-2015",
  "potret-2014",
  "komisi-iii-2018",
  "lok-baintan-2018",
  "kedubes-as-2023-potret",
  "senayan-2024",
  "komisi-iii-2016",
];
const curated = order.map((id) => photoList.find((p) => p.id === id)).filter((p): p is Photo => Boolean(p));

/** Galeri foto dengan penyaring kategori dan lightbox (elemen <dialog>). */
export function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>("semua");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const lenis = useLenis();

  const items = filter === "semua" ? curated : curated.filter((p) => p.category === filter);
  const current = openIndex !== null ? items[openIndex] : null;

  const open = (index: number) => {
    setOpenIndex(index);
    lenis?.stop();
  };

  // Buka dialog setelah isinya dirender, agar fokus langsung jatuh ke tombol di dalamnya.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (openIndex !== null && dialog && !dialog.open) dialog.showModal();
  }, [openIndex]);

  const close = useCallback(() => dialogRef.current?.close(), []);

  const step = useCallback(
    (delta: number) => setOpenIndex((i) => (i === null ? i : (i + delta + items.length) % items.length)),
    [items.length],
  );

  // Tutup lewat Esc, tombol, atau klik latar: kembalikan gulir halaman.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setOpenIndex(null);
      lenis?.start();
    };
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("close", onClose);
      // Dialog yang ikut terlepas saat pindah halaman (mis. tombol Kembali browser)
      // tidak memicu event "close": pastikan gulir halaman tidak tertinggal terkunci.
      if (dialog.open) lenis?.start();
    };
  }, [lenis]);

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [filter]);

  return (
    <div>
      <div role="group" aria-label="Saring foto" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = filter === f.id;
          const count = f.id === "semua" ? curated.length : curated.filter((p) => p.category === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={cn(
                "flex items-center gap-2 rounded-full border px-4 py-2 text-[0.88rem] transition-colors duration-300",
                active ? "border-orange bg-orange text-night" : "border-night/20 text-night/70 hover:border-night/50 hover:text-night",
              )}
            >
              {f.label}
              <span className={cn("font-mono text-[0.7rem]", active ? "text-night" : "text-orange-deep")}>{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Menampilkan {items.length} foto.
      </p>

      <ul key={filter} className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3 lg:gap-8">
        {items.map((p, i) => (
          <li
            key={p.id}
            id={p.id}
            className="animate-fade-up mb-10 scroll-mt-28 break-inside-avoid lg:mb-12"
            style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}
          >
            <button
              type="button"
              onClick={() => open(i)}
              className="group block w-full text-left"
              aria-label={`Perbesar foto: ${p.caption}`}
            >
              <span className="relative block overflow-hidden bg-sand outline-1 -outline-offset-1 outline-night/10">
                <Image
                  src={p.src}
                  alt={p.alt}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                  quality={80}
                  loading={i === 0 ? "eager" : "lazy"}
                  placeholder={p.src.blurDataURL ? "blur" : "empty"}
                  className={cn(
                    "h-auto w-full transition-transform duration-[1.2s] ease-cine group-hover:scale-[1.04]",
                    p.id === "potret-2023" && "bg-orange",
                  )}
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white/90 text-night opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  +
                </span>
              </span>
              <span className="mt-4 flex items-baseline gap-3">
                <span className="label-mono text-[0.6rem] text-orange-deep">{p.year}</span>
                <span className="label-mono text-[0.6rem] text-night/60">
                  {p.category === "tokoh" ? "Dokumentasi tokoh" : "Tempat & suasana"}
                </span>
              </span>
              <span className="mt-2 block text-[0.95rem] leading-snug text-night/80 group-hover:text-night">{p.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current ? `Foto: ${current.caption}` : "Foto"}
        data-lenis-prevent
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="fixed inset-0 m-0 size-full max-h-none max-w-none overflow-y-auto border-0 bg-ink/95 p-0 text-white backdrop:bg-ink/80"
      >
        {current && (
          <div className="flex min-h-full flex-col">
            <div className="container-x flex items-center justify-between gap-4 py-5">
              <p className="label-mono text-white/60">
                {String((openIndex ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </p>
              <div className="flex items-center gap-2">
                <div className="flex gap-2 lg:hidden">
                  <StepButton direction="prev" onClick={() => step(-1)} />
                  <StepButton direction="next" onClick={() => step(1)} />
                </div>
                <button
                  type="button"
                  onClick={close}
                  className="label-mono flex h-11 items-center gap-3 rounded-full border border-white/25 px-4 transition-colors hover:border-orange hover:text-orange"
                >
                  Tutup <span aria-hidden="true">✕</span>
                </button>
              </div>
            </div>

            <div className="container-x grid flex-1 items-center gap-8 pb-10 lg:grid-cols-12">
              <figure
                className="lg:col-span-8"
                onTouchStart={(event) => {
                  touchX.current = event.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(event) => {
                  const start = touchX.current;
                  touchX.current = null;
                  const end = event.changedTouches[0]?.clientX;
                  if (start === null || end === undefined) return;
                  // Geser ke kiri = foto berikutnya, ke kanan = sebelumnya.
                  if (Math.abs(end - start) > 50) step(end < start ? 1 : -1);
                }}
              >
                <Image
                  key={current.id}
                  src={current.src}
                  alt={current.alt}
                  sizes="(min-width: 1024px) 64vw, 94vw"
                  quality={90}
                  className={cn(
                    "animate-fade-up mx-auto h-auto max-h-[62dvh] w-auto max-w-full lg:max-h-[78dvh]",
                    current.id === "potret-2023" && "bg-orange",
                  )}
                />
              </figure>
              <div className="lg:col-span-4">
                <p className="label-mono text-orange">{current.year}</p>
                <p className="mt-4 font-display text-display-sm">{current.caption}</p>
                <dl className="mt-8 space-y-4 border-t border-white/12 pt-6 text-[0.9rem]">
                  <div>
                    <dt className="label-mono text-[0.6rem] text-white/55">Fotografer / sumber</dt>
                    <dd className="mt-1 text-white/85">{current.author}</dd>
                  </div>
                  <div>
                    <dt className="label-mono text-[0.6rem] text-white/55">Lisensi</dt>
                    <dd className="mt-1 text-white/85">
                      {current.licenseUrl ? (
                        <a href={current.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-4 hover:decoration-white">
                          {current.license}
                          <span className="sr-only"> (membuka tab baru)</span>
                        </a>
                      ) : (
                        current.license
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="label-mono text-[0.6rem] text-white/55">Perubahan</dt>
                    <dd className="mt-1 text-white/85">{current.changes}</dd>
                  </div>
                </dl>
                <a
                  href={current.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label-mono mt-8 inline-flex items-center gap-2 text-orange underline decoration-orange/40 underline-offset-4 hover:decoration-orange"
                >
                  Lihat berkas asli di Wikimedia Commons ↗<span className="sr-only"> (membuka tab baru)</span>
                </a>
                <div className="mt-10 hidden gap-3 lg:flex">
                  <StepButton direction="prev" onClick={() => step(-1)} />
                  <StepButton direction="next" onClick={() => step(1)} />
                </div>
                <p className="mt-4 hidden text-xs text-white/55 lg:block">
                  Gunakan tombol panah kiri/kanan pada papan ketik untuk berpindah foto.
                </p>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

function StepButton({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Foto sebelumnya" : "Foto berikutnya"}
      className="flex size-11 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-orange hover:text-orange"
    >
      <span aria-hidden="true">{direction === "prev" ? "←" : "→"}</span>
    </button>
  );
}
