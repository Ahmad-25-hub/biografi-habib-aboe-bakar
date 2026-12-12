import { photos } from "@/content/photos";
import { quotes } from "@/content/quotes";
import { FadeIn } from "@/components/motion/FadeIn";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { PhotoCaption } from "@/components/ui/PhotoCaption";
import { QuoteBlock } from "@/components/ui/QuoteBlock";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SourceRefs } from "@/components/ui/SourceRefs";

/** Bab VII: daerah pemilihan Kalimantan Selatan, dengan foto penuh layar. */
export function Region() {
  const photo = photos.lokBaintan;
  return (
    <section id="kalsel" aria-labelledby="kalsel-title" className="relative isolate overflow-clip bg-ink">
      <div className="absolute inset-0 -z-10">
        <ParallaxImage src={photo.src} alt={photo.alt} sizes="100vw" quality={80} amount={18} className="h-full w-full" position="50% 60%" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-orange/10" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/35 lg:to-ink/5" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />

      <div className="container-x flex min-h-svh flex-col justify-end gap-14 pb-12 pt-40 lg:grid lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-16">
        <div className="lg:col-span-7">
          <SectionLabel index="Bab VII" tone="photo">
            Daerah pemilihan
          </SectionLabel>
          <SplitReveal as="h2" id="kalsel-title" className="mt-8 font-display text-display-xl">
            Mandat dari Kalimantan Selatan
          </SplitReveal>
          <FadeIn>
            <p data-fade className="mt-8 max-w-xl text-lead text-white/85">
              Sejak Pemilu 2004, ia lima kali terpilih mewakili Kalimantan Selatan di DPR RI — sejak 2009 melalui Daerah
              Pemilihan Kalimantan Selatan I, yang hingga kini menjadi daerah pemilihannya.
            </p>
            <div data-fade>
              <SourceRefs ids={["mpr-drh", "mpr-profil", "emedia-2026"]} className="mt-6" />
            </div>
          </FadeIn>
        </div>

        <FadeIn className="lg:col-span-4 lg:col-start-9">
          <div data-fade className="border-t border-white/20 pt-8">
            <QuoteBlock quote={quotes.pengawasan} />
          </div>
          <div data-fade>
            <PhotoCaption as="div" photo={photo} className="mt-12" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
