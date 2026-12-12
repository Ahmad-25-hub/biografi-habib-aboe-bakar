import { photos } from "@/content/photos";
import { partyRoles } from "@/content/profile";
import { quotes } from "@/content/quotes";
import { ArchPortrait } from "@/components/home/ArchPortrait";
import { FadeIn } from "@/components/motion/FadeIn";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { PhotoCaption } from "@/components/ui/PhotoCaption";
import { QuoteBlock } from "@/components/ui/QuoteBlock";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SourceRefs } from "@/components/ui/SourceRefs";

const roles = [
  ...partyRoles.slice(0, 2),
  {
    years: "2016",
    role: "Wakil Ketua Fraksi PKS DPR RI",
    detail: "Tercatat menjabat sejak 2016.",
    sources: ["mpr-profil"],
  },
  ...partyRoles.slice(2),
];

/** Bab VI: perjalanan di kepengurusan partai, hingga Sekretaris Jenderal DPP PKS. */
export function Party() {
  const photo = photos.potret2023;
  return (
    <section id="partai" aria-labelledby="partai-title" data-surface="light" className="relative overflow-clip bg-paper text-night">
      <div className="container-x grid gap-16 py-28 lg:grid-cols-12 lg:gap-8 lg:py-44">
        <figure className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <ArchPortrait
              photo={photo}
              sizes="(min-width: 520px) 30rem, 92vw"
              className="aspect-[4/5] w-full max-w-[30rem] lg:max-w-[min(30rem,calc((100svh-14rem)*0.8))]"
            />
            <PhotoCaption photo={photo} tone="light" className="mt-5 max-w-sm" />
          </div>
        </figure>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-20">
          <SectionLabel index="Bab VI" tone="light">
            Partai
          </SectionLabel>
          <SplitReveal as="h2" id="partai-title" className="mt-8 font-display text-display-lg">
            Amanah di Tubuh Partai
          </SplitReveal>
          <FadeIn>
            <p data-fade className="mt-8 text-lead text-night/75">
              Perjalanannya di partai membentang lebih dari dua dekade: dari jajaran pengurus pusat Partai Keadilan pada
              1999 hingga menjabat Sekretaris Jenderal DPP PKS pada 2020–2025.
            </p>
            <ol data-fade className="mt-12 border-t border-night/12">
              {roles.map((r) => (
                <li key={r.role} className="grid grid-cols-[6.5rem_1fr] gap-5 border-b border-night/12 py-6 sm:grid-cols-[9rem_1fr]">
                  <span className="label-mono pt-2 text-orange-deep">{r.years}</span>
                  <div>
                    <p className="font-display text-[1.55rem] leading-tight">{r.role}</p>
                    <p className="mt-1.5 text-[0.92rem] leading-relaxed text-night/65">{r.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div data-fade>
              <SourceRefs ids={["mpr-drh", "mpr-profil", "fpks-profil", "republika-2020"]} tone="light" className="mt-6" />
            </div>
          </FadeIn>

          <FadeIn className="mt-20">
            <div data-fade>
              <QuoteBlock quote={quotes.transisi} tone="light" />
            </div>
            <p data-fade className="mt-10 max-w-lg leading-relaxed text-night/70">
              Dalam kepengurusan DPP PKS 2025–2030 di bawah Presiden PKS Al Muzzammil Yusuf, jabatan Sekretaris Jenderal
              diteruskan kepada Muhammad Kholid pada Juni 2025.
            </p>
            <div data-fade>
              <SourceRefs ids={["beritabuana-2025", "wartaekonomi-2025"]} tone="light" className="mt-4" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
