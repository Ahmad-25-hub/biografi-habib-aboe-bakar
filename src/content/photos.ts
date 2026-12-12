import type { StaticImageData } from "next/image";

import potret2023 from "@/assets/photos/potret-2023.png";
import potret2014 from "@/assets/photos/potret-2014.jpg";
import komisi2016 from "@/assets/photos/komisi-iii-2016.jpg";
import komisi2017 from "@/assets/photos/komisi-iii-2017.jpg";
import komisi2018 from "@/assets/photos/komisi-iii-2018.jpg";
import kedubes2023 from "@/assets/photos/kedubes-as-2023.jpg";
import kedubes2023Potret from "@/assets/photos/kedubes-as-2023-potret.jpg";
import gedungNusantara from "@/assets/photos/gedung-nusantara-2008.jpg";
import paripurna2015 from "@/assets/photos/paripurna-2015.jpg";
import senayan2024 from "@/assets/photos/senayan-2024.jpg";
import lokBaintan from "@/assets/photos/lok-baintan-2018.jpg";
import batik2023 from "@/assets/photos/habib-batik-2023.webp";
import batik2023Relief from "@/assets/photos/habib-batik-2023-relief.webp";

export type License = "Domain publik" | "CC BY 4.0" | "CC BY-SA 4.0";

export type Photo = {
  id: string;
  src: StaticImageData;
  alt: string;
  caption: string;
  year: string;
  author: string;
  license: License;
  licenseUrl?: string;
  sourceUrl: string;
  changes: string;
  /** Titik fokus (object-position) saat foto dipotong ke rasio lain. */
  focus?: string;
  /** "tokoh" = dokumentasi beliau; "konteks" = tempat & suasana pendukung. */
  category: "tokoh" | "konteks";
};

const CC_BY = "https://creativecommons.org/licenses/by/4.0/deed.id";
const CC_BY_SA = "https://creativecommons.org/licenses/by-sa/4.0/deed.id";

