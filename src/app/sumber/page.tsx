import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import { photoList } from "@/content/photos";
import { site } from "@/content/site";
import { sourceGroups, sources } from "@/content/sources";
import { PageIntro } from "@/components/layout/PageIntro";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = pageMetadata({
  title: "Sumber & Metodologi",
  description:
    "Metodologi penyusunan, daftar rujukan resmi dan media, informasi yang sengaja tidak dimuat, serta kredit dan lisensi seluruh foto di situs profil Habib Aboe Bakar Alhabsyi, S.E.",
  path: "/sumber",
});

const principles = [
  {
    title: "Dokumen resmi lebih dulu",
    body: "Rujukan utama adalah daftar riwayat hidup dan profil anggota di situs MPR RI, profil anggota di situs Fraksi PKS DPR RI, serta publikasi e-Media DPR RI.",
  },
  {
    title: "Media sebagai penguat",
    body: "Pemberitaan media dipakai untuk mengonfirmasi tanggal, jabatan, dan kutipan langsung. Setiap kutipan disalin persis dari artikel sumbernya dan ditautkan ke artikel tersebut.",
  },
  {
    title: "Perbedaan data disebutkan",
    body: "Bila dua sumber resmi mencatat hal yang berbeda — misalnya tahun mulai sebuah jabatan atau sebutan peran di Pramuka — keduanya dicantumkan, bukan dipilih salah satu.",
  },
  {
    title: "Yang belum terkonfirmasi tidak dimuat",
    body: "Informasi yang hanya muncul di sumber sekunder dan belum dapat dicocokkan dengan dokumen resmi tidak ditampilkan sebagai fakta.",
  },
];

const withheld = [
  "Perolehan suara pada setiap pemilu. Angka yang beredar di sumber sekunder belum dapat dicocokkan dengan rekapitulasi resmi KPU.",
  "Riwayat pendidikan tambahan yang hanya disebut oleh sumber sekunder.",
  "Klaim sebagai salah satu pendiri Partai Keadilan pada 1998.",
  "Rentang tahun jabatan di Yayasan Haji Ummul Quro, yang tidak tercantum di sumber resmi.",
  "Detail domisili, silsilah keluarga, dan informasi pribadi lain di luar yang tercantum di profil resmi.",
  "Pemberitaan seputar pernyataan atau polemik tertentu. Situs ini berfokus pada riwayat hidup, pendidikan, organisasi, dan jabatan publik; pembaca dapat merujuk langsung ke media yang memberitakannya.",
];

function Heading({ index, id, title, lead }: { index: string; id: string; title: string; lead?: string }) {
  return (
    <div className="lg:col-span-4">
      <div className="lg:sticky lg:top-28">
        <p className="label-mono text-orange-deep">{index}</p>
        <h2 id={id} className="mt-4 font-display text-display-md">
          {title}
        </h2>
        {lead && <p className="mt-5 max-w-sm leading-relaxed text-night/65">{lead}</p>}
      </div>
    </div>
  );
}

