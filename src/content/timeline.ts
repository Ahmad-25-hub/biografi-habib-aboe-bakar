export type TimelineCategory = "pribadi" | "pendidikan" | "organisasi" | "partai" | "parlemen";

export type TimelineEvent = {
  id: string;
  /** Label tahun yang ditampilkan, misalnya "1980–1988". */
  when: string;
  /** Kunci urutan (tahun mulai, dengan desimal untuk urutan dalam tahun yang sama). */
  sort: number;
  category: TimelineCategory;
  title: string;
  description: string;
  sources: string[];
};

export const categories: { id: TimelineCategory; label: string }[] = [
  { id: "pribadi", label: "Pribadi" },
  { id: "pendidikan", label: "Pendidikan" },
  { id: "organisasi", label: "Organisasi" },
  { id: "partai", label: "Partai" },
  { id: "parlemen", label: "Parlemen" },
];

export const timeline: TimelineEvent[] = [
  {
    id: "lahir",
    when: "15 Oktober 1964",
    sort: 1964.8,
    category: "pribadi",
    title: "Lahir di Jakarta",
    description: "Aboe Bakar Alhabsyi lahir di Jakarta, kota tempat ia kelak menempuh pendidikan menengah dan memulai kiprah organisasinya.",
    sources: ["fpks-profil"],
  },
  {
    id: "sd",
    when: "1979",
    sort: 1979,
    category: "pendidikan",
    title: "Lulus SDN 03 Pagi",
    description: "Menuntaskan pendidikan dasar.",
    sources: ["mpr-drh"],
  },
  {
    id: "pramuka",
    when: "1980–1982",
    sort: 1980.1,
    category: "organisasi",
    title: "Gerakan Pramuka",
    description:
      "Tercatat sebagai Ketua Pramuka se-Jakarta dalam daftar riwayat hidup MPR RI; profil Fraksi PKS menyebutnya Dewan Penggalang Pramuka.",
    sources: ["mpr-drh", "fpks-profil"],
  },
  {
    id: "pii",
    when: "1980–1988",
    sort: 1980.2,
    category: "organisasi",
    title: "Pelajar Islam Indonesia",
    description: "Aktif di PII hampir satu dekade, termasuk sebagai pengurus PII Daerah Jakarta (1982–1988).",
    sources: ["mpr-drh", "fpks-profil"],
  },
  {
    id: "smp",
    when: "1982",
    sort: 1982.1,
    category: "pendidikan",
    title: "Lulus SMP Negeri 18 Jakarta",
    description: "Melanjutkan ke SMA Negeri 7 Jakarta.",
    sources: ["mpr-drh"],
  },
  {
    id: "osis",
    when: "1982–1985",
    sort: 1982.2,
    category: "organisasi",
    title: "Ketua Ikatan OSIS se-Jakarta",
    description: "Memimpin Ikatan OSIS se-Jakarta semasa bersekolah di SMA Negeri 7 Jakarta.",
    sources: ["mpr-drh", "fpks-profil"],
  },
  {
    id: "sma",
    when: "1985",
    sort: 1985,
    category: "pendidikan",
    title: "Lulus SMA Negeri 7 Jakarta",
    description: "Menamatkan pendidikan menengah atas (1982–1985).",
    sources: ["mpr-drh", "fpks-profil"],
  },
  {
    id: "wasekjen",
    when: "1999",
    sort: 1999,
    category: "partai",
    title: "Wakil Sekretaris Jenderal DPP Partai Keadilan",
    description: "Masuk jajaran pengurus pusat Partai Keadilan, partai yang kemudian dikenal sebagai Partai Keadilan Sejahtera (PKS).",
    sources: ["mpr-drh", "fpks-profil"],
  },
  {
    id: "stie",
    when: "2003–2007",
    sort: 2003,
    category: "pendidikan",
    title: "Kuliah di STIE Bisnis Indonesia",
    description: "Menempuh studi ekonomi dan lulus sebagai Sarjana Ekonomi (S.E.) pada 2007.",
    sources: ["mpr-drh", "fpks-profil"],
  },
  {
    id: "dpr-2004",
    when: "1 Oktober 2004",
    sort: 2004.75,
    category: "parlemen",
    title: "Dilantik sebagai anggota DPR RI",
    description: "Terpilih pada Pemilu 2004 dari daerah pemilihan Kalimantan Selatan untuk periode 2004–2009.",
    sources: ["mpr-drh", "wiki-id"],
  },
  {
    id: "dpr-2009",
    when: "2009",
    sort: 2009,
    category: "parlemen",
    title: "Periode kedua di DPR RI",
    description: "Kembali terpilih untuk periode 2009–2014 dari Daerah Pemilihan Kalimantan Selatan I.",
    sources: ["mpr-drh"],
  },
  {
    id: "dpr-2014",
    when: "2014",
    sort: 2014,
    category: "parlemen",
    title: "Periode ketiga dan Komisi III",
    description: "Terpilih untuk periode 2014–2019 dan bertugas di Komisi III, yang membidangi hukum, HAM, dan keamanan.",
    sources: ["mpr-drh"],
  },
  {
    id: "paham",
    when: "2014/2015",
    sort: 2014.5,
    category: "organisasi",
    title: "Dewan Pembina PAHAM Indonesia",
    description: "Pusat Advokasi Hukum dan Hak Asasi Manusia. Daftar riwayat hidup MPR RI mencatat 2014, profil Fraksi PKS mencatat 2015.",
    sources: ["mpr-drh", "fpks-profil"],
  },
  {
    id: "wilda",
    when: "2015–2020",
    sort: 2015.1,
    category: "partai",
    title: "Ketua DPP Bidang Wilayah Dakwah Kalimantan",
    description: "Memegang tanggung jawab kepengurusan pusat PKS untuk wilayah Kalimantan.",
    sources: ["fpks-profil", "mpr-drh"],
  },
  {
    id: "lira",
    when: "2015/2017",
    sort: 2015.2,
    category: "organisasi",
    title: "Dewan Pembina LIRA",
    description: "Lumbung Informasi Rakyat. Profil Fraksi PKS mencatat 2015, daftar riwayat hidup MPR RI mencatat 2017.",
    sources: ["fpks-profil", "mpr-drh"],
  },
  {
    id: "wakil-fraksi",
    when: "2016",
    sort: 2016,
    category: "parlemen",
    title: "Wakil Ketua Fraksi PKS DPR RI",
    description: "Tercatat menjabat Wakil Ketua Fraksi PKS sejak 2016.",
    sources: ["mpr-profil"],
  },
  {
    id: "dpr-2019",
    when: "2019",
    sort: 2019,
    category: "parlemen",
    title: "Periode keempat di DPR RI",
    description: "Terpilih untuk periode 2019–2024 dari Daerah Pemilihan Kalimantan Selatan I dan kembali bertugas di Komisi III.",
    sources: ["mpr-drh"],
  },
  {
    id: "mkd",
    when: "31 Oktober 2019",
    sort: 2019.83,
    category: "parlemen",
    title: "Ketua Mahkamah Kehormatan Dewan",
    description: "Terpilih sebagai Ketua MKD DPR RI periode 2019–2024, alat kelengkapan dewan yang menjaga kehormatan dan martabat DPR.",
    sources: ["bisnis-2019"],
  },
  {
    id: "sekjen",
    when: "2020–2025",
    sort: 2020,
    category: "partai",
    title: "Sekretaris Jenderal DPP PKS",
    description: "Mendampingi Presiden PKS Ahmad Syaikhu, melanjutkan tugas Sekretaris Jenderal sebelumnya, Mustafa Kamal.",
    sources: ["fpks-profil", "republika-2020"],
  },
  {
    id: "mkd-selesai",
    when: "27 September 2022",
    sort: 2022.74,
    category: "parlemen",
    title: "Serah terima pimpinan MKD",
    description: "Atas usulan Fraksi PKS, jabatan Ketua MKD dilanjutkan oleh rekan sefraksinya, Adang Daradjatun.",
    sources: ["rmol-2022", "katadata-2022"],
  },
  {
    id: "dpr-2024",
    when: "2024",
    sort: 2024,
    category: "parlemen",
    title: "Periode kelima di DPR RI",
    description: "Terpilih untuk periode 2024–2029 dari Daerah Pemilihan Kalimantan Selatan I dan bertugas di Komisi III.",
    sources: ["mpr-drh", "emedia-2026"],
  },
  {
    id: "sekjen-selesai",
    when: "Juni 2025",
    sort: 2025.45,
    category: "partai",
    title: "Estafet Sekretaris Jenderal",
    description:
      "Dalam kepengurusan DPP PKS 2025–2030 di bawah Presiden PKS Al Muzzammil Yusuf, jabatan Sekretaris Jenderal diteruskan kepada Muhammad Kholid.",
    sources: ["beritabuana-2025", "fpks-2025", "wartaekonomi-2025"],
  },
];

export function decadeOf(sort: number) {
  return `${Math.floor(sort / 10) * 10}-an`;
}
