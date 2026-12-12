/** Bagian-bagian halaman Biografi (untuk daftar isi dan scrollspy). */
export const bioSections = [
  { id: "masa-kecil", label: "Masa kecil & pendidikan" },
  { id: "organisasi", label: "Organisasi pelajar" },
  { id: "partai", label: "Partai Keadilan & PKS" },
  { id: "dpr", label: "Lima periode di DPR RI" },
  { id: "komisi-iii", label: "Komisi III & MKD" },
  { id: "sekjen", label: "Sekretaris Jenderal PKS" },
  { id: "peran-lain", label: "Peran lain" },
  { id: "keluarga", label: "Keluarga" },
  { id: "catatan", label: "Catatan" },
] as const;

/** Urutan catatan kaki, sesuai kemunculan pertama di dalam teks biografi. */
export const noteOrder = [
  "fpks-profil",
  "mpr-drh",
  "wiki-id",
  "mpr-profil",
  "emedia-2026",
  "bisnis-2019",
  "rmol-2022",
  "katadata-2022",
  "republika-2020",
  "beritabuana-2025",
  "fpks-2025",
  "wartaekonomi-2025",
] as const;

export function noteNumber(id: string) {
  return (noteOrder as readonly string[]).indexOf(id) + 1;
}
