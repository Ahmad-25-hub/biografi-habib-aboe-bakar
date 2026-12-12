import type { Metadata } from "next";
import { site } from "@/content/site";

/** Gambar Open Graph bersama (dibuat oleh src/app/opengraph-image.tsx). */
const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.fullName} — Profil & Biografi`,
};

/**
 * Metadata halaman dalam. `openGraph` dan `twitter` di level halaman menggantikan
 * seluruh objek milik layout, jadi semua bidang (termasuk gambar) disusun ulang di sini.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} — ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}
