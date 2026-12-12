export type SourceKind = "resmi" | "media" | "ensiklopedia";

export type Source = {
  id: string;
  /** Nama singkat untuk rujukan di dalam teks. */
  short: string;
  title: string;
  publisher: string;
  date: string;
  url: string;
  kind: SourceKind;
  note?: string;
};

/**
 * Seluruh rujukan yang dipakai situs ini. Fakta hanya ditampilkan bila tercantum
 * di sumber resmi (MPR RI, Fraksi PKS, DPR RI) atau dikonfirmasi media kredibel.
 */
export const sources: Source[] = [
  {
    id: "mpr-drh",
    short: "DRH MPR RI",
    title: "Daftar Riwayat Hidup — Habib Aboe Bakar, Al Habsyi, S.E.",
    publisher: "Majelis Permusyawaratan Rakyat RI",
    date: "Diakses Desember 2026",
    url: "https://mpr.go.id/detailAnggotaPDF/3339/HABIB-ABOE-BAKAR,-AL-HABSYI,-S.E.",
    kind: "resmi",
    note: "Pendidikan, riwayat organisasi, dan periode keanggotaan DPR RI.",
  },
  {
    id: "mpr-profil",
    short: "Profil MPR RI",
    title: "Profil Anggota MPR RI — Habib Aboe Bakar, Al Habsyi, S.E.",
    publisher: "Majelis Permusyawaratan Rakyat RI",
    date: "Diakses Desember 2026",
    url: "https://mpr.go.id/detailAnggota/3339",
    kind: "resmi",
    note: "Fraksi, daerah pemilihan, dan jabatan Wakil Ketua Fraksi PKS.",
  },
  {
    id: "fpks-profil",
    short: "Fraksi PKS",
    title: "Anggota DPR RI Habib Aboe Bakar Alhabsyi, SE",
    publisher: "Fraksi PKS DPR RI",
    date: "12 November 2019 (diperbarui)",
    url: "https://fraksi.pks.id/2019/11/12/anggota-dpr-ri-habib-aboe-bakar-alhabsyi-se/",
    kind: "resmi",
    note: "Tempat dan tanggal lahir, keluarga, pendidikan, organisasi, dan jabatan partai.",
  },
  {
    id: "fpks-2025",
    short: "Fraksi PKS",
    title: "Terpilihnya KMS dan Presiden PKS 2025–2030, Habib Aboe: Alhamdulillah Transisi Sangat Smooth",
    publisher: "Fraksi PKS DPR RI",
    date: "4 Juni 2025",
    url: "https://fraksi.pks.id/2025/06/04/terpilihnya-kms-dan-presiden-pks-2025-2030-habib-aboe-alhamdulillah-transisi-sangat-smoth/",
    kind: "resmi",
  },
  {
    id: "emedia-2026",
    short: "e-Media DPR RI",
    title: "Habib Aboe Bakar: Institusi Penegak Hukum Tak Boleh Kalah oleh Oknum",
    publisher: "e-Media DPR RI",
    date: "5 Maret 2026",
    url: "https://emedia.dpr.go.id/news/2026/03/05/habib-aboe-bakar-institusi-penegak-hukum-tak-boleh-kalah-oleh-oknum",
    kind: "resmi",
    note: "Menyebut beliau sebagai Anggota Komisi III DPR RI dari Dapil Kalimantan Selatan I.",
  },
  {
    id: "bisnis-2019",
    short: "Bisnis.com",
    title: "Terpilih Jadi Ketua MKD DPR, Aboe Bakar Alhabsyi: Jaga Marwah Parlemen",
    publisher: "Bisnis.com (Kabar24)",
    date: "31 Oktober 2019",
    url: "https://kabar24.bisnis.com/read/20191031/15/1165566/terpilih-jadi-ketua-mkd-dpr-aboe-bakar-alhabsyi-jaga-marwah-parlemen",
    kind: "media",
  },
  {
    id: "rmol-2022",
    short: "RMOL",
    title: "Digantikan Adang Daradjatun sebagai Ketua MKD DPR, Aboebakar: Orang yang Sangat Berkelas",
    publisher: "RMOL",
    date: "27 September 2022",
    url: "https://rmol.id/politik/read/2022/09/27/548872/digantikan-adang-daradjatun-sebagai-ketua-mkd-dpr-aboebakar-orang-yang-sangat-berkelas",
    kind: "media",
  },
  {
    id: "katadata-2022",
    short: "Katadata",
    title: "Jadi Ketua MKD DPR, Adang Daradjatun Gusur Aboe Bakar Al Habsy",
    publisher: "Katadata",
    date: "September 2022",
    url: "https://katadata.co.id/ira/berita/6332f64f79bb4/jadi-ketua-mkd-dpr-adang-daradjatun-gusur-aboe-bakar-al-habsy",
    kind: "media",
  },
  {
    id: "republika-2020",
    short: "Republika",
    title: "Ini Pengurus dan Lambang Baru PKS",
    publisher: "Republika",
    date: "30 November 2020",
    url: "https://news.republika.co.id/berita/qkky76428/ini-pengurus-dan-lambang-baru-pks",
    kind: "media",
  },
  {
    id: "beritabuana-2025",
    short: "Berita Buana",
    title: "PKS Tunjuk Muhammad Kholid sebagai Sekjen, Gantikan Aboe Bakar Alhabsyi",
    publisher: "Berita Buana",
    date: "5 Juni 2025",
    url: "https://beritabuana.co/2025/06/05/pks-tunjuk-muhammad-kholid-sebagai-sekjen-gantikan-aboe-bakar-alhabsyi/",
    kind: "media",
  },
  {
    id: "wartaekonomi-2025",
    short: "Warta Ekonomi",
    title: "Sekjen dan Bendum PKS Diisi Anak Muda di Kepengurusan Almuzzammil, Habib Aboe: Mereka Tidak Instan",
    publisher: "Warta Ekonomi",
    date: "5 Juni 2025",
    url: "https://wartaekonomi.co.id/read570023/sekjen-dan-bendum-pks-diisi-anak-muda-di-kepengurusan-almuzzammil-habib-aboe-mereka-tidak-instan",
    kind: "media",
  },
  {
    id: "wiki-id",
    short: "Wikipedia",
    title: "Aboe Bakar Al-Habsyi",
    publisher: "Wikipedia bahasa Indonesia",
    date: "Diakses Desember 2026",
    url: "https://id.wikipedia.org/wiki/Aboe_Bakar_Al-Habsyi",
    kind: "ensiklopedia",
    note: "Rujukan pembanding untuk tanggal pelantikan 2004 dan nama daerah pemilihan periode 2004–2009.",
  },
];

export const sourceById = Object.fromEntries(sources.map((s) => [s.id, s])) as Record<string, Source>;

export const sourceGroups: { kind: SourceKind; title: string; description: string }[] = [
  {
    kind: "resmi",
    title: "Dokumen resmi",
    description: "Lembaga negara dan fraksi tempat beliau bertugas.",
  },
  {
    kind: "media",
    title: "Pemberitaan media",
    description: "Liputan yang mengonfirmasi tanggal, jabatan, dan kutipan langsung.",
  },
  {
    kind: "ensiklopedia",
    title: "Rujukan sekunder",
    description: "Dipakai sebagai pembanding, tidak sebagai satu-satunya dasar fakta.",
  },
];
