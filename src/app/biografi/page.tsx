import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import { photos, type Photo } from "@/content/photos";
import { factSheet } from "@/content/profile";
import { quotes } from "@/content/quotes";
import { noteOrder } from "@/content/biography";
import { sourceById } from "@/content/sources";
import { Cite } from "@/components/bio/Cite";
import { BioToc } from "@/components/bio/BioToc";
import { ReadingProgress } from "@/components/bio/ReadingProgress";
import { PageIntro } from "@/components/layout/PageIntro";
import { FadeIn } from "@/components/motion/FadeIn";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { PhotoCaption } from "@/components/ui/PhotoCaption";
import { QuoteBlock } from "@/components/ui/QuoteBlock";

export const metadata: Metadata = pageMetadata({
  title: "Biografi",
  description:
    "Biografi Habib Aboe Bakar Alhabsyi, S.E.: masa kecil dan pendidikan di Jakarta, organisasi pelajar, Partai Keadilan dan PKS, lima periode di DPR RI, Komisi III, Mahkamah Kehormatan Dewan, hingga Sekretaris Jenderal PKS.",
  path: "/biografi",
});

function Section({ id, index, title, children }: { id: string; index: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-judul`} className="scroll-mt-28 border-t border-night/12 pt-12 first:border-t-0 first:pt-0">
      <p className="label-mono text-orange-deep">{index}</p>
      <h2 id={`${id}-judul`} className="mt-4 font-display text-display-sm text-night">
        {title}
      </h2>
      <div className="mt-7 space-y-6 text-[1.075rem] leading-[1.85] text-night/80">{children}</div>
    </section>
  );
}

function InlineFigure({ photo, aspect = "aspect-[3/2]" }: { photo: Photo; aspect?: string }) {
  return (
    <figure className="!my-12">
      <MaskReveal className={`relative ${aspect} overflow-hidden bg-sand`}>
        <Image
          data-mask-media
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 52vw, 92vw"
          quality={90}
          placeholder="blur"
          className="object-cover"
          style={photo.focus ? { objectPosition: photo.focus } : undefined}
        />
      </MaskReveal>
      <PhotoCaption photo={photo} tone="light" className="mt-4" />
    </figure>
  );
}

export default function BiografiPage() {
  const portrait = photos.potret2014;
  return (
    <>
      <ReadingProgress target="artikel" />
      <PageIntro
        eyebrow="Biografi"
        title="Dari Jakarta ke Senayan"
        lead={
          <p>
            Narasi ringkas perjalanan hidup Habib Aboe Bakar Alhabsyi, S.E., disusun dari dokumen resmi dan pemberitaan
            yang dapat diverifikasi. Angka kecil di dalam teks merujuk ke daftar catatan di akhir halaman.
          </p>
        }
        aside={
          <figure className="mx-auto w-full max-w-[15rem] lg:ml-auto lg:mr-0">
            <div className="arch-clip relative aspect-[3/4] bg-coal">
              <Image
                src={portrait.src}
                alt={portrait.alt}
                fill
                sizes="15rem"
                quality={90}
                placeholder="blur"
                className="object-cover"
              />
            </div>
            <PhotoCaption photo={portrait} className="mt-4" />
          </figure>
        }
      >
        <dl data-intro-fade className="mt-16 grid border-t border-white/12 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {factSheet.map((f) => (
            <div key={f.label} className="border-b border-white/12 py-5 pr-6">
              <dt className="label-mono text-[0.6rem] text-white/55">{f.label}</dt>
              <dd className="mt-2 font-display text-[1.3rem] leading-snug text-white">{f.value}</dd>
            </div>
          ))}
        </dl>
      </PageIntro>

      <div data-surface="light" className="bg-white text-night">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-12 lg:gap-8 lg:py-32">
          <aside className="lg:col-span-3">
            <BioToc />
          </aside>

          <article id="artikel" className="space-y-14 lg:col-span-7 lg:col-start-5">
            <Section id="masa-kecil" index="01" title="Masa kecil dan pendidikan">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1.5 first-letter:font-display first-letter:text-[4.6rem] first-letter:leading-[0.78] first-letter:text-orange">
                Habib Aboe Bakar Alhabsyi lahir di Jakarta pada 15 Oktober 1964.
                <Cite ids={["fpks-profil"]} /> Riwayat pendidikannya, sebagaimana tercatat dalam daftar riwayat hidup resmi
                di MPR RI, dimulai dari SDN 03 Pagi (lulus 1979), berlanjut ke SMP Negeri 18 Jakarta (lulus 1982), lalu SMA
                Negeri 7 Jakarta (1982–1985).
                <Cite ids={["mpr-drh"]} />
              </p>
              <p>
                Pendidikan tingginya ditempuh belakangan. Pada 2003–2007 ia kuliah di Sekolah Tinggi Ilmu Ekonomi (STIE)
                Bisnis Indonesia dan meraih gelar Sarjana Ekonomi. Sebagian masa studinya berjalan bersamaan dengan
                periode pertamanya sebagai anggota DPR RI.
                <Cite ids={["mpr-drh", "fpks-profil"]} />
              </p>
            </Section>

            <Section id="organisasi" index="02" title="Organisasi pelajar">
              <p>
                Masa remajanya diwarnai kegiatan organisasi. Pada 1980–1982 ia aktif di Gerakan Pramuka: daftar riwayat
                hidup MPR RI mencatatnya sebagai Ketua Pramuka se-Jakarta, sedangkan profil Fraksi PKS menyebut perannya di
                Dewan Penggalang Pramuka.
                <Cite ids={["mpr-drh", "fpks-profil"]} />
              </p>
              <p>
                Pada rentang yang hampir bersamaan, 1980–1988, ia bergiat di Pelajar Islam Indonesia (PII), termasuk sebagai
                pengurus PII Daerah Jakarta pada 1982–1988. Semasa bersekolah di SMA Negeri 7 Jakarta, ia memimpin Ikatan
                OSIS se-Jakarta (1982–1985).
                <Cite ids={["mpr-drh", "fpks-profil"]} />
              </p>
              <p>
                Riwayat pekerjaannya juga mencantumkan jabatan Direktur Yayasan Haji Ummul Quro, tanpa keterangan tahun.
                <Cite ids={["mpr-drh", "fpks-profil"]} />
              </p>
            </Section>

            <Section id="partai" index="03" title="Partai Keadilan dan PKS">
              <p>
                Pada 1999, tahun pemilu pertama era Reformasi, ia tercatat sebagai Wakil Sekretaris Jenderal Dewan Pimpinan
                Pusat (DPP) Partai Keadilan — partai yang kemudian berlanjut sebagai Partai Keadilan Sejahtera (PKS).
                <Cite ids={["mpr-drh", "fpks-profil"]} /> Sumber resmi mencatat akhir masa jabatan ini secara berbeda,
                sehingga di sini hanya dicantumkan tahun mulainya.
              </p>
              <p>
                Di kepengurusan pusat PKS, ia kemudian menjabat Ketua DPP Bidang Wilayah Dakwah (Wilda) Kalimantan pada
                2015–2020.
                <Cite ids={["fpks-profil", "mpr-drh"]} />
              </p>
            </Section>

            <Section id="dpr" index="04" title="Lima periode di DPR RI">
              <p>
                Pemilu 2004 mengantarnya ke Senayan. Ia dilantik pada 1 Oktober 2004 sebagai anggota DPR RI periode
                2004–2009 dari daerah pemilihan Kalimantan Selatan.
                <Cite ids={["mpr-drh", "wiki-id"]} />
              </p>
              <p>
                Sejak itu ia terus terpilih kembali — pada periode 2009–2014, 2014–2019, 2019–2024, dan 2024–2029 — dari
                Daerah Pemilihan Kalimantan Selatan I. Di Fraksi PKS DPR RI, ia tercatat menjabat Wakil Ketua Fraksi sejak
                2016.
                <Cite ids={["mpr-drh", "mpr-profil"]} />
              </p>
              <InlineFigure photo={photos.komisi2016} />
            </Section>

            <Section id="komisi-iii" index="05" title="Komisi III dan Mahkamah Kehormatan Dewan">
              <p>
                Di parlemen, ia bertugas di Komisi III — yang membidangi hukum, hak asasi manusia, dan keamanan — pada
                periode 2014–2019 dan 2019–2024, lalu kembali di komisi yang sama pada periode 2024–2029.
                <Cite ids={["mpr-drh", "emedia-2026"]} />
              </p>
              <p>
                Pada 31 Oktober 2019, ia terpilih sebagai Ketua Mahkamah Kehormatan Dewan (MKD) DPR RI periode 2019–2024.
                <Cite ids={["bisnis-2019"]} /> Ia mengemban jabatan itu hingga 27 September 2022, ketika Fraksi PKS
                mengusulkan rekan sefraksinya, Adang Daradjatun, sebagai penggantinya.
                <Cite ids={["rmol-2022", "katadata-2022"]} />
              </p>
              <QuoteBlock quote={quotes.mkd} tone="light" className="!my-12" />
              <p>
                Dalam kunjungan kerja reses Komisi III ke Kalimantan Selatan pada Maret 2026, ia menegaskan arah pengawasan
                komisinya: “Pengawasan Komisi III bukan untuk mencari kesalahan.”
                <Cite ids={["emedia-2026"]} />
              </p>
              <InlineFigure photo={photos.komisi2017} />
            </Section>

            <Section id="sekjen" index="06" title="Sekretaris Jenderal PKS">
              <p>
                Pada akhir 2020, ia ditetapkan sebagai Sekretaris Jenderal DPP PKS periode 2020–2025, mendampingi Presiden
                PKS Ahmad Syaikhu dan melanjutkan tugas Sekretaris Jenderal sebelumnya, Mustafa Kamal.
                <Cite ids={["republika-2020", "fpks-profil"]} />
              </p>
              <p>
                Masa tugasnya berakhir seiring terbentuknya kepengurusan DPP PKS 2025–2030 di bawah Presiden PKS Al
                Muzzammil Yusuf. Jabatan Sekretaris Jenderal diteruskan kepada Muhammad Kholid, yang diumumkan pada 5 Juni
                2025.
                <Cite ids={["beritabuana-2025"]} />
              </p>
              <QuoteBlock quote={quotes.transisi} tone="light" className="!my-12" />
              <p>
                Tentang jajaran pengurus baru yang lebih muda, ia mengatakan: “Tentu saja bukan semata-mata karena usia
                muda, tetapi karena mereka telah teruji dalam loyalitas, kapasitas, dan komitmen.”
                <Cite ids={["wartaekonomi-2025"]} />
              </p>
              <InlineFigure photo={photos.kedubes2023} aspect="aspect-[16/10]" />
            </Section>

            <Section id="peran-lain" index="07" title="Peran lain">
              <p>
                Ia juga tercatat sebagai anggota Dewan Pembina Pusat Advokasi Hukum dan Hak Asasi Manusia (PAHAM) Indonesia
                serta Dewan Pembina Lumbung Informasi Rakyat (LIRA). Daftar riwayat hidup MPR RI dan profil Fraksi PKS
                mencatat tahun mulai yang berbeda untuk kedua peran ini — PAHAM pada 2014 atau 2015, LIRA pada 2015 atau
                2017.
                <Cite ids={["mpr-drh", "fpks-profil"]} />
              </p>
            </Section>

            <Section id="keluarga" index="08" title="Keluarga">
              <p>
                Ia menikah dengan Fitrita Hasan. Menurut profil Fraksi PKS DPR RI, pasangan ini dikaruniai empat anak dan
                delapan cucu.
                <Cite ids={["fpks-profil"]} />
              </p>
            </Section>

            <section id="catatan" aria-labelledby="catatan-judul" className="scroll-mt-28 border-t border-night/12 pt-12">
              <p className="label-mono text-orange-deep">09</p>
              <h2 id="catatan-judul" className="mt-4 font-display text-display-sm">
                Catatan
              </h2>
              <FadeIn as="ol" className="mt-8 space-y-5" stagger={0.04}>
                {noteOrder.map((id, i) => {
                  const s = sourceById[id];
                  return (
                    <li
                      key={id}
                      id={`catatan-${id}`}
                      data-fade
                      className="grid scroll-mt-28 grid-cols-[2.25rem_1fr] gap-3 text-[0.95rem] leading-relaxed"
                    >
                      <span className="font-mono text-[0.8rem] text-orange-deep">{i + 1}.</span>
                      <span className="text-night/75">
                        {s.publisher}. “{s.title}.” {s.date}.{" "}
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="break-words text-night underline decoration-night/30 underline-offset-4 hover:decoration-night"
                        >
                          Buka sumber
                          <span className="sr-only"> (membuka tab baru)</span>
                        </a>
                      </span>
                    </li>
                  );
                })}
              </FadeIn>
              <div className="mt-12">
                <ArrowLink href="/sumber" label="Sumber" className="text-[0.95rem]">
                  Metodologi &amp; kredit foto
                </ArrowLink>
              </div>
            </section>
          </article>
        </div>
      </div>
    </>
  );
}
