import { photos } from "@/content/photos";
import { site, socials } from "@/content/site";
import { Hero } from "@/components/home/Hero";
import { Prologue } from "@/components/home/Prologue";
import { Roots } from "@/components/home/Roots";
import { Organizations } from "@/components/home/Organizations";
import { Politics } from "@/components/home/Politics";
import { Terms } from "@/components/home/Terms";
import { Ethics } from "@/components/home/Ethics";
import { Party } from "@/components/home/Party";
import { Region } from "@/components/home/Region";
import { Family } from "@/components/home/Family";
import { Explore } from "@/components/home/Explore";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Habib Aboe Bakar Alhabsyi",
  alternateName: ["Aboe Bakar Alhabsyi", "Aboe Bakar Al-Habsyi", "Habib Aboe Bakar, Al Habsyi"],
  honorificSuffix: "S.E.",
  birthDate: "1964-10-15",
  birthPlace: { "@type": "Place", name: "Jakarta, Indonesia" },
  nationality: { "@type": "Country", name: "Indonesia" },
  jobTitle: "Anggota Dewan Perwakilan Rakyat Republik Indonesia",
  worksFor: { "@type": "GovernmentOrganization", name: "Dewan Perwakilan Rakyat Republik Indonesia" },
  memberOf: { "@type": "Organization", name: "Partai Keadilan Sejahtera" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "STIE Bisnis Indonesia" },
  image: `${site.url}${photos.potret2023.src.src}`,
  url: site.url,
  sameAs: socials.map((s) => s.href),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Prologue />
      <Roots />
      <Organizations />
      <Politics />
      <Terms />
      <Ethics />
      <Party />
      <Region />
      <Family />
      <Explore />
    </>
  );
}
