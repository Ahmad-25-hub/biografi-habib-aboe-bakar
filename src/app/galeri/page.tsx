import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { PageIntro } from "@/components/layout/PageIntro";
import { ArrowLink } from "@/components/ui/ArrowLink";

export const metadata: Metadata = pageMetadata({
  title: "Galeri",
  description:
    "Arsip visual Habib Aboe Bakar Alhabsyi, S.E. dan suasana parlemen: foto berlisensi terbuka dari DPR RI, KPU, Kedutaan Besar Amerika Serikat, dan Wikimedia Commons, lengkap dengan kredit.",
  path: "/galeri",
});

export default function GaleriPage() {
  return (
    <>
      <PageIntro
        eyebrow="Galeri"
        title="Arsip Visual"
        lead={
          <p>
            Foto berlisensi terbuka dari lembaga negara, perwakilan diplomatik, dan fotografer Wikimedia Commons. Pilih
            foto untuk melihatnya lebih besar, lengkap dengan keterangan dan kredit.
          </p>
        }
      />
      <div data-surface="light" className="bg-white text-night">
        <div className="container-x pb-28 pt-14 lg:pb-40 lg:pt-20">
          <GalleryGrid />
          <div className="mt-16 flex flex-col gap-6 border-t border-night/12 pt-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-[0.95rem] leading-relaxed text-night/65">
              Foto bertanda “Tempat &amp; suasana” adalah gambar pendukung — bukan dokumentasi kegiatan beliau.
            </p>
            <ArrowLink href="/sumber#kredit-foto" label="Sumber" className="text-[0.95rem]">
              Kredit &amp; lisensi lengkap
            </ArrowLink>
          </div>
        </div>
      </div>
    </>
  );
}
