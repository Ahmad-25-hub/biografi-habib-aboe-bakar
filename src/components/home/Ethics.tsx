import Image from "next/image";
import { photos } from "@/content/photos";
import { quotes } from "@/content/quotes";
import { FadeIn } from "@/components/motion/FadeIn";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { PhotoCaption } from "@/components/ui/PhotoCaption";
import { QuoteBlock } from "@/components/ui/QuoteBlock";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SourceRefs } from "@/components/ui/SourceRefs";

/** Bab V: Komisi III dan kepemimpinan di Mahkamah Kehormatan Dewan. */
export function Ethics() {
  const photo = photos.komisi2018;
  return (
    <section id="marwah" aria-labelledby="marwah-title" data-surface="light" className="relative bg-white text-night">
      <div className="container-x py-28 lg:py-44">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionLabel index="Bab V" tone="light">
              Etika &amp; hukum
            </SectionLabel>
            <SplitReveal as="h2" id="marwah-title" className="mt-8 font-display text-display-lg">
              Menjaga Marwah Dewan
            </SplitReveal>
            <FadeIn className="mt-10 space-y-6 text-[1.05rem] leading-relaxed text-night/75">
              <p data-fade>
                Di DPR, ia lama bertugas di <strong className="font-semibold text-night">Komisi III</strong>, yang membidangi
                hukum, hak asasi manusia, dan keamanan — tercatat pada periode 2014–2019, 2019–2024, dan kembali pada
                2024–2029.
              </p>
              <p data-fade>
                Pada 31 Oktober 2019, ia terpilih sebagai{" "}
                <strong className="font-semibold text-night">Ketua Mahkamah Kehormatan Dewan</strong> (MKD), alat kelengkapan
                yang bertugas menjaga serta menegakkan kehormatan dan keluhuran martabat DPR. Ia memimpin MKD hingga 27
                September 2022, ketika jabatan itu beralih kepada rekan sefraksinya, Adang Daradjatun, atas usulan PKS.
              </p>
              <div data-fade>
                <SourceRefs ids={["mpr-drh", "emedia-2026", "bisnis-2019", "rmol-2022", "katadata-2022"]} tone="light" />
              </div>
            </FadeIn>
          </div>

          <figure className="lg:col-span-6 lg:col-start-7 lg:mt-24">
            <MaskReveal className="relative aspect-[3/2] overflow-hidden bg-sand">
              <Image
                data-mask-media
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 46vw, 92vw"
                quality={90}
                placeholder="blur"
                className="object-cover"
              />
            </MaskReveal>
            <PhotoCaption photo={photo} tone="light" className="mt-4 max-w-md" />
          </figure>
        </div>

        <FadeIn className="mt-24 grid lg:mt-36 lg:grid-cols-12">
          <div data-fade className="lg:col-span-9 lg:col-start-3">
            <QuoteBlock quote={quotes.mkd} tone="light" size="lg" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
