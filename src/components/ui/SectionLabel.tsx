import { cn } from "@/lib/cn";

type Props = {
  index?: string;
  children: React.ReactNode;
  /** "photo": di atas foto, hanya garisnya yang oranye supaya teks tetap terbaca. */
  tone?: "dark" | "light" | "photo";
  className?: string;
};

const tones = {
  dark: { text: "text-white/60", index: "text-orange", line: "bg-current opacity-40" },
  light: { text: "text-night/60", index: "text-orange-deep", line: "bg-current opacity-40" },
  photo: { text: "text-white/85", index: "text-white", line: "bg-orange" },
};

/** Label kecil bergaya arsip, misalnya "Bab II — Organisasi". */
export function SectionLabel({ index, children, tone = "dark", className }: Props) {
  return (
    <p className={cn("label-mono flex items-center gap-4", tones[tone].text, className)}>
      {index && <span className={tones[tone].index}>{index}</span>}
      {(index || tone === "photo") && <span aria-hidden="true" className={cn("h-px w-10", tones[tone].line)} />}
      <span>{children}</span>
    </p>
  );
}
