import { sourceById } from "@/content/sources";
import { cn } from "@/lib/cn";
import { TransitionLink } from "@/components/providers/PageTransition";

type Props = { ids: string[]; className?: string; tone?: "dark" | "light"; prefix?: string };

/** Daftar rujukan singkat, misalnya "Sumber: DRH MPR RI · Fraksi PKS". */
export function SourceRefs({ ids, className, tone = "dark", prefix = "Sumber" }: Props) {
  const list = ids.map((id) => sourceById[id]).filter(Boolean);
  if (!list.length) return null;
  return (
    <p className={cn("label-mono text-[0.6rem]", tone === "dark" ? "text-ivory/50" : "text-night/55", className)}>
      {prefix}:{" "}
      {list.map((s, i) => (
        <span key={s.id}>
          {i > 0 && <span aria-hidden="true"> · </span>}
          <TransitionLink
            href={`/sumber#${s.id}`}
            label="Sumber"
            className="underline decoration-current/30 underline-offset-2 transition-colors hover:decoration-current"
          >
            {s.short}
          </TransitionLink>
        </span>
      ))}
    </p>
  );
}
