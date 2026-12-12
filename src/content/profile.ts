/**
 * Seluruh fakta di file ini berasal dari riset terverifikasi
 * (lihat riset-habib-aboe-bakar-alhabsyi.md). Informasi berstatus
 * sekunder atau bertentangan sengaja tidak dimasukkan.
 */

export const factSheet: { label: string; value: string; sources: string[] }[] = [
  { label: "Nama", value: "Habib Aboe Bakar Alhabsyi, S.E.", sources: ["fpks-profil", "mpr-profil"] },
  { label: "Lahir", value: "Jakarta, 15 Oktober 1964", sources: ["fpks-profil"] },
  { label: "Pendidikan terakhir", value: "Sarjana Ekonomi, STIE Bisnis Indonesia (2007)", sources: ["mpr-drh", "fpks-profil"] },
  { label: "Jabatan", value: "Anggota DPR RI, Komisi III (2024–2029)", sources: ["mpr-drh", "emedia-2026"] },
  { label: "Daerah pemilihan", value: "Kalimantan Selatan I", sources: ["mpr-profil", "emedia-2026"] },
  { label: "Fraksi", value: "Partai Keadilan Sejahtera", sources: ["mpr-profil"] },
  { label: "Keluarga", value: "Menikah dengan Fitrita Hasan; empat anak, delapan cucu", sources: ["fpks-profil"] },
];

export type Education = { year: string; school: string; detail: string; sources: string[] };

export const education: Education[] = [
  { year: "1979", school: "SDN 03 Pagi", detail: "Menuntaskan pendidikan dasar.", sources: ["mpr-drh"] },
  { year: "1982", school: "SMP Negeri 18 Jakarta", detail: "Masa ketika ia mulai aktif di organisasi kepanduan dan pelajar.", sources: ["mpr-drh"] },
  {
    year: "1985",
    school: "SMA Negeri 7 Jakarta",
    detail: "Selama bersekolah di sini (1982–1985), ia memimpin Ikatan OSIS se-Jakarta.",
    sources: ["mpr-drh", "fpks-profil"],
  },
  {
    year: "2007",
    school: "STIE Bisnis Indonesia",
    detail:
      "Meraih gelar Sarjana Ekonomi (S.E.). Masa studinya (2003–2007) sebagian dijalani bersamaan dengan periode pertamanya sebagai anggota DPR RI.",
    sources: ["mpr-drh", "fpks-profil"],
  },
];

export type Organization = { years: string; name: string; role: string; note: string; sources: string[] };

export const studentOrganizations: Organization[] = [
  {
    years: "1980–1982",
    name: "Gerakan Pramuka",
    role: "Ketua Pramuka se-Jakarta",
    note: "Demikian tercatat dalam daftar riwayat hidup resmi MPR RI; profil Fraksi PKS menyebutnya Dewan Penggalang Pramuka.",
    sources: ["mpr-drh", "fpks-profil"],
  },
  {
    years: "1980–1988",
    name: "Pelajar Islam Indonesia",
    role: "Aktivis dan pengurus PII",
    note: "Aktif hampir satu dekade. Profil Fraksi PKS mencatatnya sebagai pengurus PII Daerah Jakarta pada 1982–1988.",
    sources: ["mpr-drh", "fpks-profil"],
  },
  {
    years: "1982–1985",
    name: "Ikatan OSIS se-Jakarta",
    role: "Ketua",
    note: "Dijalani bersamaan dengan masa sekolahnya di SMA Negeri 7 Jakarta.",
    sources: ["mpr-drh", "fpks-profil"],
  },
];

export type Term = {
  ordinal: string;
  start: number;
  end: number;
  district: string;
  highlights: string[];
  sources: string[];
};

export const terms: Term[] = [
  {
    ordinal: "Periode pertama",
    start: 2004,
    end: 2009,
    district: "Kalimantan Selatan",
    highlights: ["Dilantik pada 1 Oktober 2004.", "Menuntaskan studi Sarjana Ekonomi pada 2007."],
    sources: ["mpr-drh", "wiki-id"],
  },
  {
    ordinal: "Periode kedua",
    start: 2009,
    end: 2014,
    district: "Kalimantan Selatan I",
    highlights: ["Kembali dipercaya pemilih, kini dari Daerah Pemilihan Kalimantan Selatan I."],
    sources: ["mpr-drh"],
  },
  {
    ordinal: "Periode ketiga",
    start: 2014,
    end: 2019,
    district: "Kalimantan Selatan I",
    highlights: ["Bertugas di Komisi III, yang membidangi hukum, HAM, dan keamanan.", "Tercatat sebagai Wakil Ketua Fraksi PKS sejak 2016."],
    sources: ["mpr-drh", "mpr-profil"],
  },
  {
    ordinal: "Periode keempat",
    start: 2019,
    end: 2024,
    district: "Kalimantan Selatan I",
    highlights: ["Anggota Komisi III.", "Ketua Mahkamah Kehormatan Dewan, 31 Oktober 2019 – 27 September 2022."],
    sources: ["mpr-drh", "bisnis-2019", "rmol-2022"],
  },
  {
    ordinal: "Periode kelima",
    start: 2024,
    end: 2029,
    district: "Kalimantan Selatan I",
    highlights: ["Kembali bertugas di Komisi III DPR RI."],
    sources: ["mpr-drh", "emedia-2026"],
  },
];

export type PartyRole = { years: string; role: string; detail: string; sources: string[] };

export const partyRoles: PartyRole[] = [
  {
    years: "1999",
    role: "Wakil Sekretaris Jenderal DPP",
    detail: "Partai Keadilan — kelak dikenal sebagai Partai Keadilan Sejahtera.",
    sources: ["mpr-drh", "fpks-profil"],
  },
  {
    years: "2015–2020",
    role: "Ketua DPP Bidang Wilayah Dakwah Kalimantan",
    detail: "Mengoordinasikan kerja partai di wilayah Kalimantan.",
    sources: ["fpks-profil", "mpr-drh"],
  },
  {
    years: "2020–2025",
    role: "Sekretaris Jenderal DPP PKS",
    detail: "Mendampingi Presiden PKS Ahmad Syaikhu, melanjutkan tugas Mustafa Kamal.",
    sources: ["fpks-profil", "republika-2020"],
  },
];

export const otherRoles: { name: string; role: string; detail: string; sources: string[] }[] = [
  {
    name: "Yayasan Haji Ummul Quro",
    role: "Direktur",
    detail: "Tercantum dalam riwayat pekerjaan resmi, tanpa keterangan tahun.",
    sources: ["mpr-drh", "fpks-profil"],
  },
  {
    name: "PAHAM Indonesia",
    role: "Dewan Pembina",
    detail: "Pusat Advokasi Hukum dan Hak Asasi Manusia. Sumber resmi mencatat awal tahun berbeda (2014 dan 2015).",
    sources: ["mpr-drh", "fpks-profil"],
  },
  {
    name: "LIRA",
    role: "Dewan Pembina",
    detail: "Lumbung Informasi Rakyat. Sumber resmi mencatat awal tahun berbeda (2015 dan 2017).",
    sources: ["mpr-drh", "fpks-profil"],
  },
];
