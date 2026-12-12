export type Quote = { text: string; context: string; date: string; sourceId: string };

/** Kutipan langsung, disalin persis dari artikel sumber. */
export const quotes = {
  mkd: {
    text: "Hampir tiga tahun kita sudah menjalankan tugas dengan segala suka dukanya.",
    context: "Saat menyerahkan jabatan Ketua Mahkamah Kehormatan Dewan",
    date: "27 September 2022",
    sourceId: "rmol-2022",
  },
  transisi: {
    text: "Alhamdulillah, PKS telah melaksanakan transisi kepengurusan dengan sangat smooth.",
    context: "Menanggapi pergantian kepengurusan DPP PKS 2025–2030",
    date: "4 Juni 2025",
    sourceId: "fpks-2025",
  },
  pengawasan: {
    text: "Pengawasan Komisi III bukan untuk mencari kesalahan.",
    context: "Dalam kunjungan kerja reses Komisi III DPR RI di Kalimantan Selatan",
    date: "5 Maret 2026",
    sourceId: "emedia-2026",
  },
  sistem: {
    text: "Momentum ini harus memperkuat sistem, bukan melemahkan institusi.",
    context: "Dalam kunjungan kerja reses Komisi III DPR RI di Kalimantan Selatan",
    date: "5 Maret 2026",
    sourceId: "emedia-2026",
  },
} satisfies Record<string, Quote>;
