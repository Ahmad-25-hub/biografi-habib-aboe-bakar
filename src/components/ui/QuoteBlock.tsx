import type { Quote } from "@/content/quotes";
import { sourceById } from "@/content/sources";
import { cn } from "@/lib/cn";

type Props = {
  quote: Quote;
  tone?: "dark" | "light";
  size?: "md" | "lg";
  className?: string;
};

/** Kutipan langsung beserta konteks, tanggal, dan tautan ke artikel aslinya. */
export function QuoteBlock({ quote, tone = "dark", size = "md", className }: Props) {
  const source = sourceById[quote.sourceId];
  return (
    <figure className={cn("relative", className)}>
      <span aria-hidden="true" className={cn("block font-display leading-none text-orange", size === "lg" ? "text-[6rem] h-[3.25rem]" : "text-[4.5rem] h-10")}>
        “
      </span>
      <blockquote cite={source?.url}>
        <p className={cn("font-display italic", size === "lg" ? "text-display-md" : "text-display-sm")}>{quote.text}</p>
      </blockquote>
      <figcaption className={cn("mt-6 flex flex-col gap-1 text-sm", tone === "dark" ? "text-white/60" : "text-night/65")}>
        <span>
          {quote.context}, {quote.date}.
        </span>
        {source && (
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "label-mono w-fit text-[0.62rem] underline decoration-current/30 underline-offset-4 hover:decoration-current",
              tone === "dark" ? "text-orange" : "text-orange-deep",
            )}
          >
            {source.publisher}
            <span className="sr-only"> (membuka tab baru)</span> ↗
          </a>
        )}
      </figcaption>
    </figure>
  );
}
