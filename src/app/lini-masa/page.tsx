import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { timeline } from "@/content/timeline";
import { PageIntro } from "@/components/layout/PageIntro";
import { TimelineExplorer } from "@/components/timeline/TimelineExplorer";
import { ArrowLink } from "@/components/ui/ArrowLink";

export const metadata: Metadata = pageMetadata({
  title: "Lini Masa",
  description:
    "Lini masa Habib Aboe Bakar Alhabsyi, S.E. dari kelahirannya di Jakarta pada 1964 hingga 2025: pendidikan, organisasi, Partai Keadilan dan PKS, serta lima periode di DPR RI.",
  path: "/lini-masa",
});

export default function LiniMasaPage() {
  return (
    <>
      <PageIntro
        eyebrow="Lini Masa"
        title="1964 — 2025"
        lead={
          <p>
            {timeline.length} peristiwa penting dalam perjalanan hidup dan karier publiknya. Saring menurut kategori untuk
            menelusuri satu sisi perjalanan, dari pendidikan hingga parlemen.
          </p>
        }
      />
      <div data-surface="light" className="bg-white text-night">
        <div className="container-x pb-28 pt-10 lg:pb-40 lg:pt-14">
          <TimelineExplorer />
          <div className="mt-24 border-t border-night/12 pt-10">
            <ArrowLink href="/biografi" label="Biografi" className="text-[0.95rem]">
              Baca narasi lengkapnya di halaman Biografi
            </ArrowLink>
          </div>
        </div>
      </div>
    </>
  );
}
