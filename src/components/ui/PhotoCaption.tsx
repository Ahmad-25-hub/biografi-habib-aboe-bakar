import type { Photo } from "@/content/photos";
import { cn } from "@/lib/cn";
import { TransitionLink } from "@/components/providers/PageTransition";

type Props = {
  photo: Photo;
  tone?: "dark" | "light";
  className?: string;
  showCaption?: boolean;
  /** Gunakan "div" bila keterangan tidak menjadi anak langsung <figure>. */
  as?: "figcaption" | "div";
};

/** Keterangan foto beserta kredit dan lisensinya (tautan ke halaman Sumber). */
export function PhotoCaption({ photo, tone = "dark", className, showCaption = true, as: Tag = "figcaption" }: Props) {
  return (
    <Tag className={cn("flex flex-col gap-1.5 text-[0.8rem] leading-relaxed", className)}>
      {showCaption && <span className={tone === "dark" ? "text-ivory/70" : "text-night/70"}>{photo.caption}</span>}
      <span className={cn("label-mono text-[0.6rem]", tone === "dark" ? "text-ivory/50" : "text-night/55")}>
        Foto: {photo.author} · {photo.license} ·{" "}
        <TransitionLink
          href={`/sumber#${photo.id}`}
          label="Sumber"
          className="underline decoration-current/40 underline-offset-2 hover:decoration-current"
        >
          kredit
        </TransitionLink>
      </span>
    </Tag>
  );
}
