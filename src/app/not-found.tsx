import type { Metadata } from "next";
import { ArchMark } from "@/components/ui/ArchMark";
import { ArrowLink } from "@/components/ui/ArrowLink";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh items-center overflow-clip bg-night py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_55%_at_80%_40%,rgb(254_80_0/0.16),transparent_70%)]"
      />
      <p
        aria-hidden="true"
        className="text-outline pointer-events-none absolute -right-[4vw] bottom-[-6vw] select-none font-display text-[34vw] leading-none text-white/10"
      >
        404
      </p>
      <div className="container-x relative">
        <ArchMark className="h-16 w-12 text-orange" />
        <p className="label-mono mt-10 text-orange">Galat 404</p>
        <h1 className="mt-6 font-display text-display-xl">Halaman tidak ditemukan</h1>
        <p className="mt-6 max-w-lg text-lead text-white/70">
          Alamat yang Anda tuju mungkin telah berubah atau tidak pernah ada. Silakan lanjutkan dari salah satu halaman
          berikut.
        </p>
        <div className="mt-12 flex flex-wrap gap-x-10 gap-y-5">
          <ArrowLink href="/" label="Beranda">
            Kembali ke beranda
          </ArrowLink>
          <ArrowLink href="/biografi" label="Biografi">
            Baca biografi
          </ArrowLink>
          <ArrowLink href="/lini-masa" label="Lini Masa">
            Lihat lini masa
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
