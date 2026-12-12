import Image from "next/image";
import { photos, type Photo } from "@/content/photos";
import { FadeIn } from "@/components/motion/FadeIn";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { TransitionLink } from "@/components/providers/PageTransition";
import { ArchMark } from "@/components/ui/ArchMark";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SourceRefs } from "@/components/ui/SourceRefs";

const archive: Photo[] = [photos.potret2014, photos.komisi2016, photos.komisi2017, photos.kedubes2023];

/** Keluarga (singkat, sesuai sumber resmi) dan cuplikan arsip visual. */
export function Family() {
  return (
    <section id="keluarga" aria-labelledby="keluarga-title" data-surface="light" className="relative bg-white text-night">
      <div className="container-x py-28 lg:py-44">
        <div className="mx-auto max-w-4xl text-center">
          <SectionLabel tone="light" className="justify-center">
            Keluarga
          </SectionLabel>
          <h2 id="keluarga-title" className="sr-only">
            Keluarga
          </h2>
          <ArchMark className="mx-auto mt-10 h-14 w-10 text-orange" />
          <SplitReveal as="p" className="mt-10 font-display text-display-md">
            Di luar gedung parlemen, ia adalah suami dari Fitrita Hasan, ayah dari empat anak, dan kakek dari delapan cucu.
          </SplitReveal>
          <SourceRefs ids={["fpks-profil"]} tone="light" className="mt-8" />
        </div>

        <div className="mt-28 lg:mt-40">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-night/15 pb-6">
            <h3 className="font-display text-display-sm">Arsip visual</h3>
            <ArrowLink href="/galeri" label="Galeri" className="text-[0.95rem]">
              Buka galeri
            </ArrowLink>
          </div>
          <FadeIn as="ul" className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6" stagger={0.08}>
            {archive.map((p) => (
              <li key={p.id} data-fade>
                <TransitionLink href={`/galeri#${p.id}`} label="Galeri" className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-sand outline-1 -outline-offset-1 outline-night/10">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 1024px) 22vw, 46vw"
                      quality={80}
                      placeholder="blur"
                      className="object-cover transition-transform duration-[1.2s] ease-cine group-hover:scale-[1.05]"
                      style={p.focus ? { objectPosition: p.focus } : undefined}
                    />
                  </div>
                  <p className="label-mono mt-4 text-[0.6rem] text-orange-deep">{p.year}</p>
                  <p className="mt-1.5 text-[0.9rem] leading-snug text-night/75 transition-colors group-hover:text-night">
                    {p.caption}
                  </p>
                </TransitionLink>
              </li>
            ))}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