export const photos = {
  potret2023: {
    id: "potret-2023",
    src: potret2023,
    alt: "Potret resmi Habib Aboe Bakar Alhabsyi mengenakan peci hitam, kacamata, dan jas putih.",
    caption: "Potret resmi pencalonan anggota DPR RI.",
    year: "2023",
    author: "Komisi Pemilihan Umum (KPU)",
    license: "Domain publik",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:KPU_Habib_Aboe_Bakar_Al-Habsyi.jpg",
    changes: "Latar belakang dihapus dan diganti warna polos; warna dan ukuran disesuaikan.",
    category: "tokoh",
  },
  potret2014: {
    id: "potret-2014",
    src: potret2014,
    alt: "Potret resmi Habib Aboe Bakar Alhabsyi sebagai anggota DPR RI periode 2014–2019, dengan bendera Merah Putih di latar.",
    caption: "Potret resmi anggota DPR RI periode 2014–2019.",
    year: "2014–2019",
    author: "Dewan Perwakilan Rakyat RI",
    license: "Domain publik",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Aboe_Bakar_Al-Habsyi.jpg",
    changes: "Penyesuaian warna.",
    category: "tokoh",
  },
  komisi2016: {
    id: "komisi-iii-2016",
    src: komisi2016,
    alt: "Habib Aboe Bakar Alhabsyi berbicara sambil merentangkan tangan di sebuah meja rapat.",
    caption: "Anggota Komisi III DPR RI Aboe Bakar Alhabsyi dalam sebuah rapat.",
    year: "2016",
    author: "Sofyan / DPR RI",
    license: "Domain publik",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Anggota_Komisi_III_DPR_Aboe_Bakar_Al-Habsyi.jpg",
    changes: "Penyesuaian warna.",
    category: "tokoh",
  },
  komisi2017: {
    id: "komisi-iii-2017",
    src: komisi2017,
    alt: "Habib Aboe Bakar Alhabsyi berkemeja putih mengangkat tangan saat berbicara di ruang rapat Komisi III.",
    caption: "Menyampaikan pandangan dalam rapat Komisi III DPR RI.",
    year: "2017",
    author: "Andri / DPR RI",
    license: "Domain publik",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Anggota_Komisi_III_DPR_RI_Aboe_Bakar_Al-Habsyi.jpg",
    changes: "Penyesuaian warna.",
    category: "tokoh",
  },
  komisi2018: {
    id: "komisi-iii-2018",
    src: komisi2018,
    alt: "Habib Aboe Bakar Alhabsyi berjas gelap berbicara dengan kedua tangan terangkat di ruang rapat DPR.",
    caption: "Dalam rapat Komisi III DPR RI.",
    year: "2018",
    author: "Andri / DPR RI",
    license: "Domain publik",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Anggota_Komisi_III_DPR_RI_Aboe_Bakar_Al-Habsyi_(3).jpg",
    changes: "Penyesuaian warna.",
    category: "tokoh",
  },
  kedubes2023: {
    id: "kedubes-as-2023",
    src: kedubes2023,
    alt: "Habib Aboe Bakar Alhabsyi berbatik berjabat tangan dengan Duta Besar Amerika Serikat Sung Y. Kim di depan bendera kedua negara.",
    caption:
      "Bersama Duta Besar Amerika Serikat Sung Y. Kim dalam acara buka puasa bersama para pemimpin partai politik di Jakarta, 3 April 2023.",
    year: "2023",
    author: "Kedutaan Besar Amerika Serikat, Jakarta",
    license: "Domain publik",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:DubesKim_Berbuka_Puasa_Bersama_Para_Pemimpin_Partai_Politik_Indonesia_Aboe_Bakar_Al-Habsyi.jpg",
    changes: "Penyesuaian warna dan ukuran.",
    focus: "72% 35%",
    category: "tokoh",
  },
  kedubes2023Potret: {
    id: "kedubes-as-2023-potret",
    src: kedubes2023Potret,
    alt: "Habib Aboe Bakar Alhabsyi mengenakan batik dan peci hitam, tersenyum di depan bendera Merah Putih.",
    caption:
      "Dalam acara buka puasa bersama para pemimpin partai politik di kediaman Duta Besar Amerika Serikat, Jakarta, 3 April 2023.",
    year: "2023",
    author: "Kedutaan Besar Amerika Serikat, Jakarta",
    license: "Domain publik",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:DubesKim_Berbuka_Puasa_Bersama_Para_Pemimpin_Partai_Politik_Indonesia_Aboe_Bakar_Al-Habsyi.jpg",
    changes:
      "Dipotong (crop) agar berfokus pada beliau; penyesuaian warna. Khusus di hero beranda, latar belakang dihapus dan pencahayaannya diolah secara digital.",
    category: "tokoh",
  },
  gedungNusantara: {
    id: "gedung-nusantara-2008",
    src: gedungNusantara,
    alt: "Gedung Nusantara dengan atap kubah hijau berbentuk kepak sayap di Kompleks Parlemen Senayan, Jakarta.",
    caption: "Gedung Nusantara, Kompleks Parlemen Senayan, Jakarta.",
    year: "2008",
    author: "Davidelit",
    license: "Domain publik",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:MPRDPRBuilding.jpg",
    changes: "Dipotong (crop); penyesuaian warna.",
    category: "konteks",
  },
  paripurna2015: {
    id: "paripurna-2015",
    src: paripurna2015,
    alt: "Suasana Rapat Paripurna DPR RI dengan lambang Garuda Pancasila di dinding ruang sidang.",
    caption: "Rapat Paripurna ke-9 DPR RI, 30 Oktober 2015.",
    year: "2015",
    author: "Andylala Waluyo (VOA)",
    license: "Domain publik",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sidang_Paripurna_DPR_ke-9_2015.jpg",
    changes: "Penyesuaian warna dan ukuran.",
    category: "konteks",
  },
  senayan2024: {
    id: "senayan-2024",
    src: senayan2024,
    alt: "Pemandangan dari Kompleks Parlemen Senayan ke arah gedung-gedung tinggi Jakarta di bawah langit berawan.",
    caption: "Cakrawala Jakarta dilihat dari Kompleks Parlemen Senayan.",
    year: "2024",
    author: "Eryantii",
    license: "CC BY 4.0",
    licenseUrl: CC_BY,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Pemandangan_Luar_Gedung_DPR_RI.jpg",
    changes: "Penyesuaian warna dan ukuran.",
    category: "konteks",
  },
  lokBaintan: {
    id: "lok-baintan-2018",
    src: lokBaintan,
    alt: "Perahu-perahu pedagang di pasar terapung Lok Baintan, Kalimantan Selatan, berlatar langit fajar keemasan.",
    caption: "Pasar terapung Lok Baintan, Kalimantan Selatan, saat fajar.",
    year: "2018",
    author: "Crisco 1492",
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA,
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Lok_Baintan_Floating_Market,_Martapura,_South_Kalimantan,_2018-07-28_01.jpg",
    changes: "Penyesuaian warna dan ukuran. Hasil adaptasi dirilis dengan lisensi yang sama (CC BY-SA 4.0).",
    category: "konteks",
  },
} satisfies Record<string, Photo>;

export const photoList: Photo[] = Object.values(photos);

/**
 * Sosok di hero beranda: potongan transparan dari foto `kedubes2023Potret`.
 * `relief` menyimpan arah permukaan (merah = kanan, hijau = atas) dan letak kain
 * batik (biru), dibaca adegan WebGL untuk menghitung jatuhnya cahaya.
 * Bukan entri galeri tersendiri: kreditnya mengikuti foto asal.
 */
export const heroPortrait = {
  src: batik2023,
  relief: batik2023Relief,
  alt: "Habib Aboe Bakar Alhabsyi tersenyum, mengenakan peci hitam, kacamata, dan kemeja batik.",
  origin: photos.kedubes2023Potret,
};

export function photoCredit(p: Photo) {
  return `${p.author} · ${p.license}`;
}
