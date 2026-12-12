export const site = {
  name: "Habib Aboe Bakar Alhabsyi",
  fullName: "Habib Aboe Bakar Alhabsyi, S.E.",
  shortName: "Aboe Bakar Alhabsyi",
  title: "Habib Aboe Bakar Alhabsyi, S.E. — Profil & Biografi",
  description:
    "Profil dan biografi Habib Aboe Bakar Alhabsyi, S.E.: perjalanan hidup, pendidikan, organisasi, serta kiprahnya di Partai Keadilan Sejahtera dan DPR RI sejak 2004. Disusun dari sumber publik yang dapat diverifikasi.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "id_ID",
  /** Tanggal terakhir data diperiksa terhadap sumber. */
  updated: "Desember 2026",
} as const;

export type NavItem = { href: string; label: string; description: string };

export const nav: NavItem[] = [
  { href: "/", label: "Beranda", description: "Kisah singkat dalam satu perjalanan" },
  { href: "/biografi", label: "Biografi", description: "Narasi lengkap beserta catatan sumber" },
  { href: "/lini-masa", label: "Lini Masa", description: "Peristiwa penting dari 1964 hingga kini" },
  { href: "/galeri", label: "Galeri", description: "Dokumentasi visual berlisensi terbuka" },
  { href: "/sumber", label: "Sumber", description: "Metodologi, rujukan, dan kredit foto" },
];

/** Akun media sosial sebagaimana tercantum di profil Fraksi PKS DPR RI. */
export const socials = [
  { label: "Instagram", handle: "@habib_aboe", href: "https://www.instagram.com/habib_aboe/" },
  { label: "X", handle: "@aboebakar15", href: "https://x.com/aboebakar15" },
  { label: "TikTok", handle: "@habibaboebakar", href: "https://www.tiktok.com/@habibaboebakar" },
] as const;