export default function SumberPage() {
  return (
    <>
      <PageIntro
        eyebrow="Sumber"
        title="Sumber & Metodologi"
        lead={
          <p>
            Situs ini disusun untuk tujuan informasi dan dokumentasi. Setiap fakta ditelusuri ke dokumen resmi lembaga
            negara, publikasi fraksi, atau pemberitaan media yang dapat diverifikasi. Data diperiksa per {site.updated}.
          </p>
        }
      />

      <div data-surface="light" className="bg-white text-night">
        <div className="container-x space-y-28 py-20 lg:space-y-40 lg:py-32">
          <section aria-labelledby="metodologi" className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <Heading index="01" id="metodologi" title="Metodologi" />
            <FadeIn as="ol" className="border-t border-night/12 lg:col-span-7 lg:col-start-6">
              {principles.map((p, i) => (
                <li key={p.title} data-fade className="grid grid-cols-[3rem_1fr] gap-4 border-b border-night/12 py-8">
                  <span className="font-display text-[1.6rem] leading-none text-orange">{i + 1}</span>
                  <div>
                    <h3 className="font-display text-[1.6rem] leading-tight">{p.title}</h3>
                    <p className="mt-3 leading-relaxed text-night/75">{p.body}</p>
                  </div>
                </li>
              ))}
            </FadeIn>
          </section>

          <section aria-labelledby="tidak-dimuat" className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <Heading
              index="02"
              id="tidak-dimuat"
              title="Yang sengaja tidak dimuat"
              lead="Informasi berikut beredar di sebagian sumber, tetapi tidak ditampilkan karena belum terkonfirmasi atau di luar fokus situs."
            />
            <FadeIn as="ul" className="space-y-5 lg:col-span-7 lg:col-start-6">
              {withheld.map((w) => (
                <li key={w} data-fade className="flex gap-5 leading-relaxed text-night/80">
                  <span aria-hidden="true" className="mt-[0.75em] h-px w-6 shrink-0 bg-orange" />
                  {w}
                </li>
              ))}
            </FadeIn>
          </section>

          <section aria-labelledby="rujukan" className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <Heading
              index="03"
              id="rujukan"
              title="Daftar rujukan"
              lead="Tautan membuka sumber asli di tab baru. Dokumen di situs pihak ketiga dapat berubah sewaktu-waktu."
            />
            <div className="space-y-16 lg:col-span-7 lg:col-start-6">
              {sourceGroups.map((group) => (
                <div key={group.kind}>
                  <h3 className="font-display text-display-sm">{group.title}</h3>
                  <p className="mt-2 text-[0.95rem] text-night/60">{group.description}</p>
                  <ul className="mt-6 border-t border-night/12">
                    {sources
                      .filter((s) => s.kind === group.kind)
                      .map((s) => (
                        <li key={s.id} id={s.id} className="scroll-mt-28 border-b border-night/12 py-6 target:bg-orange/8">
                          <p className="label-mono text-[0.62rem] text-orange-deep">
                            {s.publisher} · {s.date}
                          </p>
                          <a
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 block font-display text-[1.45rem] leading-snug text-night underline decoration-night/20 underline-offset-[6px] transition-colors hover:decoration-night"
                          >
                            {s.title}
                            <span aria-hidden="true" className="ml-2 text-orange-deep">
                              ↗
                            </span>
                            <span className="sr-only"> (membuka tab baru)</span>
                          </a>
                          {s.note && <p className="mt-2 text-[0.93rem] leading-relaxed text-night/65">{s.note}</p>}
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="kredit-foto-judul" id="kredit-foto" className="scroll-mt-28 grid gap-10 lg:grid-cols-12 lg:gap-8">
            <Heading
              index="04"
              id="kredit-foto-judul"
              title="Kredit foto"
              lead="Seluruh foto berasal dari Wikimedia Commons dengan lisensi domain publik atau Creative Commons. Foto berlabel suasana adalah gambar pendukung, bukan dokumentasi kegiatan beliau."
            />
            <ul className="lg:col-span-7 lg:col-start-6">
              {photoList.map((p) => (
                <li
                  key={p.id}
                  id={p.id}
                  className="grid scroll-mt-28 grid-cols-[5.5rem_1fr] gap-5 border-t border-night/12 py-7 first:border-t-0 first:pt-0 target:bg-orange/8 sm:grid-cols-[8rem_1fr] sm:gap-7"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-sand outline-1 -outline-offset-1 outline-night/10">
                    <Image
                      src={p.src}
                      alt=""
                      fill
                      sizes="8rem"
                      quality={70}
                      className={p.id === "potret-2023" ? "object-cover bg-orange" : "object-cover"}
                      style={p.focus ? { objectPosition: p.focus } : undefined}
                    />
                  </div>
                  <div>
                    <p className="label-mono text-[0.6rem] text-orange-deep">
                      {p.year} · {p.category === "tokoh" ? "Dokumentasi tokoh" : "Tempat & suasana"}
                    </p>
                    <p className="mt-2 font-display text-[1.3rem] leading-snug">{p.caption}</p>
                    <dl className="mt-3 grid gap-1 text-[0.88rem] leading-relaxed text-night/70">
                      <div className="flex flex-wrap gap-x-2">
                        <dt className="text-night/60">Oleh:</dt>
                        <dd>{p.author}</dd>
                      </div>
                      <div className="flex flex-wrap gap-x-2">
                        <dt className="text-night/60">Lisensi:</dt>
                        <dd>
                          {p.licenseUrl ? (
                            <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-night/30 underline-offset-4 hover:decoration-night">
                              {p.license}
                              <span className="sr-only"> (membuka tab baru)</span>
                            </a>
                          ) : (
                            p.license
                          )}
                        </dd>
                      </div>
                      <div className="flex flex-wrap gap-x-2">
                        <dt className="text-night/60">Perubahan:</dt>
                        <dd>{p.changes}</dd>
                      </div>
                    </dl>
                    <a
                      href={p.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="label-mono mt-3 inline-block text-[0.62rem] text-orange-deep underline decoration-orange-deep/40 underline-offset-4 hover:decoration-orange-deep"
                    >
                      Berkas asli ↗<span className="sr-only"> di Wikimedia Commons (membuka tab baru)</span>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
