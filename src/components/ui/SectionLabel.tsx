import { cn } from "@/lib/cn";

type Props = {
  index?: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

/** Label kecil bergaya arsip, misalnya "Bab II — Organisasi". */
export function SectionLabel({ index, children, tone = "dark", className }: Props) {
  return (
    <p className={cn("label-mono flex items-center gap-4", tone === "dark" ? "text-ivory/60" : "text-night/60", className)}>
      {index && <span className={tone === "dark" ? "text-gold" : "text-bronze"}>{index}</span>}
      {index && <span aria-hidden="true" className="h-px w-10 bg-current opacity-40" />}
      <span>{children}</span>
    </p>
  );
}
